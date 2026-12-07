/* Positions and gates are in quarter-note beats, relative to the four-bar loop.
   Velocity accents stay with the stroke when a comparison moves that stroke. */
const rhythms = (() => {
  const result = [];
  const voiceOrder = ['kick', 'snare', 'rim', 'hat', 'open'];
  const gate = {kick:.20, snare:.14, hat:.09, open:.38, rim:.08};
  function hit(beat, drum, vel, len=gate[drum]) { return {beat,drum,vel,len}; }
  function straight() {
    const hits=[];
    for(let bar=0;bar<4;bar++){
      const at=bar*4;
      hits.push(hit(at,'kick',111),hit(at+2,'kick',101),hit(at+1,'snare',104),hit(at+3,'snare',111));
      for(let i=0;i<8;i++) hits.push(hit(at+i/2,'hat',i%2?52:(i%4?76:87)));
    }
    return hits;
  }
  function eachBar(callback) {
    return Array.from({length:4},(_,bar)=>callback(bar*4,bar)).flat();
  }
  function without(voice,hits=straight()) { return hits.filter(h=>h.drum!==voice); }
  function replace(voice,strokes) { return [...without(voice),...strokes]; }
  function move(voice,test,offset,hits=straight()){
    return hits.map(h=>h.drum===voice&&test(h)?{...h,beat:h.beat+offset}:h);
  }
  function add(group,name,note,cue,hits){
    const ordered=hits.map(h=>({...h})).sort((a,b)=>a.beat-b.beat||voiceOrder.indexOf(a.drum)-voiceOrder.indexOf(b.drum));
    for(let i=0;i<ordered.length;i++){
      const h=ordered[i],next=ordered.slice(i+1).find(n=>n.drum===h.drum || (h.drum==='open'&&n.drum==='hat'));
      h.len=Math.min(h.len,16-h.beat,next?next.beat-h.beat:16);
    }
    result.push({id:'RH'+String(result.length+1).padStart(2,'0'),group,name,note,cue,hits:ordered});
  }
  const K='キックの位置',S='スネアと重心',H='ハイハットの刻み',G='揺れとアクセント',R='休符と復帰',F='小節をまたぐフレーズ';
  add('比較基準','ストレート8ビート','キックを1・3拍、スネアを2・4拍に置く。ハットの表は強く、裏は短く弱く打つ。','比較の基準。低音、手拍子、細かい刻みを順に聴く。',straight());
  add(K,'3拍目を八分先取り','各小節の二つ目のキックを3拍目の直前へ移す。スネアとハットを保ち、低音の前のめりだけを比較する。','基準と比較。2拍目裏にキックが来る。',move('kick',h=>h.beat%4===2,-.5));
  add(K,'3拍目を八分後ろへ','二つ目のキックを3拍目の裏まで待つ。メロディが先に進み、低音が追いかける。','先取り型と同じ音数。3拍目前後を聴く。',move('kick',h=>h.beat%4===2,.5));
  add(K,'四つ打ちの土台','元のキックを残し、2・4拍にも加える。裏のハットと重なる表の低音が等間隔で続く。','基準と比較。スネアの下にも低音が鳴る。',[...straight(),...eachBar(a=>[hit(a+1,'kick',99),hit(a+3,'kick',99)])]);
  add(K,'裏キックの連鎖','四つ打ちからキックだけ八分後ろへ移し、表のスネアと裏の低音を交互に聞かせる。','四つ打ちと比較。ハットの裏へ重心がずれる。',replace('kick',eachBar(a=>[111,99,101,99].map((v,i)=>hit(a+i+.5,'kick',v)))));
  add(K,'頭を空ける低音','小節頭のキックだけを外し、3拍目に初めて低音を出す。和音の頭とドラムの頭が離れる。','小節頭にはハット、中央でキック。',straight().filter(h=>!(h.drum==='kick'&&h.beat%4===0)));
  add(K,'折り返しのダブルキック','3拍目の二つ目の十六分に短い一打を足す。次のスネアへ低音で小さな助走を置く。','3拍目から4拍目への短い連打。',[...straight(),...eachBar(a=>[hit(a+2.25,'kick',80)])]);
  add(K,'トレシージョの低音','キックだけを3・3・2個の八分単位で巡らせる。4拍子のスネアに対して低音が非対称に進む。','ハットを8個数え、1・4・7個目のキックを追う。',replace('kick',eachBar(a=>[hit(a,'kick',111),hit(a+1.5,'kick',96),hit(a+3,'kick',101)])));
  add(S,'ハーフタイムの背骨','2・4拍のスネアを小節中央の3拍目一打へまとめる。他の楽器は基準と同じ速度で進む。','体感の大きな拍が半分になる。',replace('snare',eachBar(a=>[hit(a+2,'snare',108)])));
  add(S,'ダブルタイムの手拍子','各拍の裏にスネアを置き、速いバックビートを刻む。旋律とキックのBPMは保つ。','ハーフタイムと比較。スネアの周期を聴く。',replace('snare',eachBar(a=>[0,1,2,3].map(i=>hit(a+i+.5,'snare',i%2?105:95))))); 
  add(S,'4拍目の押し込み','4拍目のスネアだけ十六分先取りし、小節終わりを少し早く結ぶ。','2拍目を基準に4拍目のずれを聴く。',move('snare',h=>h.beat%4===3,-.25));
  add(S,'後ろに座るスネア','スネアだけを1/24拍遅らせる。キックとハットを固定し、アタックのごく短い前後関係を比べる。','120 BPMで約21ミリ秒の後ノリ。',move('snare',()=>true,1/24));
  add(S,'ゴーストからの本打ち','バックビートの直前に弱いスネアを置く。主打を変えずに拍の内側をつなぐ。','2・4拍の直前に小さな打音。',[...straight(),...eachBar(a=>[hit(a+.75,'snare',30),hit(a+2.75,'snare',38)])]);
  add(S,'リムの問答','2拍目だけを細いリム音に替え、4拍目には厚いスネアで答える。タイミングを保ったまま音色の重軽を比べる。','2拍目と4拍目の異なる音の長さ。',straight().map(h=>h.drum==='snare'&&h.beat%4===1?hit(h.beat,'rim',h.vel):h));
  add(H,'四分の空間','八分裏のハットを取り除き、表の四分だけを残す。旋律の短い音が拍間から浮く。','基準と比較。表の強さは同じ。',straight().filter(h=>h.drum!=='hat'||Number.isInteger(h.beat)));
  add(H,'裏だけのハイハット','表のハットを休ませ、各拍の裏だけを鳴らす。キック・スネアと交互に高音が聞こえる。','四分の空間と比較し、裏の反発を聴く。',replace('hat',eachBar(a=>[0,1,2,3].map(i=>hit(a+i+.5,'hat',i%2?76:87)))));
  add(H,'十六分のレール','既存の八分ハットの間に弱い十六分を補う。大きい拍のアクセントと密度を切り分ける。','基準の強打の間に二つの細かい音。',[...straight(),...eachBar(a=>Array.from({length:8},(_,i)=>hit(a+i*.5+.25,'hat',i%2?40:46)))]);
  add(H,'三連の転がり','ハットを一拍三等分し、最初を強く後ろ二つを軽く置く。二分割の基準と同じ拍に戻る。','一拍にタタタ、次の頭で揃う。',replace('hat',eachBar(a=>Array.from({length:12},(_,i)=>hit(a+i/3,'hat',[84,47,57][i%3])))));
  add(H,'開放からチョーク','4拍目裏をオープンハットへ置き換え、次の小節頭のクローズで余韻を切る。','小節境界にまたがる余韻とその終端。',straight().map(h=>h.drum==='hat'&&h.beat%4===3.5?hit(h.beat,'open',79,.5):h));
  add(H,'後半だけ倍刻み','小節前半は八分を保ち、3・4拍目の間だけ十六分を足す。密度変化を小節内で完結させる。','前半2拍と後半2拍を比較。',[...straight(),...eachBar(a=>[2.25,2.75,3.25,3.75].map(n=>hit(a+n,'hat',45)))]);
  add(G,'八分シャッフル','八分の裏だけを拍の三連符末尾へ移す。強拍に着く間隔は変えずに長短の揺れを作る。','八分裏が1/2拍から2/3拍へ。',move('hat',h=>!Number.isInteger(h.beat),1/6));
  add(G,'十六分スウィング','ハットは十六分で刻み、各八分区間の後半の打点だけを遅らせる。四分と八分の位置は保つ。','十六分のレールと比較。細かい対の後ろ側が揺れる。',replace('hat',eachBar(a=>Array.from({length:16},(_,i)=>hit(a+i*.25+(i%2?1/12:0),'hat',i%2?(i%4===1?46:40):(i%4===2?52:(i%8?76:87)))))));
  add(G,'裏に重い八分','ハットの打点を固定し、表と裏の強弱を交換する。音数や位置を変えずに跳ねる印象を作る。','基準と比較。裏の粒が前に出る。',straight().map(h=>h.drum==='hat'?{...h,vel:Number.isInteger(h.beat)?52:(Math.floor(h.beat)%2?76:87)}:h));
  add(G,'三つ割りの輪郭','等間隔の八分ハットに3・3・2の強弱を置く。キックを動かすトレシージョと聴き比べる。','低音は1・3拍のまま。',straight().map(h=>h.drum==='hat'?{...h,vel:[0,1.5,3].includes(h.beat%4)?92:48}:h));
  add(R,'一拍目の全休符','各2小節の頭でドラム全体を一拍休ませる。メロディとコードは頭をまたいで続く。','1・3小節目の頭が空く。',straight().filter(h=>h.beat%8>=1));
  add(R,'着地直前の全休符','各2小節の最後の一拍を抜き、次の頭を大きく感じさせる。頭を休む型と休む長さは等しい。','2・4小節目の4拍目を休む。',straight().filter(h=>h.beat%8<7));
  add(R,'一打残して休む','2小節目と4小節目の4拍目で、スネア以外をすべて抜く。一拍の休止と一打の決めを比べる。','着地直前の全休符にスネアだけが残る。',straight().filter(h=>h.beat%8<7||h.drum==='snare'));
  add(R,'ハットだけを橋にする','最後の小節の前半でキックとスネアを止める。ハットが連続し、抜いた拍を数える手がかりになる。','4小節目の1・2拍目は高音だけ。',straight().filter(h=>h.beat<12||h.beat>=14||h.drum==='hat'));
  add(R,'十六分の息継ぎ','3拍目の裏の直前と裏の後ろで細かいハットを抜く。低音とスネアを保ったまま細分だけに穴を作る。','連続した十六分の中に一瞬の空白。',replace('hat',eachBar(a=>Array.from({length:16},(_,i)=>i===9||i===11?null:hit(a+i/4,'hat',i%4===0?82:i%2?43:59)).filter(Boolean))));
  add(F,'二小節目の返答','1小節目は基準に従い、次の小節の3拍目だけ低音を跳ね返す。旋律の問答にドラムが応じる。','偶数小節だけ3拍目が二打になる。',[...straight(),hit(6.5,'kick',85),hit(14.5,'kick',85)]);
  add(F,'四小節目のフィル','最後の一小節だけハットを間引き、終盤の十六分スネアを段階的に強めて頭へ戻る。','4小節目3拍目からロール。',[...straight().filter(h=>h.beat<14||h.drum==='kick'),...Array.from({length:8},(_,i)=>hit(14+i*.25,'snare',47+i*9))]);
  add(F,'受け渡すドラムの層','1小節目はキック、2小節目からスネア、3小節目からハットを入れる。最後の一小節で三層を揃える。','四小節の早い段階から空白を使う。',straight().filter(h=>h.drum==='kick'||(h.drum==='snare'?h.beat>=4:h.beat>=8)));
  add(F,'リムの三拍周期','4/4の基準パターン上で、リムが3拍ごとに鳴る。リムの位置が小節線をまたいで循環する。','最初の4小節で1拍目、4拍目、3拍目、2拍目へ移動。',[...straight(),...[0,3,6,9,12,15].map(n=>hit(n,'rim',80))]);
  add(F,'折り返しの逆アクセント','前半二小節を表の強いハットで進め、後半二小節だけ強弱を反転する。同じノート配置に長いフレーズを与える。','3小節目の頭から裏の高音が勝つ。',straight().map(h=>h.drum==='hat'&&h.beat>=8?{...h,vel:Number.isInteger(h.beat)?49:89}:h));
  return result;
})();
