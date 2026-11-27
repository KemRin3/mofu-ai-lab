/* Local files only: data are regular scripts, so file:// needs no fetch/server. */
(() => {
  'use strict';
  const {categories,items,partials,hero}=window.SVG_ATLAS;
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const h=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const mount=(svg,id,key)=>svg.replaceAll(id,`${id}--${key}`).replace('<svg ','<svg data-motion-override="'+motionOverride+'" ');
  let category='all',page=0,mode='after',onlyMotion=false,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current=null,source='',showBefore=false,opener=null,toastTimer;
  let motionOverride=false;
  $('#total').textContent=items.length;$('#motionTotal').textContent=items.filter(x=>x.motion).length;
  $('#heroArt').innerHTML=hero;
  $('#categories').innerHTML=`<button class="nav-item active" data-cat="all"><span>00</span><span>すべての質感</span><small>${items.length}</small></button>`+categories.map(([id,ja])=>`<button class="nav-item" data-cat="${id}"><span>${id}</span><span>${ja}</span><small>${items.filter(x=>x.cat===id).length}</small></button>`).join('');
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('offscreen',!e.isIntersecting)),{rootMargin:'100px'});
  function animateState(){
    $('main').classList.toggle('paused',!playing);
    $('main').querySelectorAll('svg').forEach(n=>n.setAttribute('data-motion-override',String(motionOverride)));
    $('#motion').setAttribute('aria-pressed',String(playing));
    $('#motion').textContent=playing?'Ⅱ モーション停止':!motionOverride&&matchMedia('(prefers-reduced-motion: reduce)').matches?'▷ 再生（OS設定で停止中）':'▷ モーション再生';
  }
  animateState();
  function showCyber(){category='08';page=0;onlyMotion=false;$('#animatedOnly').setAttribute('aria-pressed','false');$('#search').value='サイバー';library();navActive(document.querySelector('[data-cat="08"]'));render();$('#gallery').scrollIntoView({block:'start'});}
  $('#cyberOnly').onclick=showCyber;
  function showProduction(){category='all';page=0;onlyMotion=false;$('#animatedOnly').setAttribute('aria-pressed','false');$('#search').value='制作素材';library();navActive(document.querySelector('[data-cat="all"]'));render();$('#gallery').scrollIntoView({block:'start'});}
  $('#productionOnly').onclick=showProduction;
  function card(r){
    const movement=r.cyber?(r.kind==='tactical'?'回転・走査':r.kind==='holo'?'反射走査':'走査線'):({rays:'光の揺動',orbit:'回転',equalizer:'バー変化',bokeh:'光球移動',dust:'粒子移動',trails:'光線移動',shutter:'転換',reveal:'転換',halftone:'転換'}[r.kind]||{sweep:'反射走査',pulse:'明滅',sparkle:'反射・輝き',drift:'揺動',hue:'色変化'}[r.motion]||'動き');
    return `<article class="card" data-id="${r.id}"><div class="preview offscreen"><div class="before-pane"><span class="pane-label">BEFORE</span>${mount(r.before,r.id,'before-card')}</div><div class="after-pane"><span class="pane-label">AFTER</span>${mount(r.svg,r.id,'after-card')}</div>${r.motion?`<span class="live-tag">◦ MOTION / ${movement}</span>`:''}</div><div class="card-body"><div class="card-meta"><span>${r.id.toUpperCase()}</span><span>SVG / ${r.svg.includes('<filter')?'FILTER + VECTOR':'VECTOR'}</span></div><h3>${h(r.ja)}</h3><div class="english">${h(r.en)}</div><p class="card-desc">${h(r.desc)}</p><div class="tech" title="${h(r.tech)}">${h(r.tech)}</div><div class="card-actions"><button class="open" data-open="${r.id}">拡大・コード ↗</button><button data-copy="${r.id}">コードコピー</button><a href="svg/${r.id}.svg" download>SVG保存 ↓</a>${r.overlaySvg?`<a href="svg/${r.id}-overlay.svg" data-overlay="true" download>${r.cyber?'透過枠SVG':'透過素材SVG'} ↓</a>`:''}</div></div></article>`;
  }
  function render(){
    observer.disconnect();
    const q=$('#search').value.trim().toLowerCase();
    const filtered=items.filter(r=>(category==='all'||r.cat===category)&&(!onlyMotion||r.motion)&&(!q||[r.id,r.ja,r.en,r.tech,r.desc,r.kind].join(' ').toLowerCase().includes(q)));
    const numPages=Math.ceil(filtered.length/12);page=Math.max(0,Math.min(page,numPages-1));
    const subset=filtered.slice(page*12,(page+1)*12);
    $('#gallery').innerHTML=subset.map(card).join('')||'<div class="empty">該当する質感がありません。検索語やカテゴリを変えてみてください。</div>';
    $('#gallery').classList.toggle('compare',mode==='compare');
    $('#count').textContent=String(filtered.length).padStart(2,'0');
    const cat=categories.find(c=>c[0]===category);
    $('#sectionTitle').childNodes[0].textContent=cat?cat[1]+' ':'すべての質感 ';
    $('#sectionEnglish').textContent=cat?`${cat[0]} / ${cat[2].toUpperCase()}`:'ALL MATERIALS';
    $('#crumb').textContent=cat?cat[2].toUpperCase():'ALL MATERIALS';
    $('#pagination').innerHTML=numPages>1?`<button data-page="prev" ${page===0?'disabled':''}>← 前へ</button><span>${page+1} / ${numPages} · ${filtered.length}点</span><button data-page="next" ${page===numPages-1?'disabled':''}>次へ →</button>`:`<span>${filtered.length} STUDIES</span>`;
    $$('.preview').forEach(n=>observer.observe(n));
    animateState();
  }
  function library(){ $('#library').hidden=false;$('#partials').hidden=true;$('#guide').hidden=true;$('#hero').hidden=false;$('.toolbar').hidden=false; }
  function navActive(el){$$('.nav-item').forEach(n=>n.classList.toggle('active',n===el));}
  $('#categories').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(!b)return;category=b.dataset.cat;page=0;library();navActive(b);render();});
  $('#partialNav').onclick=()=>{navActive($('#partialNav'));$('#library').hidden=true;$('#hero').hidden=true;$('#partials').hidden=false;$('#guide').hidden=true;$('.toolbar').hidden=true;$('#crumb').textContent='SELECTIVE APPLICATION';if(!$('#partialGrid').children.length){$('#partialGrid').innerHTML=partials.map(r=>`<article class="card" data-id="${r.id}"><div class="preview"><div class="after-pane"><img src="${r.file}" alt="${h(r.ja)}" loading="lazy"><span class="pane-label">AFTER / MOON ONLY</span></div></div><div class="card-body"><div class="card-meta">${r.id.toUpperCase()}</div><h3>${h(r.ja)}</h3><div class="english">${r.en}</div><p class="card-desc">${h(r.desc)}</p><div class="card-actions"><button class="open" data-partial="${r.id}">比較・コード ↗</button><a href="${r.file}" download>完成SVG保存 ↓</a></div></div></article>`).join('');}};
  $('#guideNav').onclick=()=>{navActive($('#guideNav'));$('#library').hidden=true;$('#hero').hidden=true;$('#partials').hidden=true;$('#guide').hidden=false;$('.toolbar').hidden=true;$('#crumb').textContent='FIELD NOTES';};
  $('#search').oninput=()=>{page=0;render()};
  $('#animatedOnly').onclick=()=>{onlyMotion=!onlyMotion;$('#animatedOnly').setAttribute('aria-pressed',String(onlyMotion));page=0;render()};
  $('#motion').onclick=()=>{playing=!playing;if(playing)motionOverride=true;animateState()};
  $$('.segmented button').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;$$('.segmented button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#gallery').classList.toggle('compare',mode==='compare');});
  $('#pagination').onclick=e=>{const b=e.target.closest('[data-page]');if(b&&!b.disabled){page+=b.dataset.page==='next'?1:-1;render();$('#gallery').scrollIntoView({block:'start'});}};
  function toast(s){$('#toast').textContent=s;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2300)}
  async function copy(s){
    try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(s);toast('SVGコードをコピーしました');return}}catch{}
    const ta=document.createElement('textarea');ta.value=s;ta.style.cssText='position:fixed;left:0;top:0;opacity:0;';($('#detail').open?$('#detail'):document.body).append(ta);ta.select();const ok=document.execCommand('copy');ta.remove();toast(ok?'SVGコードをコピーしました':'コピーできませんでした。ソースを選択してコピーしてください');
  }
  const specialScripts=new Map();
  async function saveSVG(r,overlay=false){
    try{
      const s=overlay?r.overlaySvg:r.partial?await loadPartial(r):r.svg;
      const url=URL.createObjectURL(new Blob([s],{type:'image/svg+xml;charset=utf-8'}));
      const a=document.createElement('a');a.href=url;a.download=r.id+(overlay?'-overlay':'')+'.svg';
      ($('#detail').open?$('#detail'):document.body).append(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),1500);
    }catch{toast('保存に失敗しました。完成SVGを直接開いて保存してください')}
  }
  function loadPartial(r){
    if(!specialScripts.has(r.id))specialScripts.set(r.id,new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=r.sourceScript;script.onload=()=>resolve(window.SVG_PARTIAL_SOURCES[r.id]);script.onerror=reject;document.head.append(script)}));
    return specialScripts.get(r.id);
  }
  function paintDetail(){
    const r=current;if(!r)return;
    if(r.partial){$('#largePreview').innerHTML=`<img src="${showBefore?r.beforeFile:r.file}" alt="${h(showBefore?'加工前':r.ja)}">`}
    else $('#largePreview').innerHTML=mount(showBefore?r.before:r.svg,r.id,showBefore?'before-detail':'after-detail');
    $('#dialogBefore').setAttribute('aria-pressed',String(showBefore));$('#dialogBefore').textContent=showBefore?'加工後を表示':'加工前を表示';
  }
  async function openDetail(r,button){
    current=r;source=r.svg||'';showBefore=false;opener=button;
    $('#dialogId').textContent=r.id.toUpperCase();$('#dialogTitle').textContent=r.ja;$('#dialogEnglish').textContent=r.en;$('#dialogDesc').textContent=r.desc;
    $('#dialogTech').textContent=r.tech;$('#dialogNote').textContent=r.note||'SVGによる二次元の疑似表現。用途：MVタイトル、装飾、ロゴ、イラストの選択した面。単体SVGのdefs・形状・clipPathを一緒に再利用してください。';
    $('#dialogDownload').href=r.file||`svg/${r.id}.svg`;$('#dialogDownload').dataset.save=r.id;
    $('#dialogMotion').hidden=!r.motion;$('#detail').classList.toggle('paused',!playing);$('#dialogMotion').setAttribute('aria-pressed',String(playing));$('#dialogMotion').textContent=playing?'Ⅱ 停止':'▷ 再生';
    $('#sourceCode').textContent=r.partial?'ソースを読み込み中…':source;$('#codeSize').textContent=source?`${(new Blob([source]).size/1024).toFixed(1)} KB`:'';
    $('#dialogCopy').disabled=!!r.partial;
    $('#detail details').open=false;paintDetail();$('#detail').showModal();$('#detail').scrollTop=0;
    if(r.partial){try{const s=await loadPartial(r);if(current===r){source=s;$('#sourceCode').textContent=s;$('#codeSize').textContent=`${(new Blob([s]).size/1024).toFixed(0)} KB`;$('#dialogCopy').disabled=false}}catch{if(current===r){$('#sourceCode').textContent='ソースを読み込めませんでした。完成SVG保存から取得できます。';toast('ソースの読み込みに失敗しました')}}}
  }
  document.addEventListener('click',e=>{
    const save=e.target.closest('a[download]');
    if(save){
      const cardEl=save.closest('[data-id]');const saveId=save.dataset.save||cardEl?.dataset.id;
      const r=[...items,...partials].find(x=>x.id===saveId);
      if(r){e.preventDefault();saveSVG(r,save.dataset.overlay==='true');return;}
    }
    const open=e.target.closest('[data-open]'),cp=e.target.closest('[data-copy]'),pa=e.target.closest('[data-partial]');
    if(open)openDetail(items.find(r=>r.id===open.dataset.open),open);
    if(cp)copy(items.find(r=>r.id===cp.dataset.copy).svg);
    if(pa)openDetail(partials.find(r=>r.id===pa.dataset.partial),pa);
  });
  $('#dialogCopy').onclick=()=>source&&copy(source);
  $('#dialogBefore').onclick=()=>{showBefore=!showBefore;paintDetail()};
  $('#dialogMotion').onclick=()=>{const paused=$('#detail').classList.toggle('paused');if(!paused){motionOverride=true;$('#detail').querySelectorAll('svg').forEach(n=>n.setAttribute('data-motion-override','true'));}$('#dialogMotion').setAttribute('aria-pressed',String(!paused));$('#dialogMotion').textContent=paused?'▷ 再生':'Ⅱ 停止'};
  $('#closeDialog').onclick=()=>$('#detail').close();
  $('#detail').addEventListener('close',()=>{current=null;$('#largePreview').replaceChildren();$('#sourceCode').textContent='';opener?.focus();});
  document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)&&!$('#detail').open){e.preventDefault();library();$('#search').focus();}});
  // Numeric controls must never change from mouse-wheel input, even when focused.
  document.addEventListener('wheel',e=>{if(e.target.closest('input[type=number],input[type=range],input[type=date],input[type=datetime-local],input[type=time]'))e.preventDefault();},{passive:false});
  render();
  if(location.hash==='#cyber')showCyber();
  if(location.hash==='#production')showProduction();
})();


