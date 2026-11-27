// Original, dependency-free SVG recipes. No raster assets or external resources.
export const categories = [
  ['01','グラデーション','Gradients'],['02','金属','Metals'],['03','ガラス・宝石','Glass & gems'],
  ['04','光学・特殊素材','Optical materials'],['05','表面テクスチャ','Surface textures'],
  ['06','立体造形','Dimensional form'],['07','光・発光','Light & emission'],
  ['08','装飾フレーム','Ornamental frames'],['09','タイポグラフィ加工','Typography'],['10','複合質感','Compositions']
];
export const recipes=[];
function add(cat,slug,ja,en,kind,colors,desc,tech,opts={}) {
  const index=recipes.filter(r=>r.cat===cat).length+1;
  recipes.push({id:`${cat}-${String(index).padStart(2,'0')}-${slug}`,cat,ja,en,kind,colors,desc,tech,...opts});
}
add('01','linear','線形グラデーション','Linear gradient','linear',['#38306b','#b48bde','#f4bdaf'],'斜めの色面で、同じ形に温度と方向を与える。','linearGradient / stop / gradientTransform');
add('01','radial','放射状グラデーション','Radial gradient','radial',['#653c58','#e5a063','#fff3d2'],'光源を中心からずらし、柔らかな曲面を作る。','radialGradient / cx・cy・fx / stop');
add('01','layered','多層グラデーション','Layered gradients','layered',['#163c60','#559e9b','#f9d0a0'],'深い青緑に琥珀の反射を重ねた、奥行きのある配色。','linearGradient + radialGradient / clipPath / opacity');
add('01','mesh','メッシュ風','Mesh-like color field','mesh',['#1c154a','#cc67b3','#5fe5d1'],'複数の柔らかな色場を重ね、面の中で色が溶け合う。','複数radialGradient / feGaussianBlur / clipPath',{note:'ネイティブのメッシュグラデーションではなく、色場の重ね合わせ。'});
add('01','multicolor','多色混合','Multicolor blend','multicolor',['#ec845b','#c375cc','#75c7df'],'サンセットの暖色から冷色へ、五色を横断する。','多段stop / linearGradient / 半透明の放射光');

const gold=['#624021','#c59950','#fff0b7'];
const silver=['#3e4a59','#a5b8ca','#f4fcff'];
add('02','gold','ゴールド','Polished gold','metal',gold,'暗い琥珀、細い白反射、温かな中間色で磨いた金を描く。','多段linearGradient / エッジ反射 / 鏡面反射帯',{motion:'sweep'});
add('02','silver','シルバー','Sterling silver','metal',silver,'青みの影と冷たい白反射で、ゴールドと同じ造形を銀へ。','多段linearGradient / 冷色陰影 / ハイライト',{motion:'sweep'});
add('02','chrome','クローム','Mirror chrome','chrome',['#080c16','#92b5d4','#ffffff'],'地平線のような急な明暗の切り替えで鏡面を示す。','高コントラストstop / 疑似環境反射 / 微小ハイライト',{motion:'sweep',note:'実景の映り込みではなく、帯状グラデーションによる疑似環境反射。'});
add('02','bronze','ブロンズ','Aged bronze','bronze',['#3f2925','#b56c3e','#f5cf83'],'褐色の金属に青緑の薄い酸化斑を加える。','多段gradient / fractalNoise / 酸化色の重ね合わせ');
add('02','titanium','チタン','Heat-colored titanium','titanium',['#22324e','#9e6fc3','#f8c899'],'焼き色の紫・青・金が境界で変わる金属表現。','多段gradient / 干渉色の疑似配色 / 反射帯',{motion:'hue'});
add('02','hairline','ヘアライン加工','Brushed metal','brushed',silver,'一定方向の微細な筋に、幅広い反射を重ねる。','pattern / 細線 / 異方性を模した明暗帯',{motion:'sweep'});
add('02','mirror','鏡面加工','Mirror finish','mirror',['#111d32','#7688a0','#faffff'],'黒い面に白いスタジオライトが鋭く映り込む。','不連続stop / clipPath / 白い反射パネル',{motion:'sweep'});
add('02','gold-leaf','金箔','Gold leaf','foil',gold,'箔の継ぎ目と細かな皺を、不規則な多角形で表現。','seed固定の多角形 / gradient / grain / 細線');
add('02','silver-leaf','銀箔','Silver leaf','foil',silver,'冷たい銀の箔片が、異なる角度で光を拾う。','多角形の明度差 / pattern / fractalNoise');

