"""Build the paired speaker scripts from the exact content in the HTML files.

Requires python-docx, PyMuPDF, Pillow and LibreOffice (soffice).
Run after export-deck.cjs. See README.md for a reproducible example.
"""
import argparse
import io
import json
import os
import re
import subprocess
import tempfile
from pathlib import Path

import fitz
from PIL import Image
from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_TAB_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.opc.constants import RELATIONSHIP_TYPE as RT
from docx.shared import Mm, Pt, RGBColor

ROOT = Path(__file__).resolve().parents[1]
COURSE = ROOT / 'public/nursing-lab/tcu'
# Bob's own copies. The folder is in .gitignore and is never published.
SCRIPTS = ROOT / 'speaker-scripts'
FOREST = '124637'
INK = '183B31'
RUST = '994222'
SOFT = '426356'
STROKE = 'B1BEA7'
BOOK_WIDTH = Mm(178)
SANS = 'Noto Sans CJK TC'
SERIF = 'Noto Serif CJK TC'


def field(name, attrs=None):
    obj = OxmlElement('w:' + name)
    for key, val in (attrs or {}).items():
        obj.set(qn('w:' + key), str(val))
    return obj


def color(value):
    return RGBColor.from_string(value)


def style_run(run, size, shade=INK, bold=False, serif=False, lang=0):
    run.font.name = 'Georgia' if serif else 'Arial'
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.color.rgb = color(shade)
    props = run._element.get_or_add_rPr()
    props.rFonts.set(qn('w:eastAsia'), SERIF if serif else SANS)
    props.append(field('lang', {'val': 'en-US' if lang else 'zh-TW', 'eastAsia': 'zh-TW'}))
    return run


def spacing(p, line, before=0, after=0):
    f = p.paragraph_format
    f.line_spacing = Pt(line)
    f.space_before, f.space_after = Pt(before), Pt(after)
    f.widow_control = False
    f.keep_with_next = False
    f.keep_together = False
    return p


def rule(p, edge='bottom'):
    borders = field('pBdr')
    borders.append(field(edge, {'val': 'single', 'sz': '6', 'color': STROKE, 'space': '5'}))
    p._p.get_or_add_pPr().append(borders)


def link(p, name, url):
    lnk = OxmlElement('w:hyperlink')
    lnk.set(qn('r:id'), p.part.relate_to(url, RT.HYPERLINK, is_external=True))
    r = p.add_run(name)
    style_run(r, 10.5, FOREST)
    r.font.underline = True
    lnk.append(r._r)
    p._p.append(lnk)


def clock(seconds):
    return f'{seconds//60:02d}:{seconds%60:02d}'


def preview_image(path, pdf, number):
    # Scale slide previews only for the printed script. The slides remain intact.
    if path and path.is_file():
        raw = Image.open(path)
    else:
        pg = pdf[number-1]
        pix = pg.get_pixmap(matrix=fitz.Matrix(1.3, 1.3))
        raw = Image.frombytes('RGB', (pix.width, pix.height), pix.samples)
    raw.thumbnail((1296, 729), Image.Resampling.LANCZOS)
    dest = io.BytesIO()
    raw.convert('RGB').save(dest, 'JPEG', quality=88, optimize=True)
    dest.seek(0)
    return dest


