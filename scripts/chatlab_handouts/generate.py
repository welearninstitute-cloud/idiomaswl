"""Print both editions from one frozen transcript per mission. No student data or network."""
import argparse
import json
import re
import sys
from functools import lru_cache
from html import escape
from pathlib import Path
from tempfile import TemporaryDirectory

from reportlab.graphics import renderPDF
from reportlab.graphics.barcode.qr import QrCodeWidget
from reportlab.graphics.shapes import Drawing
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph

from labels import LANG
from fonts import ROOT, prepare

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
from pdf_templates.horizontal_letterhead import (  # noqa: E402
    PAGE_H as H, PAGE_W as W, BOTTOM, draw_horizontal_page, horizontal_palette,
)

L = 17.2 * mm
E = W - L
U = E - L
LIMIT = H - BOTTOM
DOMAIN = 'https://www.idiomaswl.com'
LETTERS = 'ABC'
WHITE = '#ffffff'
DIRECTIVES = re.compile('[☀☕\ufe0f🍒🎉🎨🐾😂😄😬🏆]')
CJK = re.compile('[\u3000-\u9fff\uac00-\ud7af\uff00-\uffef]')
NON_LATIN = re.compile('[\u0400-\u04ff\u3000-\u9fff\uac00-\ud7af\uff00-\uffef]')
# Permutations are fixed for the print pair. The web activity shuffles them again.
ORDERS = ((1, 0, 2), (2, 1, 0), (0, 2, 1), (2, 0, 1), (1, 2, 0), (0, 1, 2))
ORDER_BY_MISSION = {'office-1': (0, 1, 2), 'office-2': (4, 2, 3), 'office-3': (5, 3, 1),
                    'girls-1': (2, 4, 0), 'girls-2': (3, 5, 4), 'girls-3': (1, 0, 5)}


def load(filename):
    return json.loads(filename.read_text(encoding='utf-8'))


def register_fonts(cache):
    for name in ('Body', 'Strong', 'Heading', 'Code', 'Japan', 'JapanBold', 'ru', 'ruBold', 'ko', 'koBold'):
        fm.registerFont(TTFont(name, str(cache / (name + '.ttf'))))


def clean(s):
    return ' '.join(DIRECTIVES.sub('', str(s)).split())


@lru_cache(maxsize=128)
def color(s):
    return colors.HexColor(s)


@lru_cache(maxsize=8192)
def check_glyphs(font, s):
    missing = set(map(ord, s)) - fm.getFont(font).face.charWidths.keys()
    if missing:
        raise ValueError((font, ''.join(map(chr, missing)), s))


