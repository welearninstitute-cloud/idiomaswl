"""Offline regression check. Run python verify.py catalog.json handouts/ with pypdf."""
import argparse
from collections import Counter
import json
from pathlib import Path
import re
import unicodedata

from pypdf import PdfReader

HERE = Path(__file__).resolve().parent
DOMAIN = 'https://www.idiomaswl.com'
LOCALES = ('en-US', 'pt-BR', 'fr-FR', 'de-DE', 'it-IT', 'ja-JP', 'ko-KR', 'ru-RU')
SECTIONS = [f'{room}-{i}' for room in ('office', 'girls') for i in range(1, 4)]
EDITIONS = {'Estudiante': 6, 'Docente': 7}
MM = 72 / 25.4
EMOJI = re.compile(r'[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F\u20E3]')
TYPOGRAPHY = str.maketrans({
    **dict.fromkeys('‘’‚ʼ', "'"), **dict.fromkeys('“”„«»', '"'),
    **dict.fromkeys('‐‑‒–—−', '-'), **dict.fromkeys('\u00ad\u200b\ufeff', None),
})


def read(path):
    return json.loads(path.read_text(encoding='utf-8'))


def compact(value):
    # ReportLab can split a word at a bold run or insert a line break within CJK.
    plain = unicodedata.normalize('NFKC', value).translate(TYPOGRAPHY)
    return ''.join(EMOJI.sub('', plain).split())


def require(ok, message):
    if not ok:
        raise ValueError(message)


def contains(text, value, where):
    expected = compact(value)
    require(expected and expected in text, f'{where} · falta {value!r}')


def read_page(page, number, total, practice, expected_audio):
    where = f'p. {number}'
    box = page.mediabox
    require(abs(float(box.width) - 210 * MM) < 1 and abs(float(box.height) - 297 * MM) < 1,
            f'{where} · tamaño distinto de A4 vertical')
    footer = []

    def capture(text, cm, tm, _font, _size):
        # Text origin in user space, measured from the bottom of the sheet.
        y = tm[4] * cm[1] + tm[5] * cm[3] + cm[5]
        if 0 < y < 28 * MM:
            footer.append(text)

    raw = page.extract_text(visitor_text=capture)
    require(not EMOJI.search(raw) and '\ufffd' not in raw and '\x00' not in raw,
            f'{where} · emoji o glifo ilegible')
    bottom = compact(''.join(footer))
    for piece in ('Idiomas WeLearn. Todos los derechos reservados.', f'Página {number} de {total}',
                  'Uso personal y educativo. Prohibida su reproducción total o parcial, su venta o su distribución sin autorización escrita.',
                  practice.removeprefix('https://www.')):
        contains(bottom, piece, where + ' · pie de marca')

    links = []
    for ref in page.get('/Annots', []):
        annotation = ref.get_object()
        if annotation.get('/Subtype') != '/Link':
            continue
        action = annotation['/A']
        require(action.get('/S') == '/URI', f'{where} · acción de enlace inesperada')
        links.append(str(action['/URI']))
    # The printed QR on page 4 also has its own clickable practice link.
    require(links.count(practice) == (2 if number == 4 else 1), f'{where} · enlace de práctica incorrecto')
    others = Counter(url for url in links if url != practice)
    expected = Counter(expected_audio)
    require(others == expected, f'{where} · enlaces faltantes {expected - others}, extra {others - expected}')
    if total == EDITIONS['Estudiante']:
        require(not re.search(r'\b(?:CLAVE\s*[ABC]|CORRECTA|GUÍA\s+DOCENTE)\b', raw),
                f'{where} · clave docente en material de estudiante')
    else:
        contains(compact(raw), 'GUÍA DOCENTE', where)
    return compact(raw)


def graded_options(text, turn, teacher):
    # Recover the displayed A/B/C order from each PDF independently of the generator.
    # The canonical answer is always choices[0] before shuffling.
    labels = []
    for index, choice in enumerate(turn['choices']):
        phrase = compact(choice['say'])
        found = re.search(r'([ABC])' + re.escape(phrase) + '(CORRECTA)?', text)
        require(found, f"{turn['id']} · falta la letra de {choice['say']!r}")
        require(bool(found[2]) == (teacher and index == 0),
                f"{turn['id']} · marca de respuesta incorrecta en {found[1]}")
        labels.append(found[1])
    require(sorted(labels) == list('ABC'), f"{turn['id']} · letras inconsistentes {labels}")
    return ''.join(labels)