add('03','clear','透明ガラス','Clear glass','glass',['#8cbccb','#c9e8ec','#ffffff'],'背面の格子が透け、輪郭と反射だけが強く残る。','半透明fill / 背景格子 / 輪郭 / 反射帯',{note:'背面の格子は変形しない。実際の屈折や厚みの計算は行わない。'});
add('03','frosted','曇りガラス','Frosted glass','frosted',['#738c9d','#c8d6df','#ffffff'],'ぼかした背面と微細な粒子で、光を拡散する面を作る。','同じ背景をclip内で複製・blur / grain / 半透明白',{note:'任意の背面を自動でぼかす機能ではなく、複製した背景による疑似表現。'});
add('03','tinted','色付きガラス','Tinted glass','glass',['#195e66','#43b9b6','#c1fff1'],'厚みを感じる青緑の縁と、透ける中心の対比。','半透明gradient / 二重の輪郭 / 背景透過',{tint:true});
add('03','crystal','クリスタル','Cut crystal','crystal',['#5b86b1','#b5e2f0','#fbffff'],'研磨面ごとに明度を変え、鋭い稜線を立てる。','三角形ファセット / clipPath / 細い稜線');
add('03','diamond','ダイヤモンド','Diamond brilliance','diamond',['#7e9fc4','#e6f6ff','#ffffff'],'高コントラストのカット面と小さな虹色の光。','放射ファセット / 白黒の面差 / 色分散の差し色',{motion:'sparkle'});
add('03','internal','宝石の内部反射','Gem internal reflections','gem',['#1c103c','#8640be','#f9b6ff'],'紫水晶の内部に多重の反射面と深い吸収色を描く。','多層ファセット / 半透明ポリゴン / 中心の放射光',{motion:'sparkle'});
add('03','dispersion','屈折・光分散','Refraction & dispersion','dispersion',['#143a60','#b5f1ff','#ffffff'],'プリズム面の境界から、赤・緑・青の光を分離する。','三角ファセット / RGBのずれ / spectrum gradient',{note:'レイトレーシングや波長別の屈折率計算を行わない疑似表現。'});

add('04','polarized','偏光','Polarized color','polarized',['#113b43','#42d7ba','#c67cf2'],'面の中でシアンと紫が入れ替わる偏光フィルム風。','多段gradient / 色の重ね合わせ / CSS色変化',{motion:'hue'});
add('04','hologram','ホログラム','Holographic foil','hologram',['#7f83b7','#9ce8de','#f3b1de'],'虹色の帯に細かな回折線を重ねたホログラム箔。','spectrum gradient / 干渉線pattern / 反射走査',{motion:'sweep'});
add('04','iridescence','イリデッセンス','Iridescent pearl','pearl',['#5c7899','#e3d7ea','#faffdf'],'乳白色の面に、薄いピンクと緑の干渉色が浮かぶ。','radialGradient / 淡色の層 / 輪郭光',{motion:'hue'});
add('04','aurora','オーロラ','Aurora veil','aurora',['#071b36','#3ce4af','#b77bff'],'折り重なる発光カーテンを、柔らかな曲線で描く。','曲線stroke / gradient / blur / CSS移動',{motion:'drift'});
add('04','neon','ネオン','Neon tube','neon',['#133142','#55e6e7','#eaffff'],'発光する輪郭と細い白芯を、暗い面から浮かせる。','多重stroke / feGaussianBlur / 白い発光芯',{motion:'pulse'});
add('04','plasma','プラズマ','Plasma filaments','plasma',['#140b39','#9f5bff','#ff8be7'],'紫の発光フィラメントが面の内部を流れる。','曲線path / turbulence+displacement / bloom',{motion:'pulse'});
add('04','enamel','エナメル','Gloss enamel','enamel',['#4c1327','#bb3554','#ffd5cb'],'深い赤の塗膜に、厚みのある白い窓反射を重ねる。','radialGradient / クリップした反射面 / 内縁');
add('04','liquid','液体金属','Liquid metal','liquid',['#151b30','#97b1cb','#ffffff'],'流れる反射帯を歪ませ、粘性のある金属に見せる。','turbulence / feDisplacementMap / 多段gradient',{motion:'sweep',note:'流体シミュレーションではなく、固定ノイズによる反射面の歪み。'});