class Handout:
    def __init__(self, guide, practice, speech, examples, questions, teacher, output):
        self.m = guide
        self.code = guide['locale'][:2]
        self.section = guide['section']
        self.lang = LANG[self.code]
        self.t = guide['turns']
        self.lesson = guide['lesson']
        self.url = DOMAIN + guide['practice']
        self.teacher = teacher
        self.total = 7 if teacher else 6
        self.edition = 'Docente' if teacher else 'Estudiante'
        self.exercise, self.spoken, self.examples = practice, speech, examples
        self.questions = questions
        self.palette = horizontal_palette(guide['practice'].split('/')[2], letterhead='horizontal')
        self.primary, self.blue, self.light = self.palette['top']
        self.red = self.palette['bottom'][0] if self.code != 'pt' else '#855500'
        self.ink, self.muted, self.band, self.rule = [self.palette[x] for x in ('ink', 'muted', 'band', 'rule')]
        self.orders = dict(zip((0, 2, 3), [ORDERS[i] for i in ORDER_BY_MISSION[self.section]]))
        self.speakers = {s['speaker']: ROOT / 'public' / s['portrait'][1:]
                         for s in self.t + [o['branch'] for o in self.t[1]['choices']]}
        self.vocab = sorted(guide['vocab'], key=lambda w: w['turn'])
        assert set(examples) == {w['term'] for w in self.vocab}
        terms = [w['term'] for w in self.vocab]
        if 'les trois finalistes' in terms:
            terms.append('des trois finalistes')
        self.highlight = re.compile('|'.join(map(re.escape, sorted(terms, key=len, reverse=True))), re.I)
        self.name = f'ChatLab-{self.code.upper()}-{self.section}-{self.edition}.pdf'
        self.c = Canvas(str(output / self.name), pagesize=(W, H), pageCompression=1, invariant=True)
        self.c.setAuthor('Idiomas WeLearn')
        self.c.setTitle('ChatLab · ' + guide['title'] + ' · ' + self.edition)
        self.c.setSubject(guide['language'] + ' · ' + guide['thread'] + ' · ' + guide['revision'])

    def face(self, s, font):
        if NON_LATIN.search(s):
            font = ('Japan' if self.code == 'ja' else self.code) + ('' if font == 'Body' else 'Bold')
        check_glyphs(font, s)
        return font

    def text(self, x, y, s, width, size=10, font='Body', shade=None, align='left', minimum=8):
        s = clean(s)
        face = self.face(s, font)
        length = fm.stringWidth(s, face, size)
        if length > width:
            size *= width / length
            length = width
        if not self.live:
            return length
        if size < minimum - .01:
            raise ValueError(('too small', self.name, self.n, round(size, 2), s))
        if align == 'right':
            x -= length
        if align == 'center':
            x -= length / 2
        assert x >= L - .5 and x + length <= E + .5 and 113 <= y <= LIMIT - size, (s, x, y)
        self.c.setFillColor(color(shade or self.ink))
        self.c.setFont(face, size)
        self.c.drawString(x, H-y-size*.84, s)
        return length

    def para(self, x, y, body, width=U, size=10.6, leading=14.3, shade=None, font='Body', bold=False, draw=True):
        s = clean(body)
        face = self.face(s, font)
        rich = escape(s)
        if bold:
            heavy = self.face(s, 'Heading')
            rich = ''.join(f'<font name="{heavy}" color="{self.primary}">{escape(part)}</font>'
                           if i % 2 else escape(part)
                           for i, part in enumerate(re.split('(' + self.highlight.pattern + ')', s, flags=re.I)))
        style = ParagraphStyle('ChatLab', fontName=face, fontSize=size, leading=leading,
                               wordWrap='CJK' if self.code == 'ja' and CJK.search(s) else None,
                               textColor=color(shade or self.ink), splitLongWords=True)
        p = Paragraph(rich, style)
        _, h = p.wrap(width, 1200)
        if self.live and draw:
            assert x >= L - .1 and x + width <= E + .1 and y + h <= LIMIT + .1, (self.name, y+h, s)
            p.drawOn(self.c, x, H-y-h)
        return y + h

    def line(self, y, x=L, end=E, faint=False):
        if self.live:
            self.c.setStrokeColor(color(self.rule))
            self.c.setLineWidth(.32 if faint else .64)
            self.c.line(x, H-y, end, H-y)

    def box(self, x, y, w, h, fill, r=6, outline=False):
        if self.live:
            self.c.setFillColor(color(fill))
            self.c.setStrokeColor(color(self.rule))
            self.c.setLineWidth(.7)
            self.c.roundRect(x, H-y-h, w, h, r, fill=1, stroke=int(outline))

    def photo(self, path, x, y, width, height, radius):
        if not self.live:
            return
        self.c.saveState()
        p = self.c.beginPath()
        p.roundRect(x, H-y-height, width, height, radius)
        self.c.clipPath(p, stroke=0, fill=0)
        self.c.drawImage(str(path), x, H-y-height, width, height)
        self.c.restoreState()

    def link(self, x, y, w, h, url):
        if self.live:
            self.c.linkURL(url, (x, H-y-h, x+w, H-y), relative=0, thickness=0)

    def play(self, note, y):
        w = 91 if self.code in ('ja', 'ru', 'de') else 81
        x = E - w - 7
        self.box(x, y, w, 18, self.primary, 9)
        if self.live:
            p = self.c.beginPath()
            p.moveTo(x+8, H-y-5.5)
            p.lineTo(x+14, H-y-9)
            p.lineTo(x+8, H-y-12.5)
            p.close()
            self.c.setFillColor(color(WHITE))
            self.c.drawPath(p, stroke=0, fill=1)
        self.text(x+18, y+5, self.lang.play + ' · ' + note['speaker'], w-22, 8.5, 'Strong', WHITE)
        self.link(x, y, w, 18, DOMAIN + note['audio'])

    def page(self, heading, tag, intro=''):
        if self.live:
            draw_horizontal_page(self.c, f'{self.n} de {self.total}', self.palette, source_url=self.url)
            self.c.linkURL(self.url, (L, 7*mm, L+265, 12*mm), thickness=0)
            entry = 'page' + str(self.n)
            self.c.bookmarkPage(entry)
            self.c.addOutlineEntry(heading, entry)
        trail = 'CHATLAB   /   ' + self.lang.name.upper() + '   /   ' + self.m['thread'].split(' · ')[0].upper()
        self.text(L, 114.5, trail + '   /   0' + self.section[-1], 352, 8.8, 'Code', self.blue)
        self.text(E, 114.5, 'GUÍA DOCENTE' if self.teacher else self.lang.edition.upper(), 135, 8.8, 'Code', self.red, 'right')
        self.line(131)
        self.text(L, 143, heading, U-101, 26 if self.n == 1 else 23, 'Heading', self.primary, minimum=16)
        self.text(E, 150, tag.upper(), 94, 8.7, 'Code', self.blue, 'right')
        return self.para(L, 176, intro, shade=self.muted) + 12 if intro else 184

    def tag(self, y, title, note=''):
        self.text(L, y, title, U-128 if note else U, 12.1, 'Heading', self.primary)
        if note:
            self.text(E, y+2, note.upper(), 118, 8.5, 'Code', self.red, 'right')

    def tip(self, y, label, body):
        end = self.para(L+13, y+22, body, U-26, 10, 13.2, draw=False)
        self.box(L, y, U, end-y+9, self.band)
        self.box(L, y+6, 3, end-y-4, self.blue, 1)
        self.text(L+13, y+7, label, U-26, 8.65, 'Code', self.blue)
        self.para(L+13, y+22, body, U-26, 10, 13.2)
        return end+9

    def dot(self, y, j, hit=False):
        self.box(L+1, y, 16, 16, self.primary if hit else WHITE, 8, not hit)
        self.text(L+9, y+4, LETTERS[j], 12, 9, 'Heading', WHITE if hit else self.primary, 'center')

    def chat(self, y, i, compact=False):
        note = self.t[i]
        rows = note['lead'] + [[note['speaker'], note['line']]]
        for j, (who, msg) in enumerate(rows):
            last = j == len(rows)-1
            pad = (5.7 if compact else 7.8) * self.sp
            fs = (10.2 if compact else 10.85) * self.fs
            text_x = L + (87 if self.code in ('ja', 'ko') else 78)
            width = E - text_x - (106 if last else 10)
            end = self.para(text_x, y+pad, msg, width, fs, fs*1.30, bold=True, draw=False)
            height = max(24, end-y+pad)
            self.photo(self.speakers[who], L, y+1, 22.5, 22.5, 11.25)
            self.box(L+32, y, U-32, height, self.band if last else '#f4f6f9')
            self.text(L+41, y+pad+1, who, text_x-L-45, fs-.5, 'Heading', self.primary if last else self.blue)
            self.para(text_x, y+pad, msg, width, fs, fs*1.30, bold=True)
            if last:
                self.play(note, y+(height-18)/2)
            y += height + 5*self.sp
        return y

    def key(self, i):
        return 'CLAVE ' + LETTERS[self.orders[i].index(0)]

    def options(self, y, i):
        for j, idx in enumerate(self.orders[i]):
            hit = idx == 0 and self.teacher
            self.dot(y+1, j, hit)
            msg = self.t[i]['choices'][idx]['say']
            self.text(L+27, y+3, msg, U-114, 10.95*self.fs, 'Strong' if hit else 'Body', self.primary if hit else self.ink)
            if hit:
                self.text(E, y+4, 'CORRECTA', 73, 8.4, 'Code', self.blue, 'right')
            y += 18 + 6*self.sp
            if j < 2:
                self.line(y-3, L+27, E, True)
        return y

    def first(self):
        c = self.lang
        y = self.page(self.m['title'], c.turn + ' 01')
        self.photo(ROOT / 'public' / self.m['image'][1:], L, y, 231, 130, 8)
        x = L+248
        self.text(x, y+1, c.goal.upper(), E-x, 9, 'Code', self.red)
        end = self.para(x, y+18, self.m['goal'], E-x, 11.15, 15.4, self.primary, 'Strong')
        assert end < y+95, self.name
        for j, (who, path) in enumerate(sorted(self.speakers.items(), key=lambda entry: entry[1].stem)):
            base = x+j*81
            self.photo(path, base, y+97, 24, 24, 12)
            self.text(base+28, y+104, who, 49, 10.3, 'Heading', self.primary)
        if self.teacher:
            y = self.para(L, 326, self.lesson['objective'], U-63, 10.1, 13.5, self.primary, 'Strong')
            self.text(E, 327, '25 MIN', 50, 8.7, 'Code', self.red, 'right')
        else:
            self.text(L, 329, c.student, 50, 10, 'Strong', self.muted)
            self.line(341, L+54, E-164)
            self.text(E-142, 329, c.date, 39, 10, 'Strong', self.muted)
            self.line(341, E-99, E)
            y = 341
        y += 16*self.sp
        self.tag(y, '01   ' + self.questions[0], c.choose)
        y = self.para(L, y+19, c.start, size=10.2, shade=self.muted)
        y = self.chat(y+10*self.sp, 0)
        y = self.options(y+4, 0)
        if self.teacher:
            y = self.tip(y+5, self.key(0) + '   /   PISTA PARA LA CLASE', self.t[0]['note']['explain'])
            footer = 'Antes de escuchar   ·   ' + self.lesson['warmup']
        else:
            y = self.para(L, y+9, c.clues, size=10.7, font='Strong', shade=self.primary)
            self.line(y+17)
            y += 37
            self.line(y)
            footer = 'Resuelve primero las páginas 1 a 4. En la 5 tienes el vocabulario y en la 6 puedes comprobar en español lo que escuchaste.'
        y = max(713, y+13*self.sp)
        self.line(y)
        return self.para(L, y+9, footer, size=9.7, leading=12.3, shade=self.muted)

    def routes(self):
        c = self.lang
        intro = ('Pide que elijan una ruta y lean el chat privado en parejas. Cada fila conecta una respuesta con la reacción del contacto.'
                 if self.teacher else c.path)
        y = self.page(c.routes, c.turn + ' 02', intro)
        y = self.chat(y, 1, True) + 3
        for j, o in enumerate(self.t[1]['choices']):
            b = o['branch']
            self.line(y)
            y += 8*self.sp
            self.dot(y, j)
            self.text(L+24, y+2, o['say'], U-130, 10.55*self.fs, 'Heading', self.primary)
            self.play(b, y-1)
            fs = 9.55*self.fs
            y = self.para(L+24, y+18, o['speaker']+'  ·  '+o['reply'], U-24, fs, fs*1.25, self.muted)
            fs = 10.3*self.fs
            y = self.para(L+24, y+2, b['line'], U-24, fs, fs*1.27, bold=True) + 6*self.sp
            for k, r in enumerate(b['choices']):
                self.text(L+2, y+1, str(k+1), 16, 8.35, 'Code', self.blue)
                fs = 9.5*self.fs
                a = self.para(L+24, y, r['say'], 194, fs, fs*1.25, self.primary, 'Strong')
                z = self.para(L+235, y, r['reply'], U-235, fs, fs*1.25, self.muted)
                self.box(L+226, y+1, 1.2, max(a,z)-y-2, self.light, .5)
                y = max(a,z) + 3.5*self.sp
            y += 6*self.sp
        if self.teacher:
            return self.tip(max(y, 679), 'DECISIÓN LIBRE   /   PARA COMENTAR EN PAREJAS', self.t[1]['note']['explain'])
        y = max(y+3, 688)
        self.text(L, y+1, c.why, 206, 10.4, 'Strong', self.primary)
        self.text(E-155, y+1, 'A   B   C       /       1   2   3', 155, 9.7, 'Code', self.blue)
        self.line(y+31)
        self.line(y+51)
        return y+51

    def details(self):
        c = self.lang
        lead = ('Reproduce cada nota dos veces. Pide que subrayen el dato que descarta cada alternativa.' if self.teacher else c.listen)
        y = self.page(c.details, c.turn + ' 03 + 04', lead)
        for i in (2, 3):
            note = self.t[i]['note']
            self.tag(y, f'0{i+1}   '+self.questions[i-1], c.choose)
            y = self.chat(y+20, i, True)
            y = self.options(y+1, i)
            if self.teacher:
                y = self.para(L, y+3, self.key(i)+'   /   '+note['answer'], U, 10, 13.1, self.blue, 'Strong')
                y = self.para(L, y+6*self.sp, note['ask'], U, 10.25, 13.1, self.primary, 'Strong')
            else:
                span = self.text(L, y+6, c.twice, 206, 9.9, 'Strong', self.blue)
                self.line(y+17, L+span+9)
                self.line(y+37)
                y += 39
            if i == 2:
                y = max(462, y+14*self.sp)
                self.line(y)
                y += 15*self.sp
        return y

    def qr(self, y):
        if not self.live:
            return
        qr = QrCodeWidget(self.url, barLevel='M', barFillColor=color(self.primary), barBorder=4)
        x0, _, x1, _ = qr.getBounds()
        size = 68/(x1-x0)
        widget = Drawing(68, 68, transform=[size, 0, 0, size, 0, 0])
        widget.add(qr)
        renderPDF.draw(widget, self.c, E-68, H-y-68)
        self.link(L, y, U, 68, self.url)

    def closing(self):
        c = self.lang
        note = self.t[4]['note']
        y = self.page(c.end, c.turn + ' 05', note['explain'] if self.teacher else c.another)
        y = self.chat(y, 4, True) + 5*self.sp
        for j, o in enumerate(self.t[4]['choices']):
            self.dot(y, j)
            self.text(L+25, y+2, o['say'], U-25, 10.65, 'Heading', self.primary)
            y = self.para(L+25, y+18, o['speaker']+' · '+o['reply'], U-25, 10.15, 13, self.muted) + 9*self.sp
        y += 5*self.sp
        self.line(y)
        y += 15*self.sp
        self.tag(y, 'Para comentar en clase' if self.teacher else c.reply, '05')
        if self.teacher:
            y = self.para(L, y+20, note['ask'], U, 10.3, 13.5, self.primary, 'Strong')
            y = self.para(L, y+4, note['answer'], U, 10.3, 13.5)
        else:
            y = self.para(L, y+19, self.questions[3], U, 10.2, 13.2, self.muted)
            self.line(y+18)
            self.line(y+37)
            y += 37
        y += 20*self.sp
        self.tag(y, c.aloud, '20–30 S')
        y = self.para(L, y+20, self.lesson['practice'] if self.teacher else self.exercise['oral'], U, 10.35, 13.6, self.muted)
        if self.teacher:
            y = self.para(L, y+8, self.exercise['voice'], U, 10.6, 14.1, self.primary, 'Strong')
        else:
            self.line(y+20)
            self.line(y+40)
            y += 40
        y = max(y+12*self.sp, 681)
        self.line(y)
        self.qr(y+4)
        self.text(L, y+12, c.again, U-81, 12, 'Heading', self.primary)
        self.para(L, y+31, c.returnTo, U-88, 10.1, 13.3, self.blue)
        return y+72

    def glossary(self):
        c = self.lang
        y = self.page(c.words, '01 – 05', 'Cubre la columna derecha y pide al grupo que use tres expresiones en un mensaje nuevo.'
                      if self.teacher else c.learn)
        y = max(205, y)
        x = L+155
        self.text(L, y, c.name.upper() + '   /   ' + c.turn.upper(), 145, 8.25, 'Code', self.blue)
        self.text(x, y, 'SIGNIFICADO   /   EJEMPLO DE USO', E-x, 8.25, 'Code', self.blue)
        y += 14
        step = min((LIMIT-5-y)/len(self.vocab), 37)
        for word in self.vocab:
            term, category = word['term'], word['category']
            self.line(y, faint=True)
            dy = (step-22)/2
            self.text(L, y+dy, term, x-L-8, 10.7, 'Heading', self.primary)
            self.text(L, y+dy+12.6, f"0{word['turn']}  /  {category}", x-L-8, 8, 'Code',
                      self.red if category in ('Phrasal verb','Modismo','Forma reducida') else self.blue)
            meaning = word['meaning']
            self.text(x, y+dy, meaning[0].upper()+meaning[1:], E-x, 9.85, 'Strong')
            self.text(x, y+dy+12.3, self.examples[term], E-x, 9.15, 'Body', self.muted)
            y += step
        return y

    def translations(self):
        y = self.page('Las notas de voz en español', '01 – 05',
                      'Identifica cada voz y busca en el audio la expresión que transmite la misma idea.')
        for i, turn in enumerate(self.t):
            rows = [(f'0{i+1}', turn)]
            if i == 1:
                rows += [('02' + LETTERS[k], o['branch']) for k,o in enumerate(turn['choices'])]
            for name, note in rows:
                self.line(y, faint=True)
                pad = 7.4*self.sp
                self.text(L, y+pad+1, name, 23, 9.6, 'Code', self.red if len(name)>2 else self.blue)
                self.text(L+28, y+pad, note['speaker'], 36, 10.6, 'Heading', self.primary)
                z = self.para(L+69, y+pad, self.m['translations'][note['line']], U-69, 10.45*self.fs, 13.6*self.fs)
                y = z + pad
        y = max(y+12*self.sp, 485)
        self.tag(y, 'Cómo suena en el chat', self.lang.name)
        y += 23
        for src, plain, explanation in self.spoken:
            a = self.para(L, y, src, 131, 10.1, 12.6, self.primary, 'Heading')
            b = self.para(L+139, y, plain, 128, 9.75, 12.6, self.blue, 'Strong')
            d = self.para(L+277, y, explanation, U-277, 9.6, 12.6, self.muted)
            y = max(a, b, d) + 7*self.sp
        y += 4
        self.line(y)
        y += 13*self.sp
        self.tag(y, 'Una última prueba')
        y = self.para(L, y+20, self.exercise['task'], size=10.7, leading=14.3)
        if self.teacher:
            return self.tip(y+10, 'MODELO   /   ACEPTA FORMULACIONES EQUIVALENTES',
                            '«'+self.exercise['answer']+'»  '+self.exercise['hint'])
        for number in range(3):
            y += 20
            self.line(y)
        return y

    def key_page(self):
        y = self.page('Guía de retroalimentación', '01 · 03 · 04',
                      'Las letras corresponden a esta hoja. En ChatLab el orden puede cambiar. Lee la reacción y pide que busquen la pista antes de explicar el error.')
        for i in (0, 2, 3):
            note = self.t[i]['note']
            self.tag(y, f'0{i+1}   '+note['focus'], self.key(i))
            y = self.para(L, y+18, note['ask'], U, 10.15*self.fs, 13*self.fs, self.blue, 'Strong') + 6*self.sp
            reasons = [note['answer'], *note['traps']]
            for j, idx in enumerate(self.orders[i]):
                o = self.t[i]['choices'][idx]
                self.dot(y+1, j, idx == 0)
                z = self.para(L+25, y, o['speaker']+' · “'+o['reply']+'”', U-25,
                              10.3*self.fs, 13.3*self.fs, self.primary, 'Strong')
                y = self.para(L+25, z+1.5, reasons[idx], U-25, 9.95*self.fs, 12.7*self.fs, self.muted) + 8*self.sp
            self.line(y)
            y += 13*self.sp
        return self.tip(y, 'TURNOS 02 Y 05   /   DECISIONES SIN PUNTUACIÓN',
                        'En el chat privado, pregunta qué cambió al elegir otra ruta. En el último turno, compara las tres reacciones y pide que justifiquen su elección con una frase del chat.')

    def render(self):
        pages = [self.first, self.routes, self.details, self.closing, self.glossary, self.translations, self.key_page]
        summary = []
        for self.n, paint in enumerate(pages[:self.total], 1):
            # Measure, then draw. Spend any spare height on legible spacing, never cut a sentence.
            self.live = False
            for self.sp, self.fs in [(1.06,1), (1,1), (.90,1), (.80,1), (.78,.96), (.7,.94), (.6,.93), (.55,.90)]:
                height = paint()
                if height <= LIMIT-.5:
                    break
            else:
                raise ValueError(('page overflow', self.name, self.n, height))
            self.live = True
            assert abs(height - paint()) < .01
            summary.append(f'{round(height)}@{self.fs:g}')
            self.c.showPage()
        self.c.save()
        print(self.name, *summary)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('catalog', type=Path)
    cli.add_argument('output', type=Path)
    cli.add_argument('japanese', type=Path, help='Complete variable Noto Sans JP font')
    cli.add_argument('--cache', type=Path)
    cli.add_argument('--locale', help='Render only this locale')
    args = cli.parse_args()
    args.output.mkdir(exist_ok=True, parents=True)
    with TemporaryDirectory() as tmp:
        cache = args.cache or Path(tmp)
        prepare(cache, args.japanese)
        register_fonts(cache)
        practice, speech = load(HERE/'practice.json'), load(HERE/'speech.json')
        examples = {}
        for path in HERE.glob('examples-*.json'):
            examples.update(load(path))
        oral = {}
        for path in HERE.glob('oral-*.json'):
            oral.update(load(path))
        prompts = {}
        for path in HERE.glob('prompts-*.json'):
            prompts.update(load(path))
        catalog = load(args.catalog)
        assert len({(m['locale'], m['section']) for m in catalog}) == 48
        for m in catalog:
            loc, key = m['locale'], m['section']
            if args.locale and loc != args.locale:
                continue
            for role in (False, True):
                exercise = {**practice[loc][key], 'oral': oral[loc][key]}
                guide = Handout(m, exercise, speech[loc][key], examples[loc][key], prompts[loc][key], role, args.output)
                guide.render()


if __name__ == '__main__':
    main()
