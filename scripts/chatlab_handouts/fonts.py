"""Prepare local static fonts. Only glyphs used on a page are embedded in its PDF."""
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[2]


def prepare(where, japanese):
    where.mkdir(exist_ok=True, parents=True)
    # Source files share the same PostScript name across weights. ReportLab
    # would silently resolve both weights to the first face it registered.
    for locale, family in [('ru', 'welearn-ru'), ('ko', 'noto-sans-kr')]:
        for weight, suffix in [(400, ''), (700, 'Bold')]:
            name = locale + suffix
            target = where / (name + '.ttf')
            if target.is_file():
                continue
            font = TTFont(ROOT / 'public/fonts' / f'{family}-{weight}.ttf')
            for record in font['name'].names:
                if record.nameID == 6:
                    record.string = ('WL-' + name).encode(record.getEncoding())
            font.save(target)
    for name, weight in [('Body', 430), ('Strong', 650), ('Heading', 770), ('Code', 650),
                         ('Japan', 400), ('JapanBold', 700)]:
        target = where / (name + '.ttf')
        if target.is_file():
            continue
        source = ROOT / 'public/chatlab/v4/assets' / ('geist-mono.woff2' if name == 'Code' else 'geist.woff2')
        if name.startswith('Japan'):
            source = japanese
        font = TTFont(source)
        if 'fvar' in font:
            font = instantiateVariableFont(font, {'wght': weight}, inplace=True)
        font.flavor = None
        font['name'].setName('WL-' + name, 6, 3, 1, 0x409)
        font.save(target)


if __name__ == '__main__':
    import sys
    prepare(Path(sys.argv[1]), Path(sys.argv[2]))