def check_pdf(path, guide, edition, examples, exercise):
    reader = PdfReader(path)
    teacher = edition == 'Docente'
    total = EDITIONS[edition]
    title = f"ChatLab · {guide['title']} · {edition}"
    require(reader.metadata and reader.metadata.title == title, f'título esperado {title!r}')
    require(len(reader.pages) == total, f'{len(reader.pages)} páginas, se esperaban {total}')
    turns = guide['turns']
    branches = [c['branch'] for c in turns[1]['choices']]
    by_page = [[turns[0]], [turns[1], *branches], turns[2:4], [turns[4]], [], [], []]
    audio = [[DOMAIN + t['audio'] for t in notes] for notes in by_page]
    require(len({url for row in audio for url in row}) == 8, 'el catálogo debe contener ocho audios distintos')
    practice = DOMAIN + guide['practice']
    pages = [read_page(page, n, total, practice, audio[n-1]) for n, page in enumerate(reader.pages, 1)]
    contains(pages[0], guide['title'], 'p. 1 · título')
    contains(pages[0], guide['goal'], 'p. 1 · objetivo')
    keys = []
    for n, notes in enumerate(by_page[:4]):
        text = pages[n]
        for turn in notes:
            where = f"p. {n+1} · {turn['id']}"
            for _, message in turn['lead']:
                contains(text, message, where)
            contains(text, turn['line'], where)
            translation = guide['translations'][turn['line']]
            contains(pages[5], turn['speaker'] + translation, f"p. 6 · traducción de {turn['id']}")
            for choice in turn['choices']:
                contains(text, choice['say'], where)
                if not turn['scored']:
                    contains(text, choice['reply'], where)
                elif not teacher:
                    require(compact(choice['reply']) not in text, f'{where} · reacción que revela la clave')
            if turn['scored']:
                labels = graded_options(text, turn, teacher)
                keys.append(labels)
                if teacher:
                    note = turn['note']
                    contains(pages[6], note['focus'] + 'CLAVE ' + labels[0] + note['ask'], where + ' · clave docente')
                    reasons = [note['answer'], *note['traps']]
                    for index, option in enumerate(turn['choices']):
                        reaction = f"{labels[index]}{option['speaker']} · “{option['reply']}”{reasons[index]}"
                        contains(pages[6], reaction, f"p. 7 · reacción de {turn['id']} {labels[index]}")

    for entry in guide['vocab']:
        term = entry['term']
        contains(pages[4], term, 'p. 5 · vocabulario')
        meaning = entry['meaning']
        block = f"{term}0{entry['turn']}/{entry['category']}{meaning[0].upper()}{meaning[1:]}{examples[term]}"
        contains(pages[4], block, f'p. 5 · significado y ejemplo de {term!r}')

    contains(pages[3], guide['lesson']['practice'] if teacher else exercise['oral'], 'p. 4 · producción oral')
    for index, page in enumerate([0, 2, 2, 3]):
        if index < 3 or not teacher:
            contains(pages[page], exercise['prompts'][index], 'preguntas del chat')
    for row in exercise['speech']:
        contains(pages[5], ''.join(row), 'repaso de habla coloquial')
    contains(pages[5], exercise['task'], 'p. 6 · ejercicio final')
    whole = ''.join(pages)
    require(len(keys) == 3, 'se esperaban tres turnos evaluables')
    if teacher:
        require(re.findall(r'CLAVE([ABC])/', pages[0] + pages[2]) == [key[0] for key in keys],
                'las claves de las páginas 1 y 3 no corresponden a las opciones')
        contains(pages[3], exercise['voice'], 'p. 4 · modelo oral')
        contains(pages[5], exercise['answer'], 'p. 6 · modelo del ejercicio final')
        contains(pages[5], exercise['hint'], 'p. 6 · pista del ejercicio final')
        require(whole.count('CORRECTA') == 3, 'se esperaban tres marcas CORRECTA')
    else:
        require('GUÍADOCENTE' not in whole and 'CORRECTA' not in whole, 'marcas exclusivas de docente')
        for value in (exercise['answer'], exercise['hint'], exercise['voice']):
            require(compact(value) not in whole, f'solución docente expuesta {value!r}')
    return keys


def verify(catalog, folder, practice):
    guides = {(g['locale'], g['section']): g for g in catalog}
    require(len(catalog) == 48 and set(guides) == {(l, s) for l in LOCALES for s in SECTIONS},
            'el catálogo debe tener 6 misiones únicas en cada uno de los 8 idiomas')
    examples = {}
    for source in sorted(HERE.glob('examples-*.json')):
        examples.update(read(source))
    for kind in ('oral', 'prompts', 'speech'):
        for source in sorted(HERE.glob(kind + ('*.json' if kind == 'speech' else '-*.json'))):
            for locale, tasks in read(source).items():
                for section, entries in tasks.items():
                    practice[locale][section][kind] = entries
    files = {f'ChatLab-{locale[:2].upper()}-{section}-{edition}.pdf': (locale, section, edition)
             for locale, section in guides for edition in EDITIONS}
    actual = {p.name for p in folder.glob('*.pdf')}
    missing, extra = sorted(files.keys() - actual), sorted(actual - files.keys())
    require(not missing and not extra, f'{len(missing)} faltantes {missing[:4]}, {len(extra)} adicionales {extra[:4]}')
    errors, orders = [], {}
    for name, (lang, section, edition) in files.items():
        try:
            pair = lang, section
            keys = check_pdf(folder / name, guides[pair], edition, examples[lang][section], practice[lang][section])
            require(orders.setdefault(pair, keys) == keys, 'las opciones difieren entre las dos ediciones')
        except Exception as exc:
            errors.append(f'{name} · {type(exc).__name__} · {exc}')
    if errors:
        raise ValueError(f'{len(errors)} PDF con incidencias\n' + '\n'.join(errors))
    print('OK · 96 PDF · 624 páginas · 768 enlaces de audio · 48 pares de claves verificados')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('catalog', type=Path)
    parser.add_argument('folder', type=Path)
    args = parser.parse_args()
    try:
        verify(read(args.catalog), args.folder, read(args.catalog.parent / 'practice.json'))
    except (ValueError, OSError) as exc:
        parser.error(str(exc))
