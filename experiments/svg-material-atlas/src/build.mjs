import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {categories,recipes} from './materials.mjs';
import {renderSVG} from './svg-engine.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),dist=path.join(root,'dist');
await mkdir(path.join(dist,'svg'),{recursive:true});await mkdir(path.join(dist,'assets'),{recursive:true});
const items=[];
for(const r of recipes){
 const svg=renderSVG(r),before=renderSVG(r,{before:true});
 await writeFile(path.join(dist,'svg',`${r.id}.svg`),svg);
 await writeFile(path.join(dist,'svg',`${r.id}-before.svg`),before);
 let overlaySvg;
 if(r.cyber||r.overlayAsset){overlaySvg=renderSVG({...r,overlay:true});await writeFile(path.join(dist,'svg',`${r.id}-overlay.svg`),overlaySvg);}
 items.push({...r,svg,before,...(overlaySvg?{overlaySvg}: {})});
}
const metallic=await readFile(path.join(dist,'assets','EX-gold.svg'),'utf8');
await mkdir(path.join(root,'checks'),{recursive:true});
const partials=[];
for(const [slug,ja,en,palette] of [
 ['gold','月だけゴールド','Gold moon only',null],
 ['silver','月だけシルバー','Silver moon only',['#233447','#7d94a9','#c8d7e1','#edf7fc','#ffffff','#bed1df','#657c90','#293c50','#7e99ad','#dfedf6','#ffffff','#a4bdcc','#344e64']],
 ['hologram','月だけホログラム','Holographic moon only',['#4d4973','#928bc0','#b0ece9','#e6f6d2','#fce6ec','#edb6e5','#9a7eb4','#6679b9','#84dcd0','#e6edbb','#ffe6b6','#cf9cc5','#6f6ba1']]
]){
 const id=`EX-${slug}`;let svg=metallic;
 if(palette){let n=0;svg=svg.replace(/(<linearGradient[^>]*id="moon"[^>]*>)([\s\S]*?)(<\/linearGradient>)/,(_,start,body,end)=>start+body.replace(/stop-color="#[0-9a-fA-F]{6}"/g,()=>`stop-color="${palette[n++%palette.length]}"`)+end);}
 await writeFile(path.join(dist,'assets',`${id}.svg`),svg);
 await writeFile(path.join(dist,'assets',`${id}-source.js`),`window.SVG_PARTIAL_SOURCES=window.SVG_PARTIAL_SOURCES||{};window.SVG_PARTIAL_SOURCES[${JSON.stringify(id)}]=${JSON.stringify(svg)};`);
 partials.push({id,partial:true,ja,en,file:`assets/${id}.svg`,beforeFile:'assets/portrait-before.svg',sourceScript:`assets/${id}-source.js`,desc:'元の人物の色・線を保ち、背景の月の面だけを変更した部分適用例。',tech:'既存パスのfill差し替え / 多段linearGradient / 月面clipPath / ヘアライン',note:'既存SVGのid="moon"の定義と、id="lunar-engraving"内の装飾だけを変更。人物・衣装・背景の他要素は同一。全ソースをコピー、または完成SVGを保存できます。'});
}
const hero=renderSVG(recipes.find(r=>r.id.startsWith('10-01')),{prefix:'hero-celestial'});
await writeFile(path.join(dist,'assets','catalog-data.js'),`window.SVG_ATLAS=${JSON.stringify({categories,items,partials,hero})};`);
await writeFile(path.join(root,'checks','manifest.json'),JSON.stringify({count:items.length,animated:items.filter(r=>r.motion).length,categories:categories.map(([id,ja])=>({id,ja,count:items.filter(r=>r.cat===id).length})),items:items.map(({id,ja,en,cat,motion})=>({id,ja,en,cat,motion})),partials:partials.map(({id,file})=>({id,file}))},null,2));
console.log(`Built ${items.length} studies (${items.filter(r=>r.motion).length} animated), ${partials.length} selective-application examples.`);

