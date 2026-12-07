(()=>{
const definitions=[
 ['字間の収束','離れた字が左右から同じ行に集まり、語として読める間を作る。','Scattered letters converge into a tightly spaced word.'],
 ['下端マスクイン','固定した行の下端から文字だけが立ち上がる。','Letterforms rise through a fixed baseline mask.'],
 ['残響ストレッチ','文字を横へ引き伸ばし、縦方向を押しつぶして余韻を残す。','Letterforms stretch horizontally and compress vertically before recovering.'],
 ['打鍵オーバーシュート','打鍵の瞬間に膨らみ、縮み返して静止する。','A sharp oversized type impact rebounds into place.'],
 ['縦軸フリップ','文字の面を縦軸で開き、線から読める面に変える。','Glyph faces flip around their vertical axes.'],
 ['焦点送り','ぼけていた字面が静止したまま焦点面に入る。','Defocused lettering gradually resolves into sharp contours.'],
 ['交互バウンド','奇数と偶数の字が異なるタイミングで跳ね、行に戻る。','Alternating glyphs bounce above a shared baseline.'],
 ['縦圧縮リリース','行を低く押しつぶし、縦方向の復元でアクセントを作る。','Compressed letterforms spring back to their full height.']];
definitions.forEach(([name,note,en],k)=>register({name,note,cat:'基本動作',use:'タイトル・短い歌詞のアクセント',positive:en,movie:en,text:'残響',draw(g,p){
 const chars=glyphs(p.text.replace(/\n/g,' ')).slice(0,32),s=Math.min(100,525/Math.max(1,chars.length)),w=Math.sin(Math.PI*p.t)**2,a=p.amount;
 g.save();g.font='bold '+s+'px '+p.font;g.fillStyle=p.color;if(k===1){g.beginPath();g.rect(0,180-s*.57,640,s*1.14);g.clip()}if(k===5)g.filter='blur('+((1-w)*a*15)+'px)';
 chars.forEach((ch,i)=>{g.save();g.translate(320+(i-(chars.length-1)/2)*s*(k===0?1+(1-w)*a:1),180+(k===1?(1-w)*s: k===6?-Math.abs(Math.sin(Math.PI*(2*p.t+i*.5)))*55*a:0));let x=1,y=1;if(k===2){x+=w*a;y-=w*a*.6}if(k===3){x=y=.7+.3*w+Math.sin(p.t*18)*Math.exp(-4*p.t)*a}if(k===4)x=Math.cos(Math.PI*(1-w)*.49);if(k===7)y=1-.85*a*(1-w);g.scale(x,y);g.fillText(ch,0,0);g.restore()});g.restore()
}}))})();
