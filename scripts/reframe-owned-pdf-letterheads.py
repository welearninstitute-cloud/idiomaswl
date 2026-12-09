#!/usr/bin/env python3
"""Stage the approved page furniture over owned PDFs that have no local source.

This preserves page content, dimensions, links, and page count. The default run
writes review copies under tmp/pdf-letterhead-reframe; --apply replaces only the
explicitly listed, privately/publicly hosted files after the review.
"""

from __future__ import annotations

import argparse
from datetime import datetime
from pathlib import Path
import shutil

import fitz
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm

from pdf_templates.horizontal_letterhead import DESIGN, WORDMARK, horizontal_palette

ROOT = Path(__file__).resolve().parents[1]
STAGING = ROOT / 'tmp/pdf-letterhead-reframe'


def targets():
    for set_number in range(21, 41):
        padded = f'{set_number:02d}'
        yield (
            ROOT / f'public/downloads/ielts/ielts-academic-set-{padded}-candidate-workbook.pdf',
            horizontal_palette('ingles', letterhead='horizontal'), 36, 25,
            f'IELTS Academic Set {set_number} · Ficha de estudiante · Sin clave ni transcripción',
            'https://www.idiomaswl.com/practica/ielts',
        )
        yield (
            ROOT / f'private/exam-materials/ielts-review-packets/ielts-academic-set-{padded}-PRIVATE-STAFF-key-transcript.pdf',
            horizontal_palette('ingles', letterhead='horizontal'), 36, 25,
            f'IELTS Academic Set {set_number} · Paquete privado para equipo · No distribuir',
            'https://www.idiomaswl.com/practica/ielts',
        )

    for name, title in (
        ('hiragana', 'Hiragana A1'),
        ('katakana', 'Katakana A1'),
        ('kanji', 'Kanji A1'),
    ):
        yield (
            ROOT / f'private/site-materials/japanese-a1/idiomaswl-{name}-a1.pdf',
            horizontal_palette('japones', letterhead='horizontal'), 31, 25,
            f'Japonés A1 · {title}',
            'https://www.idiomaswl.com/practica/japones/a1/escritura',
        )

    for path in sorted((ROOT / 'private/exam-materials/exam-transcriptions').rglob('*.pdf')):
        german = 'goethe-a1' in path.parts
        exam = 'Goethe-Zertifikat A1' if german else path.parent.name.upper()
        language = 'aleman' if german else 'ingles'
        yield (
            path,
            horizontal_palette(language, letterhead='horizontal'), 31, 25,
            f'{exam} · Transcripción privada',
            f'https://www.idiomaswl.com/examenes/{"goethe" if german else path.parent.name}/practica',
        )


