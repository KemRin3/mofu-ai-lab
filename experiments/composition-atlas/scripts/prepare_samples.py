"""Prepare a resumable set of missing image pairs for MOFU Image Engine."""
import argparse
import json
import os
from pathlib import Path

from PIL import Image
import yaml

ROOT = Path(__file__).resolve().parents[1]
DEFAULTS = dict(model='h3_image_w4a8',width=768,height=480,steps=6,guidance=1,
                sampler='euler',scheduler='simple',seed=7241,preview_interval=0,
                reference_resolution=768)
STYLE = ('Create a finished editorial illustration in muted slate blue, ochre and ivory, '
         'with natural daylight and tactile painted surfaces. No captions, guides or arrows. ')
GUIDE = 'Use <Picture 1> strictly for placement, pose, lens and relative scale. Render a finished scene. '


def main():
    parser=argparse.ArgumentParser(__doc__)
    parser.add_argument('workspace',type=Path)
    parser.add_argument('--import-results',action='store_true')
    args=parser.parse_args()
    work=args.workspace.resolve()
    work.mkdir(parents=True,exist_ok=True)
    entries=json.loads((ROOT/'catalog.json').read_text(encoding='utf-8'))['items']
    subjects={}
    for source in (ROOT/'data').glob('subjects-*.json'):
        subjects.update(json.loads(source.read_text(encoding='utf-8-sig')))
    records=ROOT/'samples/manifest.json'
    records.parent.mkdir(exist_ok=True)
    manifest=json.loads(records.read_text(encoding='utf-8')) if records.exists() else {}
    review_file=work/'reviews.json'
    reviews=json.loads(review_file.read_text(encoding='utf-8-sig')) if review_file.exists() else {}
    for part in sorted(work.glob('*-reviews.json')):
        reviews.update(json.loads(part.read_text(encoding='utf-8-sig')))
    cuts=[]
    for item in entries:
        key=item['id']
        for mode in ['text','guided']:
            cid=key+'-'+mode
            ref=item['reference'] if mode=='guided' else None
            prompt=(GUIDE if ref else '')+STYLE+subjects.get(key,'')+' '+item['positive']
            if ref and manifest.get(key,{}).get('text',{}).get('prompt'):
                prompt=GUIDE+manifest[key]['text']['prompt']
            cut=dict(id=cid,image_prompt=prompt,seed=DEFAULTS['seed'],reference_images=[str(ROOT/ref)] if ref else [])
            if args.import_results:
                images=sorted((work/'outputs'/cid).glob('*.png'))
                if len(images)>1:
                    raise RuntimeError(f'Ambiguous outputs for {cid}')
                if images:
                    dest=ROOT/'images'/f'{cid}.webp'
                    dest.parent.mkdir(exist_ok=True)
                    with Image.open(images[0]) as im:
                        actual=json.loads(im.info.get('mofu_image_engine','{}'))
                        im.convert('RGB').save(dest,quality=91)
                    old=manifest.setdefault(key,{}).get(mode,{})
                    manifest[key][mode]=dict(status='generated',image=dest.relative_to(ROOT).as_posix(),
                        reference=ref,prompt=actual.get('prompt',prompt),negative=actual.get('negative_prompt',''),
                        conditions={k:actual.get(k,v) for k,v in DEFAULTS.items()},
                        review=reviews.get(cid,old.get('review','構図反映は未評価')))
            if not manifest.get(key,{}).get(mode,{}).get('image'):
                cuts.append(cut)
    if args.import_results:
        tmp=records.with_suffix('.tmp')
        tmp.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
        os.replace(tmp,records)
    else:
        batch=dict(project={'title':'Composition atlas'},output_dir=str(work/'outputs'),image_defaults=DEFAULTS,cuts=cuts)
        (work/'cuts.yaml').write_text(yaml.safe_dump(batch,allow_unicode=True,sort_keys=False),encoding='utf-8')
        print(f'{len(cuts)} missing samples prepared')


if __name__=='__main__':
    main()

