const transitions=[],W=480,H=300,cl=x=>Math.min(1,Math.max(0,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)},pi=Math.PI;
function tr(cat,name,gaze,note,fn,source='応用'){transitions.push({id:'TR'+String(transitions.length+1).padStart(3,'0'),cat,name,gaze,note,fn,source})}
function place(g,img,x=0,y=0,w=W,h=H){g.drawImage(img,x,y,w,h)}
function keep(g,work){g.save();try{work()}finally{g.restore()}}
function clip(g,shape,work){keep(g,()=>{g.beginPath();shape();g.clip();work()})}
function band(g,img,x,y,w,h){if(w>0&&h>0)clip(g,()=>g.rect(x,y,w,h),()=>place(g,img))}
function alpha(g,img,a){keep(g,()=>{g.globalAlpha=cl(a);place(g,img)})}
function wash(g,col,a){keep(g,()=>{g.fillStyle=col;g.globalAlpha=cl(a);g.fillRect(0,0,W,H)})}
function zoom(g,img,k,x=240,y=150){place(g,img,x*(1-k),y*(1-k),W*k,H*k)}
const edges=new WeakMap();
function linePlate(img){if(edges.has(img))return edges.get(img);const c=plateCanvas(),g=c.getContext('2d',{willReadFrequently:true});place(g,img);const data=g.getImageData(0,0,W,H),a=data.data,lum=new Float32Array(W*H);for(let i=0;i<lum.length;i++)lum[i]=a[i*4]*.21+a[i*4+1]*.72+a[i*4+2]*.07;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,d=Math.min(1,(Math.abs(lum[i]-lum[y*W+Math.max(0,x-1)])+Math.abs(lum[i]-lum[Math.max(0,y-1)*W+x]))/55);a[4*i]=238-164*d;a[4*i+1]=227-161*d;a[4*i+2]=207-135*d}g.putImageData(data,0,0);edges.set(img,c);return c}
function transitionFrame(canvas,v,A,B,t){const g=canvas.getContext('2d');keep(g,()=>{g.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);g.clearRect(0,0,W,H);place(g,A);if(t>=1){g.clearRect(0,0,W,H);place(g,B)}else if(t>0)v.fn(g,A,B,t)})}
const study=(n,f,s,fn,src)=>tr('IMITATIONの観察から',n,f,s,fn,src);
study('輪郭を先に渡す','Aの輪郭 → Bの色面','旧画を線に落とし、新画の輪郭へ合わせた後、色だけを戻して着地する。',(g,a,b,t)=>{alpha(g,linePlate(a),sm(t/.24));alpha(g,linePlate(b),sm((t-.22)/.32));alpha(g,b,sm((t-.61)/.24));wash(g,'#fff3dc',.55*Math.exp(-Math.abs(t-.69)*32))},'サビ1');
study('露光を橋にしたカット','暗部 → 白い頂点 → 新画','露光が頂点に達した瞬間に素材を交換し、Bの輪郭を先に回復させる。',(g,a,b,t)=>{if(t>=.5)place(g,b);wash(g,'#fff2ce',Math.exp(-Math.abs(t-.5)*13))},'サビ反復');
study('左右の三面受け渡し','左の窓 → 右の窓 → B全面','左にBの寄りを開き、遅れて右にもBを見せる。中央には最後までAを残す。',(g,a,b,t)=>{const l=W/3*sm((t-.08)/.21),r=W/3*sm((t-.36)/.22)+W*2/3*sm((t-.76)/.24);clip(g,()=>g.rect(0,0,l,H),()=>zoom(g,b,1.55,100,140));band(g,b,W-r,0,r,H)},'ブレイク1');
study('見出しを固定して奥を交換','中央の語 → 同じ位置の新画','「響」の位置を固定し、その背後でAをBに替える。最後に文字を引いてBを読ませる。',(g,a,b,t)=>{alpha(g,b,sm((t-.32)/.35));keep(g,()=>{g.globalAlpha=Math.min(sm(t/.22),sm((1-t)/.25));g.textAlign='center';g.textBaseline='middle';g.font='900 100px serif';g.lineWidth=5;g.strokeStyle='#232239';g.strokeText('響',240,150);g.fillStyle='#ffebc4';g.fillText('響',240,150)})},'終盤の応用');
tr('露出と時間','ハードカット','同位置の被写体','時間的な混合を挟まず、中央の切り替え点でBに替える。',(g,a,b,t)=>{if(t>=.5)place(g,b)});
tr('露出と時間','クロスディゾルブ','重なる二つの輪郭','旧画の色と新画の色を滑らかに混合する。',(g,a,b,t)=>alpha(g,b,sm(t)));
tr('露出と時間','暗転の読点','消えた位置 → 新画','Aを暗くし、短い黒のホールドのあとBを見せる。',(g,a,b,t)=>{if(t>.5)place(g,b);wash(g,'#080b12',t<.5?sm(t/.41):sm((1-t)/.41))});
tr('露出と時間','ピントを外して接続','細部 → 色の塊 → 細部','被写体をぼかして形を曖昧にし、焦点が戻る側にBを置く。',(g,a,b,t)=>{const k=Math.sin(pi*t);g.filter='blur('+k*14+'px)';zoom(g,a,1+k*.15);g.globalAlpha=sm(t);zoom(g,b,1+k*.15)});
tr('画面の境界','水平ワイプ','左端から進む垂直線','Bの位置を固定し、境界線だけを移動させる。',(g,a,b,t)=>band(g,b,0,0,W*sm(t),H));
tr('画面の境界','押し出し','移動する二画の継ぎ目','AとBを横に連結したように両方を同じ速度で送る。',(g,a,b,t)=>{let x=W*sm(t);place(g,a,-x);place(g,b,W-x)});
tr('画面の境界','対角線のカットイン','左下から右上の境界','斜めの境界を移し、上下の要素が異なる時刻に切り替わるようにする。',(g,a,b,t)=>{const x=-150+780*sm(t);clip(g,()=>{g.moveTo(-200,0);g.lineTo(x,0);g.lineTo(x-140,H);g.lineTo(-200,H)},()=>place(g,b))});
tr('画面の境界','丸窓の開放','中心から広がる円周','Bの中心だけ先に見せ、周囲の情報を円形に足す。',(g,a,b,t)=>clip(g,()=>g.arc(240,150,285*sm(t),0,2*pi),()=>place(g,b)));
tr('画面の境界','観音開き','中心線 → 左右の旧画','中央から入るBの両側に、幅の縮んだAの左右半分を残す。',(g,a,b,t)=>{place(g,b);let w=W/2*(1-sm(t));g.drawImage(a,0,0,a.width/2,a.height,0,0,w,H);g.drawImage(a,a.width/2,0,a.width/2,a.height,W-w,0,w,H)});
tr('分割と配列','交互ブラインド','交互に走る横帯','奇数段と偶数段を逆側から開く。列の時間差で視線をジグザグに送る。',(g,a,b,t)=>{for(let i=0;i<8;i++){let w=W*sm((t-.02*i)/.86);band(g,b,i%2?W-w:0,i*H/8,w,H/8+.5)}});
tr('分割と配列','タイルの波面','左上から対角のセル','左上の一片から対角方向に新画のセルが伝播する。',(g,a,b,t)=>{for(let j=0;j<5;j++)for(let i=0;i<8;i++){let f=sm((t-(i+j)*.055)/.36);band(g,b,i*60+(1-f)*30,j*60+(1-f)*30,60*f,60*f)}}); 
tr('分割と配列','中央帯の先行編集','中央列 → 左右','先に顔の高さだけをBへ送る。上下に遅れて同じBが現れる。',(g,a,b,t)=>{band(g,b,0,106,W*sm(t/.42),88);let h=106*sm((t-.39)/.61);band(g,b,0,106-h,W,h);band(g,b,0,194,W,h)});
tr('分割と配列','扇形の放射','回転する半径','文字盤のように新画の角度だけを増やし、中心から周縁をたどらせる。',(g,a,b,t)=>clip(g,()=>{g.moveTo(240,150);g.arc(240,150,290,-pi/2,-pi/2+2*pi*t);g.closePath()},()=>place(g,b)));
tr('空間と運動','前景柱の通過','柱の後縁 → 新しい空間','前景が通った場所だけをBへ交換し、柱でカットの継ぎ目を隠す。',(g,a,b,t)=>{const x=-65+610*t;band(g,b,0,0,Math.max(0,x),H);g.fillStyle='#182634';g.fillRect(x-15,0,58,H);g.fillStyle='#596977';g.fillRect(x+39,0,4,H)});
tr('空間と運動','寄りから引きへ','Aの奥 → Bの奥','Aを押し込み、拡大したBを同位置に重ねてから通常画角まで引く。',(g,a,b,t)=>{zoom(g,a,1+t*.95);g.globalAlpha=sm((t-.33)/.32);zoom(g,b,1+(1-sm(t))*.95)});
tr('空間と運動','カードの裏返し','薄くなる中央の稜線','画面の横幅を細い一線まで圧縮し、向こう側にBの面を開く。',(g,a,b,t)=>{wash(g,'#141b29',1);let w=Math.max(1,W*Math.abs(Math.cos(pi*t)));place(g,t<.5?a:b,(W-w)/2,0,w,H)});
tr('空間と運動','ページの巻き返し','旧画の紙端','Bの上にAを残し、めくれた縁に旧画の裏面の縮小像と影を置く。',(g,a,b,t)=>{place(g,b);let x=W*(1-t),w=Math.sin(pi*t)*58;band(g,a,0,0,x,H);if(w>.1){g.drawImage(a,Math.max(0,a.width*(1-t)-1),0,1,a.height,x,0,w,H);let v=g.createLinearGradient(x,0,x+w,0);v.addColorStop(0,'#fff5dcaf');v.addColorStop(1,'#14152577');g.fillStyle=v;g.fillRect(x,0,w,H)}}); 
tr('図柄で接続','明るい部分から現像','Bのハイライト → 暗部','Bの明度で開口順を決め、光源や空を先に登場させる。',(g,a,b,t)=>{const c=plateCanvas(),v=c.getContext('2d',{willReadFrequently:true});place(v,b);const f=v.getImageData(0,0,W,H),p=f.data;for(let i=0;i<p.length;i+=4){let l=(p[i]*.2126+p[i+1]*.7152+p[i+2]*.0722)/255;p[i+3]*=cl((l+t*1.12-1)/.12)}v.putImageData(f,0,0);place(g,c)});
tr('図柄で接続','紙の裂け目','不規則に走る白い縁','発光線を使わず、繊維のような凹凸のある境界でBの面を出す。',(g,a,b,t)=>{let edge=x=>H*(1.18-1.36*t)+13*Math.sin(x*.063)+7*Math.sin(x*.16);function rip(q){g.moveTo(0,H);for(let x=0;x<=W;x+=4)g.lineTo(x,edge(x)+q);g.lineTo(W,H)}clip(g,()=>rip(-3),()=>wash(g,'#e5d6b8',1));clip(g,()=>rip(0),()=>place(g,b))});
tr('図柄で接続','活字のゲート','字面 → 開口全体','Bを太い文字の内側へ入れてから全面へ解放する。',(g,a,b,t)=>{const c=plateCanvas(),v=c.getContext('2d');place(v,b);v.globalCompositeOperation='destination-in';v.font='900 '+(90+220*sm(t))+'px sans-serif';v.textAlign='center';v.textBaseline='middle';v.fillText('境界',240,150);alpha(g,c,sm(t/.22));alpha(g,b,sm((t-.64)/.36))});