def build_script(material, lang, shots):
    code = 'en' if lang else 'zh'
    suffix = '-en' if lang else ''
    name = SCRIPTS / ('TCU-Script' + suffix + '.docx')
    title = 'One Paper, Three Tools' if lang else '一篇文章，三個工具'
    doc = Document()
    doc.core_properties.author = '游明勳 Bob Yu'
    doc.core_properties.title = title + ('  |  Speaker script' if lang else '　逐頁講稿')
    doc.core_properties.subject = 'Tzu Chi University · 60 min · {} slides'.format(len(material['pages']))
    doc.core_properties.language = 'en-US' if lang else 'zh-TW'
    section = doc.sections[0]
    section.page_width, section.page_height = Mm(210), Mm(297)
    section.left_margin = section.right_margin = Mm(16)
    section.top_margin, section.bottom_margin = Mm(20), Mm(18)
    section.header_distance = section.footer_distance = Mm(9)
    base = doc.styles['Normal']
    base.font.name = 'Arial'
    base.font.size = Pt(13)
    base._element.get_or_add_rPr().rFonts.set(qn('w:eastAsia'), SANS)
    def run(p, text, *args):
        return style_run(p.add_run(text), *args, lang=lang)
    def dual(p, left, right, lcolor=SOFT, bold=False, size=10.5):
        p.paragraph_format.tab_stops.add_tab_stop(BOOK_WIDTH, WD_TAB_ALIGNMENT.RIGHT)
        run(p, left, size, lcolor, bold)
        run(p, '\t' + right, size, lcolor, bold)
    hdr = spacing(section.header.paragraphs[0], 16)
    hdr.style = doc.styles['Normal']
    dual(hdr, title, 'SPEAKER SCRIPT     /     60 MIN' if lang else '講者逐頁稿　　／　　60 分鐘', FOREST, True, 11)
    rule(hdr)
    ftr = spacing(section.footer.paragraphs[0], 16)
    ftr.style = doc.styles['Normal']
    rule(ftr, 'top')
    dual(ftr, 'Bob Yu     /     Tzu Chi University' if lang else '游明勳 Bob　　／　　慈濟大學教師交流',
         'Press P in the HTML slides for presenter view' if lang else 'HTML 投影時按 P，另開講者視窗', SOFT, False, 9.8)
    pdf = fitz.open(COURSE / ('TCU-Tools'+suffix+'.pdf'))
    for pg in material['pages']:
        idx = pg['n']
        text = pg['lang'][lang]
        ch = pg['chapter']
        t0, t1 = pg['start'], pg['start'] + pg['duration']
        # Use pageBreakBefore on the first paragraph so the previous page never
        # accumulates a hidden blank line, including in Microsoft Word.
        band = spacing(doc.add_paragraph(), 18, 0, 1)
        band.paragraph_format.page_break_before = idx != 1
        section_name = material['chapters'][ch][lang]
        left = f'{idx:02d} / {len(material["pages"])}     ·     {section_name}'
        dur = str(pg['duration']) + (' sec' if lang else ' 秒')
        when = f'{clock(t0)} – {clock(t1)}     /     {dur}' if pg['duration'] else ('After class' if lang else '課後看')
        dual(band, left, when, RUST, True, 11.5)
        full_title = text['title'].replace('~', ' ' if lang else '')
        h = spacing(doc.add_paragraph(style='Heading 1'), 31, 0, 8)
        run(h, full_title, 23 if lang else 21.5, FOREST, True, True)
        preview = doc.add_paragraph()
        preview.paragraph_format.line_spacing = 1.0
        preview.paragraph_format.space_before = Pt(0)
        preview.paragraph_format.space_after = Pt(0)
        preview.alignment = WD_ALIGN_PARAGRAPH.CENTER
        arg = (shots / f'{code}-{idx}.jpg') if shots else None
        shape = preview.add_run().add_picture(preview_image(arg, pdf, idx), width=BOOK_WIDTH)
        shape._inline.docPr.set('descr', full_title+' · '+text['body'].replace('|', ' '))
        def heading(label, accent=RUST, before=8):
            p = spacing(doc.add_paragraph(), 17, before, 2)
            run(p, label, 11.7, accent, True)
        heading('What to say' if lang else '講給大家聽', RUST, 10)
        speech = spacing(doc.add_paragraph(), 21 if lang else 23.5)
        run(speech, text['script'], 14.2 if lang else 14.7)
        heading('Show the class' if lang else '現場操作', FOREST)
        run(spacing(doc.add_paragraph(), 18.5 if lang else 20), text['action'], 12.5 if lang else 13.1)
        heading('If someone gets stuck' if lang else '跟不上時', FOREST)
        run(spacing(doc.add_paragraph(), 18.5 if lang else 20), text['help'], 12.5 if lang else 13.1)
        if pg['links']:
            links = spacing(doc.add_paragraph(), 17, 11)
            run(links, 'Open     ' if lang else '延伸資料　　', 10.5, RUST, True)
            for j, key in enumerate(pg['links']):
                ref = material['refs'][key]
                if j:
                    run(links, '     /     ', 10.5, SOFT)
                link(links, ref[lang], ref[2])
    doc.save(name)
    pdf.close()
    return name