add('05','washi','和紙','Japanese washi','washi',['#a79a7b','#e4d5ae','#fff4d5'],'繊維の長短と薄い斑を組み合わせた温かな紙肌。','長短の繊維path / fractalNoise / 不透明度');
add('05','fabric','布地','Woven fabric','fabric',['#1c3e4a','#4a7f88','#a9c7b9'],'縦糸と横糸の交差を、一定周期の織りとして描く。','二方向pattern / 交差部の明度 / 微粒子');
add('05','silk','シルク','Silk satin','silk',['#2f204d','#a074a7','#f4cce1'],'長く柔らかい明暗の襞が流れるサテン。','反復する曲線帯 / gradient / 細かな繊維',{motion:'sweep'});
add('05','velvet','ベルベット','Velvet pile','velvet',['#140d27','#49315c','#a179a3'],'中央は深く沈み、縁だけが起毛の光を拾う。','暗いradialGradient / grain / リムの淡い光');
add('05','leather','革','Grained leather','leather',['#291a19','#704735','#bd8f64'],'細かな皺と、縫い目の入ったブラウンレザー。','turbulence / 疑似凹凸 / 破線のステッチ');
add('05','wood','木目','Walnut grain','wood',['#2f1a15','#8c5934','#d4a66c'],'流れる木目に濃淡を重ねたウォールナット。','曲線pattern / 異方性noise / gradient');
add('05','stone','石材','Veined marble','stone',['#23343e','#8facae','#e1e4d6'],'青灰色の石に、不規則な白い鉱脈を走らせる。','固定seedの鉱脈path / grain / gradient');
add('05','grain','ノイズ・粒状感','Film grain','grain',['#162a42','#5c7792','#b3c9d5'],'滑らかな階調に微粒子を重ね、均一すぎる面を崩す。','feTurbulence / feColorMatrix / composite');
add('05','scratches','微細な傷','Micro scratches','scratches',silver,'角度と長さの違う細い傷が、鏡面の光を遮る。','固定seedの短線 / clipPath / 明暗二重線');

add('06','bevel','ベベル','Machined bevel','bevel',gold,'面の内側と縁で光の向きを変え、切削面を見せる。','多層stroke / 明暗の縁 / gradient');
add('06','extrude','エクストルージョン','Extrusion','extrude',['#102e4a','#3a80a3','#c0e8ed'],'斜め後ろへ積み重ねた側面を持つ、厚い立体。','useの段階的offset / 側面色 / 表面gradient');
add('06','emboss','エンボス','Emboss','emboss',['#283b4d','#52677b','#93aabd'],'同じ材質の面から、形が浅く盛り上がる。','反対方向の明暗offset / feDropShadow / 同系色');
add('06','deboss','デボス','Deboss','deboss',['#192c3e','#42576b','#8ca8bd'],'暗い上縁と明るい下縁で、押し込んだ形を描く。','反転した縁の陰影 / 背面plate / 内側の暗部');
add('06','inner','インナーシャドウ','Inner shadow','inner',['#202544','#617597','#b9d5e7'],'形の内側に影を閉じ込め、容器のような深さを作る。','SourceAlpha / blur / offset / feComposite out');
add('06','layers','多層構造','Layered construction','layers',['#102c42','#3b8c94','#e1c489'],'異なる厚みと色の縁を積み、製品の断面に見せる。','offset use / 多層stroke / 表面gradient');
add('06','curved','曲面陰影','Curved shading','curved',['#0b3145','#42a8b1','#e2fff3'],'点光源に照らされた球面のような、連続した陰影。','radialGradient / 接地影 / スペキュラー',{note:'法線や照明を計算した3Dではなく、固定された2D陰影。'});
add('06','relief','浮き彫り','Bas relief','relief',['#3f4138','#92917b','#ece5ba'],'浅い彫刻を斜光で照らした、乾いた石のレリーフ。','feDiffuseLighting / distantLight / grain',{note:'SVGのアルファを高さとして扱う簡易照明。任意の3Dメッシュの浮き彫りではない。'});

