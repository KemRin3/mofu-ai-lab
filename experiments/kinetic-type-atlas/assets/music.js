/* Seekable kinetic scores: one cycle is sixteen quarter notes. All audio is synthesized. */
(() => {
'use strict';
const TAU=Math.PI*2, clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), mod=(v,n)=>(v%n+n)%n;
const seg=typeof Intl.Segmenter==='function'?new Intl.Segmenter('ja',{granularity:'grapheme'}):null;
const chars=s=>seg?Array.from(seg.segment(s),o=>o.segment):Array.from(s);
const scorePatterns={
 pulse:[0,2,4,6], back:[2,6], off:[1,3,5,7], tres:[0,3,6], relay:[0,1,2,3,4,5,6,7],
 roll:[0,2,4,5,6,7], swing:[0,3,4,7], answer:[0,2,5,7], vowel:[0,4], drone:[0],
 sparse:[0,6], march:[0,2,4,6], ladder:[0,2,3,5,6], line:[0,2,4,7]
};
function score(key,n){
 n=mod(Math.floor(n),32);const local=n%8,bar=Math.floor(n/8);
 if(key==='stop' && n>=20 && n<24)return null;
 if(key==='drop' && n>=12 && n<16)return null;
 if(key==='phrase' && n>=30)return null;
 const pattern=scorePatterns[key]|| (key==='drop'?(n<12?scorePatterns.roll:scorePatterns.pulse):scorePatterns.line);
 if(!pattern.includes(local))return null;
 const step=pattern.indexOf(local),pitch=[146.83,196,220,261.63,293.66,329.63,392,440];
 let freq=pitch[(step+(key==='ladder'?bar*2:bar))%8],level=(local===0?.83:.5),len=.19;
 if(key==='back'||key==='off')freq=key==='off'?410:135;
 if(key==='pulse'||key==='march'){freq=local===0?82:local===4?131:196}
 if(key==='drop' && n===16){freq=55;level=.98;len=.69}
 if(key==='vowel'||key==='drone'){len=key==='vowel'?.8:1.6;level=.55+bar*.10}
 if(key==='sparse')len=.48;
 if(key==='relay')freq=pitch[local];
 if(key==='crescendo'){level=.20+.75*n/32;freq=pitch[bar+1]}
 return {freq,level,len};
}
function beatState(pattern,b){const h=Math.floor(b*2);let i=h;while(i>h-32&&!score(pattern,i))i--;return {age:b-i/2,ev:score(pattern,i),idx:mod(i,32)}}
function panel(g,p){
 const s=p.text||'ことば',line=s.replace(/\s+/gu,' '),letters=chars(line.replace(/\s/gu,'')).slice(0,32);if(!letters.length)letters.push('　');
 const units=s.trim().split(/\s+/u).filter(Boolean);
 const words=units.length>1?units:letters;
 const b=mod(p.beat??p.t*16,16),amp=.3+.9*(p.amount??.6),ink=p.color||'#ffd06a',w='#e5ebf7',muted='#8d9db5';
 function label(s,x,y,size=50,o={}){g.save();g.translate(x,y);g.rotate(o.angle||0);g.scale(o.sx??1,o.sy??1);g.globalAlpha*=clamp(o.a??1);g.textAlign=o.align||'center';g.textBaseline='middle';g.font=(o.weight||800)+' '+size+'px '+(p.font||'sans-serif');g.fillStyle=o.color||ink;
 if(o.stroke){g.strokeStyle=o.color||ink;g.lineWidth=o.stroke;g.strokeText(s,0,0,o.max||590)}else g.fillText(s,0,0,o.max||590);g.restore()}
 function rule(x,y,X,Y,col=muted,width=2){g.beginPath();g.strokeStyle=col;g.lineWidth=width;g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
 function box(x,y,W,H,col=ink){g.fillStyle=col;g.fillRect(x,y,W,H)}
 function clipped(x,y,W,H,fn){g.save();g.beginPath();g.rect(x,y,W,H);g.clip();fn();g.restore()}
 function row(fn){const list=letters.slice(0,12),dx=Math.min(88,535/list.length);list.forEach((c,i)=>fn(c,320+(i-(list.length-1)/2)*dx,i,dx,list.length))}
 return {b,amp,ink,w,muted,line,letters,words,label,rule,box,clipped,row,g};
}
const defs=[],halftones=new Map();
function add(cat,key,name,sample,note,use,en,motion,draw){defs.push({cat,key,name,sample,note,use,en,motion,draw})}
const beat='リズム同期',sound='音響連動',lyric='歌詞演出',layout='字間・配列',density='情報密度',print='編集タイポグラフィ';
add(beat,'pulse','拍頭の文字衝突','衝 突','左右の語が拍頭で接触し、次の拍へ向けて離れる。','キックの強いフック','two type blocks meeting at their inner edges','Strike the two word blocks together on each downbeat, then pull them apart.',
 ({words,b,label,rule,ink,amp})=>{const gap=8+Math.sin(Math.PI*(b%1))*105*amp;label(words[0],320-gap,180,74,{align:'right',max:210});label(words.at(-1),320+gap,180,74,{align:'left',max:210});if(b%1<.22)for(let i=-2;i<=2;i++)rule(320+i*3,140,320+i*12,118,ink,3)});
add(beat,'back','バックビートの割版','裏 拍','偶数拍だけ上下の版が横にずれ、拍間で一枚の字面へ戻る。','スネアのアクセント','one word split across a hard horizontal seam','Offset the upper and lower halves on backbeats and settle between hits.',
 ({line,label,b,clipped,amp})=>{let d=65*amp*Math.exp(-6*mod(b-1,2));clipped(0,0,640,180,()=>label(line,320-d,180,98));clipped(0,180,640,180,()=>label(line,320+d,180,98))});
add(beat,'off','裏拍の空席','ウ ラ オ モ テ','等間隔の枠を残し、裏拍だけ一文字が列から浮く。','跳ねるベースライン','one elevated letter above an evenly spaced row','Lift the next glyph on every offbeat while its empty slot stays visible.',
 ({row,label,b,rule,muted,amp})=>row((c,x,i,dx,n)=>{const age=mod(b-.5-i,n),lift=age<.65?Math.sin(Math.PI*age/.65)*66*amp:0;rule(x-dx*.29,224,x+dx*.29,224,muted);label(c,x,185-lift,dx*.87)}));
add(beat,'tres','三・三・二の文字束','は ず む','八分音符を3・3・2に束ね、該当する列だけ太く膨らませる。','トレシージョのフレーズ','three columns of type with unequal subdivision lengths','Accentuate three grouped type stacks at subdivisions zero, three and six.',
 ({words,label,b,rule,amp})=>{const pos=mod(b*2,8);[0,3,6].forEach((start,i)=>{const k=Math.exp(-1.4*mod(pos-start,8));const x=[142,327,497][i];for(let n=0;n<[3,3,2][i];n++)label(words[i%words.length],x,105+n*56,42,{sx:1+.38*k*amp,a:.35+.65*k});rule(x-44,279,x+44,279)})});
add(beat,'relay','八分音符リレー','こ と ば の り ず む','各音符の立ち上がりを次の文字へ手渡し、波頭だけに下線を添える。','刻みの多い歌い出し','a single accented glyph traveling through a line','Hand the accent to the next glyph on every eighth note.',
 ({row,label,b,ink,muted,rule,amp})=>row((c,x,i,dx,n)=>{const age=mod(b*2-i,n),v=Math.exp(-2*age);label(c,x,181-41*v*amp,dx*.9,{color:v>.2?ink:muted});if(v>.15)rule(x-dx*.24,219,x+dx*.24,219,ink,4)}));
add(beat,'roll','フィルの細分化','転 転','小節後半で打点を細分化し、反復する文字の列を二段へ折り返す。','ドラムフィル','staggered typeset echoes folded into two rows','Build a folded echo trail by adding syllables at every drum-fill onset.',
 ({words,label,b,ink,w})=>{const pos=mod(b*2,8);[0,2,4,5,6,7].forEach((s,i)=>{if(s<=pos)label(words[i%words.length],146+(i%3)*172,110+Math.floor(i/3)*114,75,{color:i===5?ink:w,a:.6+.4*Math.exp(s-pos)})})});
add(beat,'swing','ロング・ショート階段','跳 ね る','長短の発音間隔で字を踏み板に置き、短い音で次の高さへ跳ねる。','跳ねたリフ','letters stepping over a staircase of unequal treads','Step a syllable across long and short treads at alternating intervals.',
 ({letters,b,label,rule,amp})=>{const pos=mod(b*2,8),edges=[0,3,4,7,8];for(let j=0;j<4;j++){const x=75+edges[j]*62,y=245-j*34;rule(x,y,75+edges[j+1]*62,y);const age=pos-edges[j];label(letters[j%letters.length],x+22,y-25-(age>=0&&age<1?26*Math.sin(age*Math.PI)*amp:0),43,{a:pos>=edges[j]?1:.25})}});
add(beat,'answer','コール＆レスポンス対面','呼ぶ 返す','小節前半は左段が問い、後半は右段が応じる。応答の間も先行語の輪郭が残る。','掛け合いの歌詞','two facing phrases separated by a central gutter','Trade syllabic emphasis between facing phrases across each bar.',
 ({words,label,b,ink,muted,rule})=>{const call=mod(b,4)<2;rule(320,78,320,282);label(words[0],172,145,68,{color:call?ink:muted,stroke:call?0:2,max:230});label(words.at(-1),473,214,68,{color:call?muted:ink,stroke:call?2:0,max:230})});

add(sound,'vowel','母音のロングトーン','ああ','音を保持する間は字の中央を横に広げ、次の発音で幅を戻す。','長い母音の見せ場','elongated letterforms over a sustained note','Expand the vowel across the held tone and reset with the next attack.',
 ({line,label,b,amp})=>{const age=mod(b,2);label(line,320,180,98,{sx:.63+.65*Math.sin(age/2*Math.PI)*amp});});
add(sound,'ladder','音高の段組','音 が 昇 る','比較音の音高を縦位置に変換し、直前の音との間に譜線状の足跡を残す。','上昇・下降する旋律','letter notes tracing a melody on a graphic score','Place each syllable at its note height as a melody unfolds.',
 ({letters,label,b,rule,muted,ink})=>{const n=Math.floor(b*2);for(let i=0;i<5;i++)rule(45,92+i*40,595,92+i*40,muted,1);for(let i=n-7;i<=n;i++){const ev=score('ladder',i);if(!ev)continue;label(letters[mod(i,letters.length)],80+(i-n+7)*66,256-Math.log2(ev.freq/146.83)*90,47,{color:i===n?ink:'#c4cfdf'})}});
add(sound,'crescendo','クレッシェンド占有率','声','同じ文字の面積と反復列がフレーズに従って増え、最後に画面を占める。','サビへ向かうビルド','an expanding fan of repeated syllables','Accumulate text coverage and scale with a four-bar crescendo.',
 ({line,b,label,amp})=>{const q=b/16,n=1+Math.floor(q*12);for(let i=n-1;i>=0;i--)label(line,320+i*13*Math.cos(i),180+i*12*Math.sin(i),64+q*125*amp,{a:i? .12+.2*q:.94,stroke:i?2:0})});
add(sound,'stop','ブレイクの局所静止','脈 動','音の切れ目で回る文字環を固定し、音が戻ると同じ位置から回転を継ぐ。','無音ブレイク','a ring of letters caught mid rotation','Freeze the rotating type precisely through a two-beat rest and resume from the held angle.',
 ({letters,label,b,amp})=>{const clock=Math.min(b,10)+Math.max(0,b-12);for(let i=0;i<12;i++){const a=i*TAU/12+clock*.52*amp;label(letters[i%letters.length],320+167*Math.cos(a),180+102*Math.sin(a),40,{angle:a+Math.PI/2})}});
add(sound,'drop','ドロップの棚落ち','響 き 落 ち る','直前の休符中は一列で吊り、低音の着地で各文字を時間差で床へ落とす。','ドロップ最初の低音','suspended type breaking away from a shared rail','Hold the word in silence and release its letters onto the floor at the bass drop.',
 ({row,b,label,rule,amp})=>{rule(50,280,590,280);row((c,x,i,dx)=>{const q=clamp((b-8-i*.09)/1.45);label(c,x,105+145*q*q-24*Math.abs(Math.sin(q*Math.PI*2))*(1-q)*amp,dx*.8,{angle:q*.1*Math.sin(i)})})});
add(sound,'sparse','残響の同心輪郭','余 韻','直接音は中央の塗り文字、反射音は時間差で大きくなる輪郭に分ける。','響きの長い空間','nested outline echoes around a solid word','Release concentric contour copies after the direct sound and let each echo decay.',
 ({line,b,label,amp})=>{const {age}=beatState('sparse',b);for(let i=3;i>=0;i--){const t=age-i*.18;if(t<0)continue;label(line,320,180,78,{sx:1+t*.24*amp,sy:1+t*.38*amp,a:Math.exp(-t*1.6)*(i?.58:1),stroke:i?1.7:0})}});
add(sound,'relay','帯域別の活字柱','低 中 高','比較用の低・中・高音を三つの帯域に分け、それぞれの列の伸びに割り当てる。','周波数ごとの応答比較','three typographic columns tuned to different pitch bands','Stretch only the column matching the pitch band of each synthesized note.',
 ({words,label,b,amp})=>{const n=Math.floor(b*2);for(let band=0;band<3;band++){let k=n;while(k>n-16){const ev=score('relay',k);if(ev&&(ev.freq<215?0:ev.freq<335?1:2)===band)break;k--}const sy=1+1.2*amp*Math.exp(-2*(b-k/2));label(words[band%words.length],145+175*band,234-23*sy,52,{sy,max:153})}});
add(lyric,'phrase','発音マーカーの塗り替え','遠くの 灯りを 追いかける','予告の薄い歌詞層に、フレーズの進行を左から連続的に焼き込む。','追唱できるリリックビデオ','a progress matte sweeping across subdued lyrics','Advance a clean continuous highlight across the lyric line.',
 ({line,b,label,clipped,muted})=>{label(line,320,176,71,{color:muted});clipped(17,0,606*b/16,360,()=>label(line,320,176,71))});
add(lyric,'line','ルビの受け渡し','波 なみ','語と読みを別段に組み、読みに合わせた短い点がルビから本字へ移る。','難読漢字の提示','furigana aligned over large Japanese type','Bounce a reading cue from the phonetic guide down to its base glyph.',
 ({words,b,label,box,ink})=>{const r=words.slice(1).join('')||words[0],q=mod(b,4)/4;label(words[0],320,202,112);label(r,320,108,28,{color:'#b7c2d4'});box(275+q*91,126+Math.sin(q*Math.PI)*31,7,7,ink)});
add(lyric,'line','縦組みの追い柱','遠い 空へ 声が 届く','右から左へ柱を読む順に送り、次の句へ進むと前の柱を細く残す。','和風OP・詩の朗読',
 'vertical Japanese verse in receding columns','Read down one vertical column before passing the emphasis to its left neighbor.',
 ({words,b,label,ink,muted})=>{const n=Math.min(6,words.length),active=Math.min(n-1,Math.floor(b/16*n));for(let i=0;i<n;i++){const cs=chars(words[i]).slice(0,8);cs.forEach((c,j)=>label(c,530-(i+.5)*420/n,180+(j-(cs.length-1)/2)*Math.min(52,244/cs.length),Math.min(47,210/cs.length),{color:i===active?ink:muted,sx:i<active?.6:1}))}});
add(lyric,'sparse','問いの余白・返答の割付','どこへ ここへ','問いの後に余白を長く取り、返答は独立した反対側の行に落ち着かせる。','間を含む会話','a sparse question and a separate answer across an empty gutter','Let the question hang before the answer appears on the opposite baseline.',
 ({words,label,b,rule,ink})=>{label(words[0],171,97,65,{max:245});rule(56,138,242,138,ink,2);if(b>=7.5)label(words.at(-1),460,250,65,{a:clamp((b-7.5)*2),max:245})});
add(lyric,'answer','英和二段のフック','ECHO こだまする','英字の見出しを上段に固定し、遅れて入る日本語の意味句を下段に受ける。','洋題と日本語サビの同居','a large Latin title above an independently timed Japanese response','Land the title first, then lift the Japanese answer into the second tier.',
 ({words,b,label,clipped,w})=>{const v=mod(b,8);label(words[0],320,131,95,{a:.65+.35*Math.exp(-v)});clipped(10,170,620,115,()=>label(words.slice(1).join(' ')||words[0],320,220+105*(1-clamp((v-.5)*2)),60,{color:w}))});
add(lyric,'line','視線を避ける左右段組','聞こえる まだ遠い 光の 向こう','中央に人物の焦点を残せるよう、短句を左右の柱に交互に送る。','人物の顔を中心に置くMV','two staggered lyric columns protecting an empty central portrait zone','Pass short phrases between opposing side columns, keeping the middle clear.',
 ({words,label,b,ink,muted})=>{const n=4;for(let i=0;i<n;i++){const a=Math.floor(b/4)===i;label(words[i%words.length],i%2?469:163,104+Math.floor(i/2)*95+(i%2)*37,a?51:40,{max:177,color:a?ink:muted})}});
add(lyric,'line','語尾だけが尾を引く','遠く 消える','前半を読みやすく固定し、末尾の一字だけに減衰する軌跡を与える。','消失や余韻を表す語','a stable lyric with a trailing final character','Keep the line readable while its last glyph leaves a decaying trail.',
 ({row,b,label,amp})=>row((c,x,i,dx,n)=>{if(i===n-1)for(let k=5;k>0;k--)label(c,x+k*8,180+k*5+Math.sin(b*.65-k)*8*amp,dx*.78,{a:(6-k)*.07});label(c,x,180,dx*.78)}));

add(layout,'march','方眼から一行へ','音の方位','四角く組んだ文字を、読む順序を保ったまま同じベースラインへ整列させる。','タイトルロックアップ','a square glyph grid unfolding into one baseline','Unfold a glyph matrix into a single readable baseline.',
 ({row,b,label})=>row((c,x,i,dx,n)=>{const q=.5-.5*Math.cos(b*Math.PI/8),cols=Math.ceil(Math.sqrt(n));label(c,(1-q)*(320+(i%cols-(cols-1)/2)*65)+q*x,(1-q)*(135+Math.floor(i/cols)*66)+q*180,Math.min(58,dx*.9))}));
add(layout,'off','編み込み交差','光と影のあいだ','奇数と偶数の字を上下二本の流れに割り、一定間隔で互いの高さを交換する。','二者が交差する対句','two rows of glyphs braided across a shared line','Weave alternating glyphs through two crossing typographic strands.',
 ({row,label,b,amp})=>row((c,x,i,dx)=>{const a=b*.8+i*.62;label(c,x,180+Math.sin(a)*54*amp*(i%2?-1:1),dx*.81,{angle:Math.cos(a)*.13})}));
add(layout,'swing','句読点の蝶番','ゆらり、ゆれる','読点を支点に左右の句を別々の梁として傾け、句切りを身体的に感じさせる。','呼吸のある短文','two lines hinged at a punctuation mark','Swing both phrase segments around a stationary comma hinge.',
 ({line,label,b,ink,g,amp})=>{let [a,z]=line.split(/[、，,\s]/u);if(!z){const c=chars(a);a=c.slice(0,Math.ceil(c.length/2)).join('');z=c.slice(Math.ceil(c.length/2)).join('')||'、'}g.save();g.translate(320,180);const rot=Math.sin(b*Math.PI/2)*.28*amp;g.rotate(rot);label(a,-14,0,58,{align:'right',max:250});g.rotate(-rot*1.9);label(z,14,0,58,{align:'left',max:250});g.restore();label('、',320,180,37,{color:ink})});
add(layout,'ladder','螺旋から校正行へ','うずをほどいて','螺旋上に並んだ字が順番にほどけ、行の左端から綴り直される。','混乱から理解への切替','a spiral of characters opening into a typeset line','Unwind a spiral progressively into a left-to-right line.',
 ({row,b,label,amp})=>row((c,x,i,dx,n)=>{const q=clamp(b/12*1.9-i/n),a=i*.98+b*.22,r=30+i*8;label(c,(320+r*Math.cos(a))*(1-q)+x*q,(180+r*Math.sin(a))*(1-q)+180*q,dx*.75,{angle:(1-q)*a*amp})}));
add(layout,'line','柱の折り返し組版','ねむる街がひらく','同じ読み順を保ちながら、改段点を移動させて一行を二段に折る。','長い語列の画面内再配置','a moving line break in a continuous glyph sequence','Slide a line break through the sentence and reflow the next glyphs into a second tier.',
 ({letters,label,b})=>{const s=letters.slice(0,12),point=1+Math.floor((s.length-1)*(.5-.5*Math.cos(b*Math.PI/8))),dx=Math.min(68,525/s.length);s.forEach((c,i)=>label(c,64+(i<point?i:i-point)*dx,i<point?133:227,dx*.91,{align:'left'}))});
add(layout,'pulse','文字盤の時刻合わせ','零 一 二 三 四 五 六 七','文字を文字盤に配置し、一拍ごとに該当する字を中心行へ転記する。','数字や列挙のモチーフ','a clock-face index feeding a central word','Tick around a dial of type and copy the selected entry to its hub.',
 ({letters,label,b,ink,muted,rule})=>{const a=Math.floor(b)%8;for(let i=0;i<8;i++){const t=i*TAU/8-Math.PI/2;label(letters[i%letters.length],320+132*Math.cos(t),180+117*Math.sin(t),32,{color:i===a?ink:muted});if(i===a)rule(320+52*Math.cos(t),180+50*Math.sin(t),320+100*Math.cos(t),180+86*Math.sin(t),ink)}label(letters[a%letters.length],320,180,70)});
add(density,'crescendo','反復列の増殖','もっと 遠く','主題語から一行ずつ組版を増やして紙面を埋め、旋律の強まりを占有面積に写す。','反復するサビの増幅','a chorus expanding from one typeset row into a full field','Grow a chorus from a single row into an edge-to-edge typographic field.',
 ({line,label,b})=>{const n=1+Math.floor(b/2);for(let i=0;i<n;i++){const y=180+(i-(n-1)/2)*33;label((line+'　').repeat(5),320+(i%2?38:-38),y,38,{max:690,a:i===Math.floor(n/2)?1:.45})}});
add(density,'drop','群れから一語を抜く','群れ の 中 に 声','背景一面の小さい語をドロップで引き、同じ位置から一語だけを大きく残す。','サビのキーワード提示','a single word isolated from a crowded typographic field','Clear the surrounding word field on the drop and isolate its central keyword.',
 ({words,label,b,ink,w})=>{const q=clamp((b-7.5)*1.5);for(let y=0;y<6;y++)for(let x=0;x<9;x++)if(x!==4||y!==3)label(words[(x+3*y)%words.length],46+x*68,55+y*49,23,{max:62,a:.58*(1-q),color:w});label(words.at(-1),320,202-22*q,24+74*q,{color:ink})});
add(density,'phrase','ささやきの余白','そっと 息を','小さい文字が広い余白を渡り、次の句でわずかに距離を縮める。','ブリッジや静かな独白','tiny isolated lyrics in a vast negative space','Place successive whispered phrases across a wide area of deliberate silence.',
 ({words,label,b,rule,muted})=>{const i=Math.floor(b/4),q=mod(b,4)/4;let x=[121,484,246,367][i],y=[105,230,202,158][i];label(words[i%words.length],x,y,23+q*5);rule(x-14,y+22,x+14,y+22,muted,1)});
add(density,'roll','小活字の網点肖像','音','大字の輪郭を描画マスクにして、小さな同じ活字を詰め、密度で大字を成立させる。','楽曲ロゴの登場','a giant glyph built from a raster of tiny repeated characters','Pack microtype into a large letter silhouette, changing cell spacing over the phrase.',
 ({letters,g,b,ink})=>{const spacing=10+Math.floor(2*Math.cos(b*Math.PI/4)),key=JSON.stringify([letters,ink,spacing]);let c=halftones.get(key);if(!c){c=document.createElement('canvas');c.width=320;c.height=180;const a=c.getContext('2d');a.fillStyle=ink;a.font='bold '+spacing+'px sans-serif';for(let y=0;y<190;y+=spacing)for(let x=0;x<330;x+=spacing)a.fillText(letters[(Math.floor(x/spacing)+Math.floor(y/spacing))%letters.length],x,y);a.globalCompositeOperation='destination-in';a.textAlign='center';a.textBaseline='middle';a.font='900 166px sans-serif';a.fillText(letters[0],160,94);if(halftones.size>=24)halftones.delete(halftones.keys().next().value);halftones.set(key,c)}g.drawImage(c,0,0,640,360)});
add(density,'phrase','改ページの残像目次','灯る 消える 戻る 続く','ページを送るごとに前の見出しを小さく畳み、左端に経過した句の目次を作る。','複数節をつなぐ導入','a growing marginal index beside one dominant headline','Fold previous headlines into a margin index as new phrases take the page.',
 ({words,b,label,rule,muted})=>{const j=Math.floor(b/4),q=clamp(mod(b,4)*2);rule(187,50,187,310,muted,1);for(let i=0;i<j;i++)label(words[i%words.length],98,85+i*45,24,{max:121,color:muted});label(words[j%words.length],400,180+40*(1-q),70,{a:.4+.6*q,max:360})});
add(print,'line','対角帯と伴走句','境界線の 向こうへ','斜めの帯に主句を載せ、帯から離れた位置へ短い伴走句を打つ。','人物を挟む短い二句','a primary line on a diagonal band with a separate companion caption','Sweep in the diagonal strip, then set its companion phrase in the open corner.',
 ({words,b,label,box,g,ink,w})=>{const q=clamp(mod(b,8)*1.6);g.save();g.translate(290,169);g.rotate(-.26);box(-360,-39,740*q,78,ink);if(q>.45)label(words[0],0,0,57,{color:'#172031',max:430});g.restore();label(words.slice(1).join(' ')||words[0],456,253,42,{a:clamp((q-.6)*3),color:w,max:255})});
add(print,'relay','活字標本の拡大窓','さざなみ','一行の書体標本を保ったまま、一文字分の拡大窓を順送りして字面の細部を見せる。','質感を読ませる歌詞','a magnifying specimen window scanning a tightly set line','Advance a magnifying cell through the specimen, keeping the original baseline visible.',
 ({letters,b,row,label,box,ink,muted})=>{const i=Math.floor(b*2)%letters.length;row((c,x,j,dx)=>label(c,x,255,dx*.7,{color:j===i?ink:muted}));box(252,41,136,138,'#384457');label(letters[i],320,113,107);});
add(print,'sparse','遠景の注釈ブロック','遠景 微かな足音','主役の手前に大きい字幕を置かず、小さい文字を狭い欄に詰め、引出線で関係を示す。','広い画角の人物紹介','a compact annotated text block attached to a distant point','Extend a fine leader from a moving point and typeset the annotation at its endpoint.',
 ({words,b,label,rule,ink})=>{const x=245+38*Math.cos(b*.38),y=193+25*Math.sin(b*.52);rule(x,y,326,117,ink,1.3);rule(326,117,467,117,ink,1.3);words.slice(0,5).forEach((w,i)=>label(w,331,135+i*20,17,{align:'left',max:157}))});
add(print,'pulse','版ずれの見出し合焦','残 響','輪郭の二版が拍間に開き、拍頭でぴったり重なって塗り文字が読める。','パンチのある題字','two offset outlines registering on a solid headline','Converge outline plates into registration at each pulse and separate them during release.',
 ({line,b,label,amp,ink})=>{const v=amp*Math.sin(b%1*Math.PI)*27;label(line,320-v,178-v*.35,89,{stroke:2.6,color:'#66c9dd'});label(line,320+v,178+v*.35,89,{stroke:2.6,color:'#fc798e'});label(line,320,178,89,{color:ink,a:.75-.45*Math.sin(b%1*Math.PI)})});
add(print,'phrase','見開きの句またぎ','昨日の 明日へ','二つの欄の間に綴じ目を保ち、フレーズが欄をまたぐ時だけ紙面を送る。','絵本・雑誌風のリリック映像','a two-page lyric spread joined at a visible gutter','Turn the active phrase across a central gutter and advance to the next pair of lines.',
 ({words,b,label,rule,ink,muted})=>{const phase=mod(b,8),turn=clamp((phase-3.5)*2);rule(320,49,320,309,muted,1);for(let i=0;i<2;i++){const x=i?464:167;rule(x-107,92,x+107,92,muted,1);label(words[(Math.floor(b/8)*2+i)%words.length],x,180,54,{max:210,color:i===Math.round(turn)?ink:muted});label(String(Math.floor(b/8)*2+i+1),x,269,16,{color:muted})}if(turn>0&&turn<1)rule(320,49,320+(1-turn)*82,291,ink,2)});
for(const def of defs){
 register({name:def.name,cat:def.cat,note:def.note,use:def.use,text:def.sample,positive:def.en,movie:def.motion,music:true,
 score:n=>score(def.key,n),draw(g,p){g.save();try{def.draw(panel(g,p))}finally{g.restore()}}});
}
})();