def stage_pdf(source: Path, destination: Path, palette: dict, cover_top_mm: float,
              cover_bottom_mm: float, notice: str, source_url: str) -> tuple[int, int]:
    document = fitz.open(source)
    original_pages = len(document)
    original_links = []
    for page in document:
        original_links.append([
            (link.get('kind'), link.get('uri'), link.get('page'),
             tuple(round(value, 2) for value in link.get('from', fitz.Rect())))
            for link in page.get_links()
        ])

    def rgb(value: str) -> tuple[float, float, float]:
        return tuple(HexColor(value).rgb())

    def draw_capsule(page, x0: float, y0: float, x1: float, y1: float,
                     fill: tuple[float, float, float]) -> None:
        capsule_height = y1 - y0
        radius = capsule_height / 2
        page.draw_rect(fitz.Rect(x0 + radius, y0, x1 - radius, y1),
                       color=None, fill=fill, overlay=True)
        page.draw_oval(fitz.Rect(x0, y0, x0 + capsule_height, y1),
                       color=None, fill=fill, overlay=True)
        page.draw_oval(fitz.Rect(x1 - capsule_height, y0, x1, y1),
                       color=None, fill=fill, overlay=True)

    for number, page in enumerate(document, 1):
        width, height = page.rect.width, page.rect.height
        if abs(width - A4[0]) > 2 or abs(height - A4[1]) > 2:
            raise ValueError(f'{source}: página {number} no es A4 vertical ({width:.1f} × {height:.1f} pt)')

        original_words = {word[4] for word in page.get_text('words')}
        top_cover = 60 if source.parent.name == 'japanese-a1' and number == 1 else cover_top_mm
        page.draw_rect(fitz.Rect(0, 0, width, top_cover * mm),
                       color=None, fill=(1, 1, 1), overlay=True)
        page.draw_rect(fitz.Rect(0, height - cover_bottom_mm * mm, width, height),
                       color=None, fill=(1, 1, 1), overlay=True)

        unit = width / DESIGN['designWidth']
        corner_x = DESIGN['corner']['x'] * unit
        corner_y = DESIGN['corner']['y'] * unit
        for x, y, capsule_width, capsule_height, tone in DESIGN['capsules']:
            x, y, capsule_width, capsule_height = (
                value * unit for value in (x, y, capsule_width, capsule_height)
            )
            draw_capsule(page, corner_x + x, corner_y + y,
                         corner_x + x + capsule_width, corner_y + y + capsule_height,
                         rgb(palette['top'][tone]))
            draw_capsule(page, width - corner_x - x - capsule_width,
                         height - corner_y - y - capsule_height,
                         width - corner_x - x, height - corner_y - y,
                         rgb(palette['bottom'][tone]))

        logo = DESIGN['logo']
        logo_width = logo['width'] * unit
        logo_height = logo_width * 251 / 760
        page.insert_image(
            fitz.Rect(width - logo['right'] * unit - logo_width,
                      logo['top'] * unit,
                      width - logo['right'] * unit,
                      logo['top'] * unit + logo_height),
            filename=str(WORDMARK), overlay=True,
        )

        side = DESIGN['content']['side'] * unit
        footer_right = side + DESIGN['content']['footerWidth'] * unit
        muted = rgb(palette['muted'])
        page.draw_line(fitz.Point(side, height - 24 * mm),
                       fitz.Point(footer_right, height - 24 * mm),
                       color=rgb(palette['rule']), width=.4, overlay=True)
        page.insert_text((side, height - 19.2 * mm),
                         f'© {datetime.now().year} Idiomas WeLearn. Todos los derechos reservados. · idiomaswl.com',
                         fontname='helv', fontsize=7.5, color=muted, overlay=True)
        page_label = f'Página {number}'
        page_label_width = fitz.get_text_length(page_label, fontname='helv', fontsize=7.5)
        page.insert_text((footer_right - page_label_width, height - 19.2 * mm),
                         page_label, fontname='helv', fontsize=7.5,
                         color=muted, overlay=True)
        for offset, text in (
            (15.6, 'Uso personal y educativo. Prohibida su reproducción total o parcial, su venta o su distribución sin autorización escrita.'),
            (12.4, notice),
            (9.2, source_url.replace('https://www.', '').replace('https://', '')),
        ):
            page.insert_text((side, height - offset * mm), text,
                             fontname='helv', fontsize=6.4, color=muted, overlay=True)

        remaining_words = {word[4] for word in page.get_text('words')}
        if original_words - remaining_words:
            lost = sorted(original_words - remaining_words)
            raise ValueError(f'{source}: texto original perdido en página {number}: {lost[:10]}')

    destination.parent.mkdir(parents=True, exist_ok=True)
    document.save(destination, garbage=0, deflate=True)
    document.close()

    review = fitz.open(destination)
    if len(review) != original_pages:
        raise ValueError(f'{source}: cambió el número de páginas al guardar')
    for number, page in enumerate(review, 1):
        links = [
            (link.get('kind'), link.get('uri'), link.get('page'),
             tuple(round(value, 2) for value in link.get('from', fitz.Rect())))
            for link in page.get_links()
        ]
        if links != original_links[number - 1]:
            raise ValueError(f'{source}: cambiaron los enlaces de la página {number}')
    review.close()
    return original_pages, destination.stat().st_size


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--apply', action='store_true', help='Replace the explicit source PDFs after staging every file successfully.')
    args = parser.parse_args()

    entries = list(targets())
    missing = [str(path.relative_to(ROOT)) for path, *_ in entries if not path.is_file()]
    if missing:
        raise SystemExit('PDFs requeridos ausentes:\n' + '\n'.join(missing))

    staged = []
    total_pages = 0
    total_bytes = 0
    for source, palette, top_mm, bottom_mm, notice, source_url in entries:
        relative = source.relative_to(ROOT)
        destination = STAGING / relative
        pages, size = stage_pdf(source, destination, palette, top_mm, bottom_mm, notice, source_url)
        total_pages += pages
        total_bytes += size
        staged.append((source, destination))
    if args.apply:
        for source, destination in staged:
            shutil.copy2(destination, source)
        print(f'Reemplazados {len(staged)} PDF · {total_pages} páginas · {total_bytes:,} bytes de copias de revisión.')
    else:
        print(f'Listos para revisar {len(staged)} PDF · {total_pages} páginas · {total_bytes:,} bytes en {STAGING.relative_to(ROOT)}. Ejecuta con --apply para reemplazar.')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
