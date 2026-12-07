(()=>{
 const L=(src,name)=>({src,name});
 register({cat:'基本合成',name:'ストレートアルファの重ね',note:'背景の上に切り抜き人物を置く。半透明部分では人物の被覆率に応じて背景が透ける。',use:'透過PNGの髪や輪郭を確認するキービジュアル',positive:'A clean cutout portrait layered over a harbor, fine translucent edges.',movie:'Keep the background steady as the cutout gradually gains opacity.',dynamic:false,layers:[L('bg','背景'),{src:'person',name:'アルファ付き人物',draw(g,p){g.globalAlpha=p.a;g.drawImage(p.img('person'),0,0)}}]});
 register({cat:'深度合成',name:'二枚の深度を同一距離で判定',note:'背景深度と人物側の距離マットを画素ごとに比較する。白が近い設定では人物側の値が背景より大きい部分だけを残す。マスク欄に人物と位置合わせした距離画像を入れる。',use:'異なる撮影プレートの前後交差',positive:'Overlapping plates with local foreground occlusion around a portrait.',movie:'As two registered depth fields intersect, only the nearer surface remains visible.',dynamic:false,layers:[L('bg','背景深度の基準プレート'),{src:'person',name:'人物と背景の距離比較',inputs:['mask','depth'],draw(g,p){const c=p.tmp(),v=c.getContext('2d',{willReadFrequently:true}),pix=k=>{v.clearRect(0,0,480,300);v.drawImage(p.img(k),0,0);return v.getImageData(0,0,480,300)};const person=pix('person'),map=pix('depth').data,local=pix('mask').data;for(let i=0;i<map.length;i+=4){const lum=(a)=>.2126*a[i]+.7152*a[i+1]+.0722*a[i+2],dist=(p.depthInvert?-1:1)*(lum(local)-lum(map))+(p.a-.68)*256;person.data[i+3]*=Math.min(1,Math.max(0,dist/12+.5))}v.putImageData(person,0,0);g.drawImage(c,0,0)}}]});
 const get=n=>{const r=recipes.find(x=>x.name===n);if(!r)throw Error(n);return r};
 const items=[
 ['灯台を宿す人物','人物内の地平線','輪郭に集まる発光片',[-1],'人物の内部に遠景を入れ、その輪郭を火花で縁取る。','A landscape inside a portrait bounded by luminous fragments.'],
 ['巨大な岸壁の旅人','巨大人物と手前の街','斜面に伸びる投影影',[1],'巨大化した人物の足元に傾いた投影を入れ、手前の構造物で遮る。','A colossal traveler towers behind dock structures with a slanting cast shadow.'],
 ['霧を抜ける横移動','三層の横滑り','距離霧の積層',[1],'遠景には深度依存の霧を残し、人物と手すりが異なる速度で前を横切る。','A traveling harbor shot through distance fog and foreground rails.'],
 ['光文字と人物の交差','文字の前後交差','背景光のライトラップ',[-1],'人物境界へ背景色を回し、文字を手前と奥で交差させる。','Luminous type crosses in front of and behind a softly light-wrapped figure.'],
 ['粒子に照らされる煙幕','発光が人物へ返る','煙の中抜き通路',[-1],'人物に効果光を返し、その前の煙から人物の通り道を抜く。','An illuminated figure emerges through a corridor cleared in the smoke.'],
 ['異世界の磨き鏡','側面鏡の別視野','磨いた床の消える反射',[-1],'側面の鏡に別世界を映し、足元の反射だけを距離とともに消す。','An alternate world in a side mirror above a fading floor reflection.'],
 ['紙景色の人物標本','破れ紙の地平','切り抜きの白い糊代',[1,2,3],'破った地平を背景に置き、白い切りしろと厚みで人物を紙面から浮かせる。','A torn paper horizon behind a portrait cutout with a raised white margin.'],
 ['監視モニターの残像','監視画面の別時間','長秒露光の動線',[-1],'別時刻を映すモニターと、その手前を通った人物の露光痕を重ねる。','A security screen showing another instant overlaps a moving portrait trail.'],
 ['街にほどける輪郭','片側だけの輪郭消失','顔の陰に浮く街灯',[-1],'人物の片側を街に溶かし、残った顔の暗部には遠景の灯を通す。','One edge of a portrait dissolves into the city and streetlights occupy the facial shadows.'],
 ['鏡合わせの通行人','斜割りの逆打ち','肩越しの対話',[-1],'方向を割った二つの空間を、大きな肩越しの人物で一つの会話へ結ぶ。','Opposing diagonal views joined by a close over-the-shoulder figure.'],
 ['文字の投影劇場','床への透視投影','前景に吸われる残光',[1,3,4],'床面の文字と奥の粒子を手すりで遮り、手前にだけ残光を返す。','Perspective floor lettering and sparks disappear behind a rail that catches their glow.'],
 ['裂け目を渡る反射像','次元の裂け目','水面に人物を返す',[-1],'異世界の開口の下に反射面を作り、人物と裂け目の上下を分ける。','A reflected figure crosses beneath a dimensional rift opening onto a second landscape.']
 ];
 for(const [name,base,extra,indices,note,en] of items){const a=get(base),b=get(extra),add=indices.map(i=>b.layers.at(i));let layers=[...a.layers,...add];if(name==='巨大な岸壁の旅人'||name==='霧を抜ける横移動')layers=[a.layers[0],...add,...a.layers.slice(1)];if(name==='巨大な岸壁の旅人'){const shadow=add[0];layers=[a.layers[0],{...shadow,draw(g,p){g.save();g.translate(-220,-33);g.scale(1.55,1.2);shadow.draw(g,p);g.restore()}},...a.layers.slice(1)]}if(name==='光文字と人物の交差')layers=[...a.layers.slice(0,-1),...add,a.layers.at(-1)];register({name,cat:'複合合成レシピ',layers,parts:[a,b],note,use:'MV・広告・コンセプトアートの完成画面',positive:en,movie:en+' Maintain the distinct near and far planes and the plate registration throughout the shot.',dynamic:a.dynamic||b.dynamic})}
})();
