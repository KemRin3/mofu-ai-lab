"""Attach one actual ImageGen image and its submitted prompt to a catalog entry."""
import argparse
import json
import os
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]


def main():
    parser=argparse.ArgumentParser(__doc__)
    parser.add_argument('id')
    parser.add_argument('mode',choices=['text','guided'])
    parser.add_argument('image',type=Path)
    parser.add_argument('prompt_file',type=Path)
    parser.add_argument('--review',default='構図反映は未評価')
    args=parser.parse_args()
    items=json.loads((ROOT/'catalog.json').read_text(encoding='utf-8'))['items']
    item=next(x for x in items if x['id']==args.id)
    dest=ROOT/'images'/f'{args.id}-{args.mode}.webp'
    dest.parent.mkdir(exist_ok=True)
    with Image.open(args.image) as im:
        width,height=im.size
        im.convert('RGB').save(dest,quality=92)
    manifest_path=ROOT/'samples/manifest.json'
    manifest_path.parent.mkdir(exist_ok=True)
    manifest=json.loads(manifest_path.read_text(encoding='utf-8')) if manifest_path.exists() else {}
    manifest.setdefault(args.id,{})[args.mode]=dict(status='generated',image=dest.relative_to(ROOT).as_posix(),
        reference=item['reference'] if args.mode=='guided' else None,prompt=args.prompt_file.read_text(encoding='utf-8-sig'),
        conditions=dict(engine='ImageGen',width=width,height=height),review=args.review)
    tmp=manifest_path.with_suffix('.tmp')
    tmp.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    os.replace(tmp,manifest_path)


if __name__=='__main__':
    main()

