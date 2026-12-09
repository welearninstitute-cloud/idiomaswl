"""Approved horizontal capsule motif for portrait A4 WeLearn materials."""

import json
from datetime import datetime
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm

ROOT = Path(__file__).resolve().parents[2]
DESIGN = json.loads((ROOT / 'src/data/pdf/horizontal-letterhead.json').read_text(encoding='utf-8'))
PORTUGUESE = DESIGN['palettes']['portugues']
WORDMARK = ROOT / 'public/images/welearn-pdf-mark.png'
PAGE_W, PAGE_H = A4
UNIT = PAGE_W / DESIGN['designWidth']
SIDE = DESIGN['content']['side'] * UNIT
TOP = DESIGN['content']['top'] * UNIT
BOTTOM = 28 * mm


def uses_portuguese_letterhead(language=None, exam=None):
    return language in ('portugues', 'pt-BR', 'portuguese') or exam == 'celpe-bras'


def horizontal_palette(language=None, exam=None, letterhead=None):
    if uses_portuguese_letterhead(language, exam):
        return PORTUGUESE
    if letterhead == 'horizontal':
        if language not in DESIGN['palettes']:
            raise ValueError('El membrete horizontal requiere un idioma WeLearn.')
        return DESIGN['palettes'][language]
    return None


def draw_portuguese_page(canvas, page, palette=PORTUGUESE, *, notice=None, source_url='https://www.idiomaswl.com', logo_path=WORDMARK):
    draw_horizontal_page(canvas, page, palette, notice=notice, source_url=source_url, logo_path=logo_path)


def draw_horizontal_page(canvas, page, palette, *, notice=None, notice_font='Helvetica',
                         source_url='https://www.idiomaswl.com', logo_path=WORDMARK):
    canvas.saveState()
    corner_x, corner_y = (DESIGN['corner'][axis] * UNIT for axis in ('x', 'y'))
    for x, y, w, h, tone in DESIGN['capsules']:
        x, y, w, h = (value * UNIT for value in (x, y, w, h))
        canvas.setFillColor(colors.HexColor(palette['top'][tone]))
        canvas.roundRect(corner_x + x, PAGE_H - corner_y - y - h, w, h, h / 2, fill=1, stroke=0)
        canvas.setFillColor(colors.HexColor(palette['bottom'][tone]))
        canvas.roundRect(PAGE_W - corner_x - x - w, corner_y + y, w, h, h / 2, fill=1, stroke=0)

    mark = DESIGN['logo']
    logo_w = mark['width'] * UNIT
    logo_h = logo_w * 251 / 760
    if Path(logo_path).is_file():
        canvas.drawImage(str(logo_path), PAGE_W - mark['right'] * UNIT - logo_w,
                         PAGE_H - mark['top'] * UNIT - logo_h, logo_w, logo_h, mask='auto')
    else:
        canvas.setFillColor(colors.HexColor(palette['top'][0]))
        canvas.setFont('Helvetica-Bold', 13)
        canvas.drawRightString(PAGE_W - SIDE, PAGE_H - 19 * mm, 'WeLearn')

    footer_right = SIDE + DESIGN['content']['footerWidth'] * UNIT
    canvas.setStrokeColor(colors.HexColor(palette['rule']))
    canvas.setLineWidth(.4)
    canvas.line(SIDE, 24 * mm, footer_right, 24 * mm)
    canvas.setFillColor(colors.HexColor(palette['muted']))
    canvas.setFont('Helvetica', 7.5)
    canvas.drawString(SIDE, 19.2 * mm, f'© {datetime.now().year} Idiomas WeLearn. Todos los derechos reservados. · idiomaswl.com')
    canvas.drawRightString(footer_right, 19.2 * mm, f'Página {page}')
    canvas.setFont('Helvetica', 6.4)
    canvas.drawString(SIDE, 15.6 * mm, 'Uso personal y educativo. Prohibida su reproducción total o parcial, su venta o su distribución sin autorización escrita.')
    if notice:
        canvas.setFont(notice_font, 6.4)
        canvas.drawString(SIDE, 12.4 * mm, notice)
        canvas.setFont('Helvetica', 6.4)
    if source_url:
        canvas.drawString(SIDE, 9.2 * mm, source_url.replace('https://www.', '').replace('https://', ''))
    canvas.restoreState()