add('07','rim','リムライト','Rim light','rim',['#0b1a31','#3788ba','#9cf5ff'],'暗い物体の外周だけに、青白い逆光が回る。','stroke / blur / 明暗の方向差');
add('07','bloom','ブルーム','Optical bloom','bloom',['#2a2541','#efaf79','#fff6ca'],'明るい面の周囲へ、大きく柔らかい光が漏れる。','feGaussianBlur / feMerge / 高輝度面',{motion:'pulse'});
add('07','glow','グロー','Colored glow','glow',['#2b1650','#b174f1','#f4d1ff'],'発光色を保ったハローと、明瞭な中心面。','二段blur / feMerge / color',{motion:'pulse'});
add('07','specular','スペキュラーハイライト','Specular highlight','specular',['#173a4d','#418ca3','#e6ffff'],'小さな強い白反射と、暗い周辺の対比。','radialGradient / 楕円ハイライト / clipPath',{motion:'sweep'});
add('07','reflection','光沢反射','Gloss reflection','enamel',['#102c4b','#2478a4','#b7eeff'],'窓のように広い反射面で、コーティングの艶を表す。','半透明の曲面path / 表面gradient',{motion:'sweep'});
add('07','caustics','コースティクス','Water caustics','caustics',['#06334a','#218b9e','#c0fff0'],'水面を通った光の網を、曲線の明暗で描く。','曲線格子 / blur / turbulence displacement',{motion:'drift',note:'光線の集光計算ではなく、変形した発光曲線による疑似表現。'});
add('07','diffraction','回折光','Diffraction star','diffraction',['#21394b','#9edce8','#ffffff'],'鋭い光条と虹の輪が、輝点から広がる。','細い放射path / spectrum stroke / blur',{motion:'sparkle',note:'波動光学に基づく回折計算ではない、星状光条のデザイン。'});
add('07','aberration','色収差','Chromatic aberration','aberration',['#122840','#a6c9df','#ffffff'],'輪郭の赤とシアンをずらし、レンズ由来の色にじみを模す。','RGB色のoffset use / 半透明合成',{note:'RGBを別々の位置に描く疑似表現。レンズの収差計算ではない。'});

for(const [slug,ja,en,kind,desc,tech] of [
 ['metal','金属装飾','Gilded ornament','metal-frame','彫金の縁と宝石留めを持つ、重厚な金の額装。','多重rect / 金属gradient / 鋲 / 宝石'],
 ['carved','彫刻装飾','Carved ornament','carved-frame','曲線を連続させた植物文様を、明暗二重線で彫る。','曲線反復 / 明暗offset / 多重border'],
 ['deco','アールデコ','Art Deco','deco-frame','放射線と段状の角を組み合わせた幾何装飾。','直線反復 / 対称変換 / 金属gradient'],
 ['nouveau','アールヌーヴォー','Art Nouveau','nouveau-frame','長くしなる茎と葉が、左右で対称に伸びる。','Bezier曲線 / 葉のpath / 対称変換'],
 ['gothic','ゴシック','Gothic tracery','gothic-frame','尖頭アーチと透かしのロゼットで構成する。','尖頭アーチ / 円形トレーサリー / 多層stroke'],
 ['japanese','和風装飾','Japanese ornament','japanese-frame','七宝と組子の幾何を、朱と金の細い線でまとめる。','七宝pattern / 格子 / 金属gradient'],
 ['scifi','SF・メカニカル','Mechanical HUD','scifi-frame','欠けた角、目盛り、発光する端子を持つ機構的な枠。','折線path / dash / ticks / glow'],
 ['layered','多層フレーム','Layered frame','layered-frame','外枠、スペーサー、内縁をずらし、厚みを作る。','offset / 多層rect / 陰影 / ベベル']
]) add('08',slug,ja,en,kind,gold,desc,tech,{frame:true,motion:kind==='scifi-frame'?'pulse':undefined});

