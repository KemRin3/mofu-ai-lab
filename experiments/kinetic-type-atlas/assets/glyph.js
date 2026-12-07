(()=>{
'use strict';
const W=640,H=360,TAU=Math.PI*2,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,x)=>a+(b-a)*x;
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)},noise=n=>{const x=Math.sin(n*78.233+19.21)*43758.54;return x-Math.floor(x)};
const cache=new Map();
function canvas(){const c=document.createElement('canvas');c.width=W;c.height=H;return c}
function glyph(p,txt=p.text){
 const key=JSON.stringify([txt,p.font,p.color]);if(cache.has(key))return cache.get(key);
 const c=canvas(),g=c.getContext('2d',{willReadFrequently:true}),lines=String(txt||'光').split(/\r?\n/).slice(0,5);
 let size=Math.min(150,240/lines.length);g.font='900 '+size+'px '+p.font;
 size*=Math.min(1,530/Math.max(1,...lines.map(line=>g.measureText(line).width)));
 g.font='900 '+size+'px '+p.font;g.textAlign='center';g.textBaseline='middle';g.fillStyle=p.color;
 lines.forEach((line,i)=>g.fillText(line,320,180+(i-(lines.length-1)/2)*size*1.08));
 const a=g.getImageData(0,0,W,H).data,points=[];
 for(let y=3;y<H;y+=5)for(let x=3;x<W;x+=5)if(a[(y*W+x)*4+3]>110)points.push([x,y]);
 const result={c,points};if(cache.size>=20)cache.delete(cache.keys().next().value);cache.set(key,result);return result
}
function ink(g,p){g.fillStyle=p.color;g.strokeStyle=p.color}
function line(g,x,y,X,Y){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
function dot(g,x,y,r){g.beginPath();g.arc(x,y,Math.max(.2,r),0,TAU);g.fill()}
function plate(g,p,x=0,y=0){g.drawImage(glyph(p).c,x,y)}
const wave=p=>Math.sin(TAU*p.t),hump=p=>(1-Math.cos(TAU*p.t))/2;
function rows(g,p,fn){const c=glyph(p).c;for(let y=0;y<H;y+=3){const [x,Y,w,h]=fn(y);g.drawImage(c,0,y,W,3,x,Y,w,h)}}
function cols(g,p,fn){const c=glyph(p).c;for(let x=0;x<W;x+=3){const [X,y,w,h]=fn(x);g.drawImage(c,x,0,3,H,X,y,w,h)}}
const groups=[];
function group(cat,use,defs){for(const [name,note,english,fn,txt,fixed] of defs)groups.push({cat,name,note,use,text:txt||'余韻',fixed:!!fixed,positive:english,movie:'Animate the title so that '+english.charAt(0).toLowerCase()+english.slice(1)+'. Preserve the lettering through the readable hold.',draw(g,p){g.save();ink(g,p);fn(g,p);g.restore()}})}
group('文字変形','サビの長音、タイトルの変形アクセント',[
 ['布波の伝播','字の左端から右端へ波が走る。縦の断片ごとに上下位置を変える。','a traveling fabric wave bends the baseline from left to right',(g,p)=>cols(g,p,x=>[x,Math.sin(x*.016-p.t*TAU)*38*p.amount,3,H])],
 ['砂時計くびれ','中央の水平帯だけが内へ引かれ、上下の字幅を保つ。','the middle of the letters pinches inward into an hourglass',(g,p)=>rows(g,p,y=>{let w=W*(1-.84*hump(p)*Math.exp(-((y-180)**2)/720)*p.amount);return [(W-w)/2,y,w,3]} )],
 ['旗の巻き込み','右端の行き先を投影して折り返す。奥に回った文字面が圧縮される。','the free edge curls around a cylinder and folds back across the face',(g,p)=>cols(g,p,x=>{let d=Math.max(0,x-280),k=.012*hump(p)*p.amount+.0001;return [x-d+Math.sin(d*k)/k,Math.sin(d*k)*9,3*Math.cos(d*k),H]} )],
 ['粘着リフト','上端を持ち上げ、下端を固定したまま中央だけが伸びる。','the top edge peels upward while the lower edge remains stuck',(g,p)=>rows(g,p,y=>[0,y-58*hump(p)*clamp((226-y)/95)*p.amount,W,3.8])],
 ['字腹の膨張','中央の縦断面へ空気が入り、両端を残して上と下へ張り出す。','pressure inflates the central faces while the outer tips remain anchored',(g,p)=>cols(g,p,x=>{let d=70*hump(p)*Math.exp(-((x-320)**2)/7900)*p.amount;return [x,-d*.5,3,H+d]} )],
 ['熱による垂れ','字面の下部に複数の粘性の滴ができ、文字ごとに違う位置まで流れる。','separate viscous tendrils stretch down from the softened lower edges',(g,p)=>cols(g,p,x=>{let d=95*hump(p)*p.amount*Math.pow(.5+.5*Math.sin(x*.081+Math.sin(x*.033)),5);return [x,-d*.35,3,H+d]} )]
]);
function particles(g,p,fn){const ps=glyph(p).points;for(let i=0;i<ps.length;i++){const [x,y]=ps[i],[X,Y,r=2.9]=fn(x,y,i,ps.length);g.fillRect(X-r,Y-r,r*2,r*2)}}
function morph(g,p,fn){let h=smooth(hump(p)),pts=glyph(p).points;particles(g,p,(x,y,i,n)=>{let [X,Y]=fn(i,n,x,y);return [mix(x,X,h),mix(y,Y,h),2.35]});}
group('字形変換','間奏のモチーフ変化、見出しから象形への変化',[
 ['字粒から人物像','文字面を点に分け、頭・胴・左右の手足の順に同じ粒を割り当てる。','letter particles converge into a standing human silhouette',(g,p)=>morph(g,p,(i,n)=>{let k=i%7,u=noise(i),v=noise(i+8);if(k===0)return [320+Math.cos(i)*Math.sqrt(u)*20,95+Math.sin(i)*Math.sqrt(u)*20];let a=[[308,118,332,195],[331,120,363,169],[307,120,278,165],[315,188,295,257],[327,188,347,257],[311,135,328,178]][k-1];return [mix(a[0],a[2],u)+(v-.5)*12,mix(a[1],a[3],u)]} )],
 ['字粒から波形','文字に含まれる点が一本の周期波形に凝集する。','lettering contracts into one continuous oscillating waveform',(g,p)=>morph(g,p,(i,n)=>[65+510*i/n,180+64*Math.sin(i/n*TAU*3+p.t*TAU)] )],
 ['液滴の別字化','字の点群を一度中心の液滴へ集め、次に「波」の字面へ流し込む。','the glyphs liquefy into a droplet and reform as a different character',(g,p)=>{const to=glyph(p,'波').points,h=hump(p);particles(g,p,(x,y,i,n)=>{let b=to[Math.min(to.length-1,Math.floor(i/n*to.length))]||[320,180],cx=320+noise(i)*30,cy=160+noise(i+5)*44;return h<.5?[mix(x,cx,h*2),mix(y,cy,h*2)]:[mix(cx,b[0],h*2-1),mix(cy,b[1],h*2-1)]})}],
 ['輪郭の星座化','字粒の密度を落とし、残った点と線で星座を結ぶ。','selected typographic points connect as a constellation while the dense face fades',(g,p)=>{const h=hump(p),ps=glyph(p).points;g.globalAlpha=1-h;plate(g,p);g.globalAlpha=h;g.lineWidth=1;let prev;for(let i=0;i<Math.min(36,ps.length);i++){let b=ps[Math.floor(noise(i)*ps.length)],x=320+(b[0]-320)*(1+h*.4),y=180+(b[1]-180)*(1+h);dot(g,x,y,2+noise(i)*2);if(prev)line(g,...prev,x,y);prev=[x,y]}} ],
 ['文字から指紋','横書きの字粒が渦状に並び、細長い指紋の稜線になる。','the letter faces wind into the ridges of an oval fingerprint',(g,p)=>morph(g,p,(i,n)=>{let u=i/n,a=u*TAU*13;return [320+Math.cos(a)*120*u,180+Math.sin(a)*89*u]} )],
 ['文章の大字集約','複数行の文章を、大きな一文字の濃淡へ割り当てる。','a paragraph shrinks into microtype forming a single giant character',(g,p)=>{let a=glyph(p,'夢').points,h=hump(p);g.globalAlpha=1-h;plate(g,p);g.globalAlpha=h;g.font='bold 9px '+p.font;const chars=Array.from(p.text.replace(/\s/g,'')||'夢');for(let i=0;i<a.length;i+=3)g.fillText(chars[i%chars.length],a[i][0],a[i][1])},'声の向こうに\n明日の気配がある']
]);

// Ordered centreline geometry for the specific demonstration characters.
const wood=[[[.13,.33],[.86,.33]],[[.5,.08],[.5,.91]],[[.48,.35],[.40,.51],[.28,.67],[.1,.82]],[[.53,.35],[.64,.53],[.76,.66],[.91,.78]]];
const day=[[[.2,.1],[.2,.9]],[[.2,.1],[.8,.1],[.8,.9]],[[.2,.49],[.79,.49]],[[.2,.88],[.8,.88]]];
function strokes(g,p,paths,fn){paths.forEach((path,i)=>{g.save();g.translate(320,180);let limit=fn(i,path);if(limit>0){g.lineWidth=9;g.lineCap='round';g.lineJoin='round';g.beginPath();let a=path[0];g.moveTo((a[0]-.5)*155,(a[1]-.5)*155);for(let j=1;j<path.length;j++){let u=clamp(limit*(path.length-1)-j+1);if(u<=0)break;let b=path[j];g.lineTo((mix(a[0],b[0],u)-.5)*155,(mix(a[1],b[1],u)-.5)*155);a=b}g.stroke()}g.restore()})}
function component(g,p,s,x,y,sx=1){g.save();g.translate(x,y);g.scale(sx,1);g.textBaseline='middle';g.textAlign='center';g.font='900 137px '+p.font;g.fillText(s,0,0);g.restore()}
group('字画・部首','手描きの歌詞、漢字の意味を伝えるカット',[
 ['木の筆順','「木」専用。横・縦・左払い・右払いの4画を順に運筆する。','four separate brush strokes write the tree character in stroke order',(g,p)=>strokes(g,p,wood,i=>clamp(p.t*5-i)),'木',true],
 ['日の折れ点','「日」専用。第二画が上辺から右辺へ連続して折れる。','the second stroke of the sun character turns continuously around the upper right corner',(g,p)=>{strokes(g,p,day,i=>clamp(p.t*4.8-i));let a=clamp(p.t*4.8-1);if(a>0&&a<1){let x=a<.5?mix(.2,.8,a*2):.8,y=a<.5?.1:mix(.1,.9,a*2-1);dot(g,320+(x-.5)*155,180+(y-.5)*155,8)}},'日',true],
 ['払いの扇開き','「木」専用。交点を軸に左右の払いだけを開閉する。','the two sweeping strokes rotate outward about their shared junction',(g,p)=>strokes(g,p,wood,i=>{g.translate(0,-22);g.rotate(i<2?0:(i===2?1:-1)*hump(p)*.75);g.translate(0,22);return 1}),'木',true],
 ['画を五線に展開','「日」専用。四画を回転・移送し、五線のうち四本を形作る。折れは第二画に残る。','four written strokes unfold into parallel staff lines with the folded corner still visible',(g,p)=>strokes(g,p,day,i=>{let h=hump(p);g.translate((i-1.5)*24*h,(-54+i*34)*h);g.rotate(i===0?-Math.PI*.5*h:0);g.scale(1+h,.99-.89*h);return 1}),'日',true],
 ['明の左右分解','「明」専用。「日」と「月」の部品が左右へ抜け、元の位置に合流する。','the sun and moon components separate along their shared seam then recombine',(g,p)=>{let d=97*hump(p);component(g,p,'日',279-d,180,.62);component(g,p,'月',359+d,180,.66)},'明',true],
 ['上下構造の積層','「岩」専用。山が石の上に降り、上下の部品から一字が形成される。','a mountain component settles above stone to build a stacked character',(g,p)=>{let d=hump(p);g.save();g.translate(0,120-62*d);g.scale(1,.59);component(g,p,'山',320,0);g.restore();g.translate(0,212+35*d);g.scale(1,.7);component(g,p,'石',320,0)},'岩',true]
]);
function tile(g,p,cw,ch,fn){let c=glyph(p).c;for(let y=55,j=0;y<310;y+=ch)for(let x=25;x<620;x+=cw,j++){g.save();let [dx,dy,ang=0,s=1]=fn(x,y,j);g.translate(x+cw/2+dx,y+ch/2+dy);g.rotate(ang);g.scale(s,s);g.drawImage(c,x,y,cw,ch,-cw/2,-ch/2,cw,ch);g.restore()}}
group('分解・再構築','ブレイク、消失からの復帰、歌詞間の空白',[
 ['飛散タイル','正方形の断片が字面から外向きに回転して開く。','square pieces tumble away from their original slots in the letter face',(g,p)=>tile(g,p,26,26,(x,y,i)=>{let h=hump(p)*p.amount;return [(x-320)*h*.7,(y-180)*h+35*Math.sin(i)*h,(noise(i)-.5)*4*h]})],
 ['紙片の落層','上段より先に下段を切り離し、床へ落ちる横長の紙片を重ねる。','horizontal paper fragments detach from the bottom first and pile up below',(g,p)=>tile(g,p,71,12,(x,y,i)=>{let h=smooth(hump(p)*2-(260-y)/180);return [Math.sin(i)*15*h,(289-y)*h,(noise(i)-.5)*.28*h]})],
 ['灰になる字面','左端を起点に、文字に含まれる小片だけが順に上昇して薄れる。','a moving burn front releases flecks of ash upward from the letter face',(g,p)=>particles(g,p,(x,y,i)=>{let h=clamp(p.t*2.2-x/W);return [x+Math.sin(i+h*5)*29*h,y-h*h*(100+90*noise(i)),2.8*(1-h)]})],
 ['磁場への凝集','字粒が一度左右の磁極へ吸い寄せられ、二つの塊を経て元の字へ戻る。','glyph particles split into two magnetic poles before regaining their original positions',(g,p)=>morph(g,p,(i,n,x)=>[(x<320?193:447)+Math.cos(i)*noise(i)*24,180+Math.sin(i)*noise(i)*24])],
 ['走査線転送','読み取り帯の通過で上部を細切れにし、下端から別順序で再送する。','a scan head disassembles the upper strips and transmits them back from below',(g,p)=>{let cut=360*p.t;rows(g,p,y=>{let d=cut-y;return [d>0&&d<100?Math.sin(y*2)*Math.sin(d/100*Math.PI)*100:0,d>0&&d<100?y+Math.sin(d/100*Math.PI)*68:y,W,3]});g.globalAlpha=.6;line(g,70,cut,570,cut)}],
 ['渦からの再集合','孤立した字粒が異なる半径で回りながら、読み取れる輪郭へ噛み合う。','dispersed particles spiral inward onto the exact strokes of the word',(g,p)=>particles(g,p,(x,y,i)=>{let h=1-smooth(p.t),a=h*(3+noise(i)*5),X=x-320,Y=y-180;return [320+(X*Math.cos(a)-Y*Math.sin(a))*(1+h),180+(X*Math.sin(a)+Y*Math.cos(a))*(1+h)]})]
]);
group('文字物理','動作に重さや弾性を加えたいタイトル',[
 ['片吊りの振り子','左肩の吊り点から文字板を下げ、減衰する円弧を描かせる。','a sign swings from a single corner with damped pendulum motion',(g,p)=>{g.translate(200,49);g.rotate(Math.sin(p.t*TAU*2)*.62*(1-p.t)*p.amount);line(g,0,0,15,90);g.drawImage(glyph(p).c,-200,-49);dot(g,0,0,4)}],
 ['床衝突と潰れ','落下点で縦をつぶし、床の位置を保ったまま横へ膨らませて跳ね返す。','falling letters squash at the floor and spring upward with diminishing bounces',(g,p)=>{let a=p.t*3.25,b=Math.floor(a),u=a-b,ht=170*Math.pow(.54,b),d=4*u*(1-u)*ht,k=Math.exp(-u*20)*.32;g.translate(320,280-d);g.scale(1+k,1-k);g.drawImage(glyph(p).c,-320,-228);if(!p.transparent)line(g,-230,2,230,2)}],
 ['一字ドミノ','前の字の傾きが隣へ伝わり、各文字が足元から倒れる。','a domino contact wave topples successive glyphs around their lower edges',(g,p)=>{let a=Array.from(p.text).slice(0,10),s=Math.min(95,510/a.length);a.forEach((z,i)=>{g.save();g.translate(320+(i-(a.length-1)/2)*s,226);g.rotate(clamp(p.t*(a.length+2)-i)*1.35);g.font='900 '+s+'px '+p.font;g.textAlign='center';g.fillText(z,0,0);g.restore()})},'連鎖反応'],
 ['ゴムひもの牽引','右端を引く力が遅れて左端へ届き、解放時に逆向きへ揺り戻す。','tension travels from the pulled end and overshoots when released',(g,p)=>cols(g,p,x=>{let u=clamp(p.t*2-(W-x)/W);return [x+65*Math.sin(u*TAU)*Math.exp(-u)*p.amount,0,3,H]} )],
 ['浮力と水線','水線から下に沈む字の部分だけが屈折し、字全体は浮力で上下する。','the title bobs at a waterline while its submerged portion refracts sideways',(g,p)=>{let d=15*wave(p);rows(g,p,y=>[y+d>181?11*Math.sin(y*.11+p.t*TAU):0,y+d,W,3]);g.globalAlpha=.4;line(g,65,181,575,181)}],
 ['蝶番の折り畳み','各列が繰り返す稜線を支点に折れ、文字面が蛇腹状に畳まれる。','the face folds on alternating hinges into a compressing accordion',(g,p)=>cols(g,p,x=>{let h=hump(p)*p.amount,tri=Math.abs((x%64)-32)/32;return [320+(x-320)*(1-.42*h),tri*18*h,3*(1-.42*h),H-tri*32*h]} )]
]);

const fx=canvas(),fxg=fx.getContext('2d');
function surface(g,p,paint){fxg.save();fxg.clearRect(0,0,W,H);fxg.drawImage(glyph(p).c,0,0);fxg.globalCompositeOperation='source-atop';paint(fxg);fxg.restore();g.drawImage(fx,0,0)}
function gradient(ctx,x1,y1,x2,y2,stops){let grad=ctx.createLinearGradient(x1,y1,x2,y2);stops.forEach(([n,c])=>grad.addColorStop(n,c));ctx.fillStyle=grad;ctx.fillRect(0,0,W,H)}
group('質感','ロゴの材質比較、物体として見せるクレジット',[
 ['クローム反射帯','暗い地平線と明るい空が金属字面の中を逆方向に横切る。','a crisp horizon reflection rolls across polished chrome letter faces',(g,p)=>surface(g,p,c=>{let y=70+62*wave(p);gradient(c,0,y,22,y+190,[[0,'#384862'],[.28,p.color],[.46,'white'],[.49,'#141823'],[.64,'#738290'],[.83,p.color],[1,'#282934']])})],
 ['織地のバイアス','経糸と緯糸の交点が字面の内部で交互に持ち上がる。','woven warp and weft cross inside the lettering as the bias shifts',(g,p)=>surface(g,p,c=>{c.lineWidth=2;for(let x=0;x<W;x+=7){c.strokeStyle='#0008';line(c,x,0,x+30*wave(p),H)}for(let y=0;y<H;y+=6){c.strokeStyle='#fff8';line(c,0,y,W,y+12*wave(p))}})],
 ['氷の亀裂成長','冷たい字面に枝分かれする割れ目を伸ばし、外縁で止める。','branching hairline fractures grow inside translucent ice letters',(g,p)=>surface(g,p,c=>{c.strokeStyle='#183c54';for(let i=0;i<18;i++){let x=85+i*27,y=110+noise(i)*85,u=smooth(p.t);c.lineWidth=2;line(c,x,y,x+17*u,y+49*u);line(c,x+10*u,y+29*u,x-12*u,y+44*u);c.strokeStyle='#e2ffff'}})],
 ['溶岩の皮膜','黒い固着面の裂け目から細い溶融部が明滅する。','a dark crust splits into glowing seams of molten letter material',(g,p)=>surface(g,p,c=>{c.fillStyle='#332831';c.fillRect(0,0,W,H);c.strokeStyle=p.color;c.shadowColor=p.color;c.shadowBlur=9;for(let i=0;i<35;i++){let x=50+i*16,y=120+noise(i)*55;c.lineWidth=1.6+1.4*Math.sin(i+p.t*TAU);c.beginPath();c.moveTo(x,y);c.lineTo(x-9,y+18);c.lineTo(x+5,y+40);c.lineTo(x-3,y+73);c.stroke()}})],
 ['液面メニスカス','文字の入れ物に下から液体が溜まり、水面に波と薄い反射線ができる。','liquid rises inside hollow lettering and leaves a bright curved meniscus',(g,p)=>surface(g,p,c=>{c.fillStyle='#161e32';c.fillRect(0,0,W,H);let y=245-135*hump(p);c.beginPath();for(let x=0;x<=W;x+=4){let Y=y+Math.sin(x*.035+p.t*TAU)*6;x?c.lineTo(x,Y):c.moveTo(x,Y)}c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.fillStyle=p.color;c.fill();c.strokeStyle='#fff';c.lineWidth=3;c.stroke()})],
 ['活版の掠れ','字面の細かな白抜けが接触圧で閉じ、紙へインクが乗る。','tiny dry gaps close as letterpress pressure transfers ink to paper',(g,p)=>{fxg.save();fxg.clearRect(0,0,W,H);fxg.drawImage(glyph(p).c,0,0);fxg.globalCompositeOperation='destination-out';let d=5*(1-hump(p));for(let i=0;i<1250;i++)fxg.fillRect(noise(i)*W,75+noise(i+81)*205,d*(1+noise(i+5)*3),d*.75);fxg.restore();g.drawImage(fx,0,0)}]
]);
group('文字光学','文字が光を放つロゴ、照明に合わせたタイトル',[
 ['ネオン管の通電','暗い管の上へ左から点灯区間が広がり、周囲へ光がにじむ。','an ignition front travels through sign tubes and casts a soft halo',(g,p)=>{let a=glyph(p).c;g.globalAlpha=.16;plate(g,p);g.globalAlpha=1;g.save();g.beginPath();g.rect(0,0,640*smooth(p.t*1.3),360);g.clip();g.shadowColor=p.color;g.shadowBlur=22;g.drawImage(a,0,0);g.restore()}],
 ['斜光の投影影','移動光に応じて字形の長い影が接地面に沿って方向を変える。','a moving key throws a long skewed glyph shadow onto the receiving floor',(g,p)=>{g.save();g.translate(0,230);g.transform(1,0,.65*wave(p),-.43,0,0);g.globalAlpha=.35;g.drawImage(glyph(p).c,0,-230);g.restore();plate(g,p)}],
 ['縁だけの逆光','発光した字の複製から中心を抜き、輪郭の片側だけにリムを残す。','the core drops out leaving a bright directional rim along one edge',(g,p)=>{let a=glyph(p).c;fxg.save();fxg.clearRect(0,0,W,H);fxg.drawImage(a,6*Math.cos(p.t*TAU),6*Math.sin(p.t*TAU));fxg.globalCompositeOperation='destination-out';fxg.drawImage(a,0,0);fxg.restore();g.shadowColor=p.color;g.shadowBlur=9;g.drawImage(fx,0,0)}],
 ['窓枠ゴボ','移動する窓枠の影が字の内側だけを横切る。','projected window mullions pass across the illuminated type face',(g,p)=>surface(g,p,c=>{c.fillStyle='#090d20c0';c.transform(1,.22,-.32,1,75*wave(p),0);for(let x=-100;x<800;x+=70)c.fillRect(x,-170,13,730);for(let y=-100;y<550;y+=78)c.fillRect(-160,y,1050,10)})],
 ['ホログラム干渉縞','細い発光縞を字面に沿って走査し、縞の交点だけが瞬く。','two scanning interference gratings sparkle where they cross inside the letters',(g,p)=>surface(g,p,c=>{c.fillStyle='#17283c';c.fillRect(0,0,W,H);for(let y=0;y<H;y+=5){c.fillStyle=p.color;c.globalAlpha=.3+.65*(.5+.5*Math.sin(y*.08+p.t*TAU));c.fillRect(0,y,W,2)}c.strokeStyle='white';c.globalAlpha=.6;for(let x=-320;x<640;x+=50)line(c,x+p.t*60,0,x+165+p.t*60,H)})],
 ['光量の残留','主字が消えた後、直前の輝度を保つ残光が複数の位置に減衰する。','a luminous title leaves successively fainter phosphor afterimages as it sweeps',(g,p)=>{for(let i=9;i>=0;i--){let t=p.t-i*.018;g.globalAlpha=i===0?.95:.18*(1-i/10);plate(g,p,78*Math.sin(t*TAU),16*Math.sin(t*TAU*2))}}]
]);
group('字面の錯視','錯覚、視線誘導、ループする歌詞カード',[
 ['レンチキュラー二面','縦の細片を交互にめくり、異なる字面が視角で入れ替わる。','interleaved lenticular slats switch between two distinct inscriptions',(g,p)=>{const a=glyph(p).c,b=glyph(p,'裏').c,u=hump(p);for(let x=0;x<W;x+=9){let w=9*(1-u);if(w>.01)g.drawImage(a,x,0,9,H,x,0,w,H);if(u>.001)g.drawImage(b,x,0,9,H,x+w,0,9*u,H)}}],
 ['モアレ復号','二枚の移動スリットが重なる領域から字面のサンプリング縞が浮かぶ。','two offset slit screens reveal a traveling moire reading band',(g,p)=>surface(g,p,c=>{c.fillStyle='#131729';for(let x=-20;x<W;x+=8)c.fillRect(x,0,4,H);c.save();c.rotate(.045);for(let x=-20;x<W+40;x+=9)c.fillRect(x+12*wave(p),-60,4,H+120);c.restore()})],
 ['凹凸反転','斜光の白縁と黒縁が入れ替わり、字の浮き彫りが凹刻へ反転する。','reversing the bright and dark bevel edges flips the inscription from raised to engraved',(g,p)=>{const a=glyph(p).c;for(const [dx,dy,color] of [[3,3,'#fff'],[-3,-3,'#10121b']]){fxg.save();fxg.clearRect(0,0,W,H);fxg.drawImage(a,0,0);fxg.globalCompositeOperation='source-in';fxg.fillStyle=color;fxg.fillRect(0,0,W,H);fxg.restore();g.drawImage(fx,dx*wave(p),dy*wave(p))}plate(g,p)}],
 ['残像の点描読字','点列を左右に振り、隣り合う露光帯の断片から全文を浮かばせる。','a scanning dot array reveals the word through persistence of neighboring exposures',(g,p)=>{let x=55+530*p.t;for(const [X,Y] of glyph(p).points){let d=(x-X+W)%W;g.globalAlpha=.08+.9*Math.exp(-d/65);g.fillRect(X,Y,3,3)}}],
 ['スリット撮影の時間差','文字の連続回転を各縦帯で違う時刻に採り、字の上下が弧を描く。','adjacent slit-scan columns record successive phases of a turning title',(g,p)=>cols(g,p,x=>{let a=Math.sin(TAU*p.t+x*.009)*.32;return [x,Math.sin(a)*(x-320),3,H*Math.cos(a)]})],
 ['鏡の継ぎ目','可動する鏡面の片側にのみ字面を折り返し、軸をまたぐと読みが反転する。','a moving mirror seam folds the lettering into a bilateral reflection',(g,p)=>{let x=320+135*wave(p),a=glyph(p).c;g.drawImage(a,0,0,x,H,0,0,x,H);g.translate(x,0);g.scale(-1,1);g.drawImage(a,0,0,x,H,0-x,0,x,H)}]
]);
groups.forEach(register);
})();