def compact(source, count):
    """Re-encode only large RGB artwork, retaining the original page streams.

    Rewriting the entire resource graph can remove Chromium's pattern fills.
    The first image on each page is the illustration. Leave all UI screenshots
    untouched, since their labels need to remain legible at high magnification.
    """
    temp = source.with_suffix('.printing.pdf')
    with fitz.open(source) as pdf:
        assert len(pdf) == count
        links = [[x.get('uri') for x in page.get_links()] for page in pdf]
        text = [page.get_text() for page in pdf]
        seen = set()
        for page in pdf:
            figures = page.get_images()
            if not figures:
                continue
            xref, mask, width, height, depth, space, _, _, encoding = figures[0][:9]
            if xref in seen or mask or depth != 8 or encoding != 'FlateDecode':
                continue
            if width != height and page.number != 0:
                continue
            seen.add(xref)
            pix = fitz.Pixmap(pdf, xref)
            if pix.alpha or pix.n != 3 or len(pdf.xref_stream_raw(xref)) < 240_000:
                continue
            encoded = pix.tobytes('jpeg', jpg_quality=92)
            if len(encoded) >= len(pdf.xref_stream_raw(xref)):
                continue
            pdf.update_stream(xref, encoded, compress=False)
            pdf.xref_set_key(xref, 'Filter', '/DCTDecode')
            pdf.xref_set_key(xref, 'DecodeParms', 'null')
        pdf.save(temp, garbage=1, deflate=True)
    with fitz.open(temp) as pdf:
        assert len(pdf) == count
        assert [[x.get('uri') for x in page.get_links()] for page in pdf] == links
        assert [page.get_text() for page in pdf] == text
        for page in pdf:
            fitz.TOOLS.mupdf_warnings(reset=True)
            page.get_pixmap(matrix=fitz.Matrix(0.55, 0.55))
            msg = fitz.TOOLS.mupdf_warnings(reset=True)
            if msg:
                raise ValueError(f'{source}, page {page.number+1} · {msg}')
    if temp.stat().st_size < source.stat().st_size * 0.8:
        os.replace(temp, source)
    else:
        temp.unlink()


def plain(text):
    # The Mac key symbols come from a fallback font, so PDF extraction can return
    # them out of order at a line break. Compare everything else.
    return re.sub(r'[\s\u200b\xad⇧⌘]+', '', text)


def main():
    p = argparse.ArgumentParser()
    p.add_argument('--shots', type=Path)
    p.add_argument('--compact', action='store_true', help='Compress exported slide PDFs after a fresh export')
    options = p.parse_args()
    data = []
    for file in ('index', 'en'):
        source = (COURSE / 'slides' / (file+'.html')).read_text(encoding='utf8')
        data.append(json.loads(source.split('const lesson=', 1)[1].split('\nconst images=', 1)[0]))
    if data[0] != data[1]:
        raise ValueError('Build both HTML editions before generating the scripts.')
    SCRIPTS.mkdir(exist_ok=True)
    count = len(data[0]['pages'])
    docx = [build_script(data[0], i, options.shots) for i in (0,1)]
    with tempfile.TemporaryDirectory() as profile:
        subprocess.run(['soffice', '-env:UserInstallation='+Path(profile).as_uri(),
                        '--headless', '--convert-to', 'pdf', '--outdir', str(SCRIPTS), *docx], check=True)
    for lang, source in enumerate(docx):
        with fitz.open(source.with_suffix('.pdf')) as pdf:
            assert len(pdf) == count, (source, 'pages', len(pdf))
            for page, details in zip(pdf, data[0]['pages']):
                rendered = plain(page.get_text())
                for label in ('script','action','help'):
                    expected = plain(details['lang'][lang][label])
                    assert expected in rendered, (source.name, details['n'], label)
        print(source.name, '· verified speeches, actions and backup plans on all', count, 'pages', flush=True)
    if options.compact:
        for suffix in ('','-en'):
            compact(COURSE / ('TCU-Tools'+suffix+'.pdf'), count)


if __name__ == '__main__':
    main()