for(const [slug,ja,en,kind,colors,desc,motion] of [
 ['tactical','サイバー：照準HUD','Tactical targeting HUD','tactical',['#061a27','#31adc5','#a4f6f4'],'回転する照準環、方位目盛り、分割コーナーで構成する戦術ディスプレイ。','pulse'],
 ['circuit','サイバー：回路基板','Circuit interface','circuit',['#081c1b','#48b797','#b6f1cc'],'回路の配線、接点、IC風の端子を周辺に集めたインターフェース。','pulse'],
 ['hazard','サイバー：警告パネル','Hazard containment','hazard',['#20170d','#e89935','#ffe0a0'],'黒黄の警告帯、装甲の角、赤い状態灯を備えた警告パネル。','pulse'],
 ['holo','サイバー：ホログラム窓','Holographic window','holo',['#12132f','#9e84ef','#e4ceff'],'半透明の面、RGBにじみ、横走査光を持つ浮遊ウィンドウ。','sweep'],
 ['mecha','サイバー：メカ装甲','Mecha armor bezel','mecha',['#141c28','#70849d','#daebf8'],'段差のある金属板、留め具、埋め込んだ青い光で重さを作る。','pulse'],
 ['neural','サイバー：神経ネットワーク','Neural lattice','neural',['#0c1529','#5687dc','#b4d7ff'],'ノードの連結と六角セルが、外周を取り囲むネットワーク枠。','pulse'],
 ['broadcast','サイバー：配信オーバーレイ','Broadcast overlay','broadcast',['#211027','#d34c9a','#ffc8e2'],'映像の中央を広く開け、上下のネームプレートと状態表示を配置。','pulse'],
 ['terminal','サイバー：ターミナル','Monochrome terminal','terminal',['#101d17','#8ac88f','#dbf4c2'],'単色の精密な目盛り、角括弧、細いデータ列を持つ端末風の枠。','pulse']
]) add('08',slug,ja,en,kind,colors,desc,'SVG path / 分割コーナー / 線・目盛り / 状態灯 / CSS animation',{
  frame:true,cyber:true,motion,
  note:'映像・イラスト用の装飾フレーム。数値や状態表示はデザイン用の架空表示です。「透過枠SVG」は背景と中央の見本文字を除いた重ね合わせ用。CSSによる光と線の動きで、実際のUI機能や計測機能はありません。'
});

for(const [slug,ja,en,kind,colors,desc,tech,motion] of [
 ['metal','金属文字','Metal lettering','metal',gold,'太いセリフ文字に、磨いた金の反射を通す。','text / 多段gradient / 縁の反射','sweep'],
 ['glass','ガラス文字','Glass lettering','glass',silver,'透明な文字の内側に背景を透かし、輪郭を光らせる。','text / 半透明fill / 白い縁',undefined],
 ['extruded','立体文字','Extruded lettering','extrude',['#27305e','#778ad1','#e2eaff'],'文字を斜め後ろに積み、長い側面と厚みを持たせる。','offset text / gradient / shadow',undefined],
 ['neon','ネオン文字','Neon lettering','neon',['#29123d','#ed7aca','#fff3fc'],'輪郭を発光管として扱った、読めるネオンサイン。','多重stroke / blur / 白い芯','pulse'],
 ['foil','箔押し文字','Foil stamped lettering','foil',gold,'暗い紙肌の上に、不規則な金箔の文字を押す。','text clip / 箔片 / grain / 凹凸の縁',undefined],
 ['engraved','彫刻文字','Engraved lettering','deboss',['#29363f','#5e747e','#b0c5c5'],'上縁の影と下縁の光で、金属板に彫り込んだ文字へ。','text / offset / inner shadow',undefined],
 ['outlines','多層アウトライン','Layered outlines','outlines',['#172d45','#7ccacb','#f6d798'],'三色の輪郭を重ね、ライブタイトル向けの存在感を作る。','複数stroke / paint-order / offset',undefined],
 ['gradient','グラデーション文字','Gradient lettering','multicolor',['#fbac77','#c58ad3','#77cfdf'],'暖色から寒色へ連続する、鮮やかな文字面。','text / 多段gradient / 細い輪郭',undefined]
]) add('09',slug,ja,en,kind,colors,desc,tech,{type:true,motion});

add('10','celestial','天球儀のタイトルカード','Celestial title card','celestial',gold,'金属フレーム、天球儀、箔文字、粒子を統合した映像用タイトル。','gold + engraved orbits + foil text + starfield',{scene:true,motion:'sweep'});
add('10','jewel','宝石の紋章','Jewel insignia','jewel-scene',['#142e47','#72cece','#f4e4ad'],'金の台座に青緑の宝石を留めた、完成形のエンブレム。','facets + gold bezel + specular + radial shadow',{scene:true,motion:'sparkle'});
add('10','nocturne','ネオンの夜景ロゴ','Neon nocturne','neon-scene',['#1a2045','#75d5ed','#eab4f6'],'ガラスのプレート、色光、ネオン文字を重ねた夜のロゴ。','glass + neon text + bloom + chromatic accents',{scene:true,motion:'pulse'});
add('10','silk','シルクと箔の招待状','Silk & foil invitation','silk-scene',['#30213d','#aa8b9f','#f6dba3'],'柔らかなシルクを背景に、金箔と細い装飾を合わせる。','silk folds + gold leaf + fine ornament',{scene:true,motion:'sweep'});
add('10','relic','石とブロンズの遺物','Bronze & stone relic','relic-scene',['#253b3c','#8c6950','#e7c28b'],'酸化したブロンズの浮き彫りを、石の枠に収める。','stone veins + patina + relief + framing',{scene:true});
add('10','aurora','オーロラのエンドカード','Aurora end card','aurora-scene',['#102b43','#68e4be','#c5adf5'],'偏光のリングと発光カーテンで構成する、余韻のある終幕。','aurora paths + iridescent ring + glass type',{scene:true,motion:'drift'});

