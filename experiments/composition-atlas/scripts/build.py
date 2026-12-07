"""Build the offline viewer, annotated thumbnails and unannotated reference frames."""
import json
from pathlib import Path

from PySide6.QtCore import QByteArray, Qt
from PySide6.QtGui import QImage, QPainter
from PySide6.QtSvg import QSvgRenderer

ROOT = Path(__file__).resolve().parents[1]
PERSON = """<g id="person"><path d="M-4-65Q2-67 5-61L5-58 8-55 5-54Q6-49 1-49L0-45Q7-43 7-37L6-29 13-20 10-18 2-26 0-32 1-24 5-11 7-3 12-2 12 0 4 0 0-10-4-19-7-10-10-2-7-1-7 0-17 0-15-4-13-14-9-26-10-38Q-10-43-5-45L-4-50Q-10-54-8-60Q-8-63-4-65Z"/></g>"""
BG = '<rect width="320" height="200" fill="#dce3e5"/>'
SOURCE = ['layout','camera','drama','format']


def save_json(path, value):
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')


def svg(scene, overlay='', width=320, height=200):
    return ('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" '
            +f'width="{width*3}" height="{height*3}" viewBox="0 0 {width} {height}"><defs>'+PERSON+'</defs>'
            +BG.replace('width="320" height="200"',f'width="{width}" height="{height}"')+'<g fill="#253447">'+scene+'</g>'+overlay+'</svg>').replace(' href=', ' xlink:href=')


def render_png(markup, path):
    renderer = QSvgRenderer(QByteArray(markup.encode()))
    if not renderer.isValid():
        raise ValueError(path)
    image = QImage(renderer.defaultSize(), QImage.Format.Format_ARGB32)
    image.fill(Qt.GlobalColor.transparent)
    painter = QPainter(image)
    renderer.render(painter)
    painter.end()
    if not image.save(str(path)):
        raise OSError(path)


def build():
    entries = []
    for family in SOURCE:
        entries.extend(json.loads((ROOT/'data'/f'{family}.json').read_text(encoding='utf-8-sig')))
    for directory in ['thumbs','references','prompts']:
        (ROOT/directory).mkdir(exist_ok=True)
    records = ROOT/'samples'/'manifest.json'
    samples = json.loads(records.read_text(encoding='utf-8')) if records.exists() else {}
    links=json.loads((ROOT/'data/links.json').read_text(encoding='utf-8-sig'))
    for n,x in enumerate(entries,1):
        key=x['id']
        x['num']=n
        x['thumb']=f'thumbs/{key}.svg'
        x['reference']=f'references/{key}.png'
        scene=x.pop('scene')
        (ROOT/x['thumb']).write_text(svg(scene,x.pop('overlay')), encoding='utf-8')
        render_png(svg(scene),ROOT/x['reference'])
        alternate=x.pop('alternate',None)
        if alternate:
            dest=f"references/{key}-{alternate['ratio']}.png"
            render_png(svg(alternate['scene'],width=alternate['width'],height=alternate['height']),ROOT/dest)
            x['alternate_references']={alternate['ratio']:dest}
        x['samples']={mode:samples.get(key,{}).get(mode,{'status':'pending','image':None})
                      for mode in ['text','guided']}
        x['image']=x['samples']['text']['image']
        x.update(links[key])
    db={'catalog_id':'composition_atlas','display_name':'構図図鑑','items':entries}
    save_json(ROOT/'catalog.json',db)
    (ROOT/'prompts/compositions.tsv').write_text('id\tname\tpositive\tnegative\n'+
        ''.join('\t'.join(x[k].replace('\t',' ').replace('\n',' ') for k in ['id','name','positive','negative'])+'\n' for x in entries),encoding='utf-8-sig')
    template=(ROOT/'viewer/template.html').read_text(encoding='utf-8')
    (ROOT/'index.html').write_text(template.replace('__DATABASE__',json.dumps(db,ensure_ascii=False).replace('<',r'\u003c')),encoding='utf-8')
    print(f'{len(entries)} compositions built')


if __name__=='__main__':
    build()

