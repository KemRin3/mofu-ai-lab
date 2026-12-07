(()=>{
const recipes=[
 ['回廊の奥の夜明け','口','活字回廊をくぐる','文字のふところへ突入','字間から夜明けを開く','iris','カメラが語の柱を抜け、字の内側を境に朝の水平線へ出る。','Fly through pillars of lettering and through a counter that opens onto dawn.'],
 ['墨の身体、足跡の歌','歩く','字粒から人物像','活字の路地を歩く','文字が歩幅を記録する','dissolve','粒でできたシルエットが路地へ入り、一歩ごとに活字を残す。','Glyph particles assemble into a walker who leaves a trail of typography.'],
 ['ドロップで崩れる活字街','落下','活字の都市模型','押し出し側面の伸長','紙片の落層','bars','模型の街を巨大な厚みへ切り替え、最後の小節に向けて字の層を落とす。','A city of extruded lettering breaks into falling paper strata on the drop.'],
 ['影が先に曲がる街角','街角','壁を伝う投影影','角をまたぐ壁面字幕','側走パララックス','wipe','先行する影が壁の角を示し、字幕を受け渡すと街が横へ流れ出す。','A shadow leads the title around a corner before the street slides past in parallax.'],
 ['助走から砕ける見出し','衝突','活字の路地を歩く','手の衝突で活字破砕','破片が次景のタイルになる','bars','歩いてきた人影が字面に触れ、その破片を次の場面のタイルに渡す。','A walker strikes the headline and its fragments tile the next scene.'],
 ['静かな一行から都市へ','余白','焦点送り','文章の大字集約','活字の都市模型','zoom','焦点が合った語へ文章が集まり、その大字が街区の単位になる。','A quiet line resolves, gathers into a monumental glyph and becomes an urban grid.'],
 ['舞台袖からの独白','記憶','背中から開く字幕','人影の中だけ歌詞が流れる','縁だけの逆光','dissolve','背後の言葉を人影の内部へ移し、最後はその輪郭だけを残す。','Words emerge behind the figure and flow inside its silhouette before fading to rim light.'],
 ['水面に沈むネオン街','青の街','街の窓を一字ずつ点灯','ネオン管の通電','水面で砕ける反射字幕','wipe','窓の点灯を字の通電へつなぎ、同じ光の色を水面の断片へ送る。','Lit windows become neon letters that fragment in the reflection on water.'],
 ['文字の地殻が開く','地層','地層断面の文章','氷の亀裂成長','字間から夜明けを開く','iris','横方向に積もった文章を割り、朝の景色まで亀裂を広げる。','Layers of text crack like ice and split apart to reveal the dawn.'],
 ['風がページを織り直す','風の音','蛇腹ポスターの展開','裂けた布文字のはためき','渦からの再集合','bars','開いたページの折り目を布の裂け目に引き継ぎ、巻いた字粒を一語へ戻す。','Accordion folds open into torn cloth lettering and a vortex gathers its fibers back into a word.'],
 ['無音へ向かう発光列','余韻','ネオン管の通電','光跡で読む長時間露光','光量の残留','dissolve','点灯した字が軌跡を描いた後、打音が消えた最後の区間に残光だけを置く。','Energized lettering draws trails and leaves a silent afterglow.'],
 ['縦書きから地下ホームへ','地下鉄','縦組みクレーン下降','文字階段の昇段','活字の開閉扉','wipe','縦組みの列に沿って下降し、段に見立てた文字を通って扉を開く。','Descend along vertical type, cross lettering shaped into steps and open the glyph doors.']
];
for(const [name,text,...spec] of recipes){const [a,b,c,transition,note,en]=spec,parts=[a,b,c].map(n=>techniques.find(x=>x.name===n));if(parts.some(x=>!x))throw Error('不明な構成技法 '+name);const music=name.startsWith('ドロップ')||name.startsWith('無音');register({name,text,cat:'複合演出',note,use:'MV・OPのシーン接続',positive:'A composed title frame with '+en,movie:en,parts,music,score:i=>name.startsWith('無音')&&i>=21?null:name.startsWith('ドロップ')&&i===21?{freq:64,level:.98,len:.38}:defaultScore(i),timeline:'0–30%　'+a+'　→　30–65%　'+b+'　→　65–100%　'+c,draw(g,p){composeType(parts,transition,g,p)}})}
})();