for(const [cat,slug,ja,en,kind,colors,desc,tech] of [
 ['07','anamorphic','アナモルフィック光条','Anamorphic light streak','streak',['#06172b','#419cc6','#d9f6ff'],'横長の細い光条と青い反射像。タイトルが立つ瞬間のアクセントに。','linearGradient / 多層の細い光 / blur'],
 ['07','godrays','斜光・ゴッドレイ','Volumetric rays','rays',['#151d28','#b2a17d','#fff2c8'],'上方から斜めに差す柔らかな光の束。暗い画面の奥行き作りに。','gradient / 半透明polygon / blur'],
 ['07','bokeh','玉ボケ','Defocused bokeh','bokeh',['#17162d','#ae7cbb','#fce8ca'],'大小とピントの違う淡い光球。背景に足す浮遊感。','radialGradient / 薄い輪郭 / 大小のcircle'],
 ['07','dust','浮遊する光塵','Floating light dust','dust',['#111b27','#c3ae7b','#fff1c4'],'細かな光の粒がゆっくり浮かぶ。静かな場面や余韻に。','固定seed粒子 / CSS translate / opacity'],
 ['07','lensflare','レンズフレア','Lens ghost flare','flare',['#0d1929','#79b6d3','#ffe2ad'],'主光源、虹の輪、六角形のゴーストを一直線に配置。','spectrum stroke / radialGradient / 多角形'],
 ['07','trails','光の軌跡','Ribbon light trails','trails',['#10152b','#8f9ee7','#d7fcf0'],'複数の光線が弧を描いて流れ、画面の視線を誘導する。','Bezier / stroke-dasharray / dashoffset / glow'],
 ['08','orbit','オービタル・モーション枠','Orbital motion frame','orbit',['#101b2b','#64b4c2','#d1f0dc'],'回転速度の違う環と目盛り。ロゴや人物の背面に敷く装飾。','分割circle / 回転 / ticks'],
 ['08','equalizer','スペクトラム装飾枠','Spectrum border','equalizer',['#17132c','#b085dc','#f4cce8'],'上下のバーがリズムを作る、MV向けの装飾枠。','rect / CSS scaleY / 位相差'],
 ['10','shutter','斜めシャッター転換','Diagonal shutter wipe','shutter',['#101d2d','#5cbbbf','#dfedc9'],'斜めのパネルが順番に画面を覆って戻る、場面転換用の素材。','polygon / 時差translate / 全画面被覆'],
 ['10','liquid-reveal','有機的なリビール','Organic reveal wipe','reveal',['#18152d','#a784c2','#efd4d4'],'丸みのある不規則な波が画面を通過する、柔らかな転換素材。','Bezier / translate / 二重の境界'],
 ['10','halftone','ハーフトーン転換','Halftone transition','halftone',['#0c1c29','#61b6ae','#dbebc1'],'点が列ごとに広がり、画面を覆って収束するグラフィック転換。','circle配列 / 時差scale / transform-box'],
 ['10','speedlines','放射スピードライン','Radial impact lines','speedlines',['#15172a','#ab8dce','#f4e7e2'],'中央を開けた放射線が、曲のアタックや文字の登場を強める。','放射polygon / 位相差opacity / 中央の余白']
]) add(cat,slug,ja,en,kind,colors,'制作素材：'+desc,tech,{production:true,overlayAsset:true,motion:'pulse',
 note:kind==='equalizer'?'バーは音声解析ではなく、CSSで作った周期的な動きです。実音に同期させる場合はアニメーションを制作側で制御してください。':
 ['shutter','reveal','halftone'].includes(kind)?'場面転換用のループ見本。透過素材SVGは画面を覆う部分だけを含みます。前後の映像切り替えは含まないため、被覆するタイミングで制作側の映像を切り替えてください。静止プレビューは形を確認するための一時点です。':
 'SVGで描く二次元の疑似光学・装飾表現です。透過素材SVGは背景・見本文字を除いた合成用。実際のレンズ、空間中の光散乱、音声解析や3Dシミュレーションは行いません。'});
