const effects = [
 {
  "id": "FX001",
  "family": "light",
  "mode": 0,
  "cat": "光・発光",
  "name": "ブルーム",
  "note": "明るい窓と月だけが周囲に光をにじませる。",
  "still": "Soft bloom spilling from bright windows and the lunar disc",
  "movie": "Highlights swell beyond their edges, then settle back inside the bright shapes.",
  "use": "夜景・逆光・タイトルの出現",
  "effect": "発光源の読みやすさを保ち、明暗差を視線誘導に使う。",
  "tags": [
   "光・発光",
   "light",
   "bloom",
   "spilling",
   "bright",
   "windows",
   "lunar"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX002",
  "family": "light",
  "mode": 1,
  "cat": "光・発光",
  "name": "リムライト",
  "note": "人物の輪郭に細い逆光が回る。",
  "still": "A thin luminous rim tracing the silhouette",
  "movie": "Light travels around the outside contour and fades behind the advancing edge.",
  "use": "夜景・逆光・タイトルの出現",
  "effect": "発光源の読みやすさを保ち、明暗差を視線誘導に使う。",
  "tags": [
   "光・発光",
   "light",
   "luminous",
   "tracing",
   "silhouette"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX003",
  "family": "light",
  "mode": 2,
  "cat": "光・発光",
  "name": "薄明光線",
  "note": "開口部から光の帯が扇状に落ちる。",
  "still": "Separated shafts of light fanning through openings",
  "movie": "Shafts spread from one high opening as gaps in the light drift across the floor.",
  "use": "夜景・逆光・タイトルの出現",
  "effect": "発光源の読みやすさを保ち、明暗差を視線誘導に使う。",
  "tags": [
   "光・発光",
   "light",
   "separated",
   "shafts",
   "light",
   "fanning",
   "through"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX004",
  "family": "light",
  "mode": 3,
  "cat": "光・発光",
  "name": "アナモフィック光条",
  "note": "光点を中心に横へ細い帯が伸びる。",
  "still": "A narrow horizontal anamorphic streak crossing a bright source",
  "movie": "A pinpoint flares and stretches sideways into a thin streak before contracting.",
  "use": "夜景・逆光・タイトルの出現",
  "effect": "発光源の読みやすさを保ち、明暗差を視線誘導に使う。",
  "tags": [
   "光・発光",
   "light",
   "narrow",
   "horizontal",
   "anamorphic",
   "streak",
   "crossing"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX005",
  "family": "light",
  "mode": 4,
  "cat": "光・発光",
  "name": "表面伝播",
  "note": "線が結晶の稜線を順に点灯させる。",
  "still": "A luminous front threading the edges of a faceted crystal",
  "movie": "One edge lights up, branches into adjoining edges and leaves an afterglow.",
  "use": "夜景・逆光・タイトルの出現",
  "effect": "発光源の読みやすさを保ち、明暗差を視線誘導に使う。",
  "tags": [
   "光・発光",
   "light",
   "luminous",
   "front",
   "threading",
   "edges",
   "faceted"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX006",
  "family": "light",
  "mode": 5,
  "cat": "光・発光",
  "name": "光輪コロナ",
  "note": "欠けた輪の外縁に放射状の光が立つ。",
  "still": "A bright broken corona with radial filaments",
  "movie": "Filaments rise around the rim, flare outward and recede into the ring.",
  "use": "夜景・逆光・タイトルの出現",
  "effect": "発光源の読みやすさを保ち、明暗差を視線誘導に使う。",
  "tags": [
   "光・発光",
   "light",
   "bright",
   "broken",
   "corona",
   "radial",
   "filaments"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX007",
  "family": "light",
  "mode": 6,
  "cat": "光・発光",
  "name": "掃引グリント",
  "note": "斜めの反射帯が結晶の面を横切る。",
  "still": "A diagonal specular glint confined to crystal facets",
  "movie": "A narrow reflection sweeps across successive faces and vanishes at the edge.",
  "use": "夜景・逆光・タイトルの出現",
  "effect": "発光源の読みやすさを保ち、明暗差を視線誘導に使う。",
  "tags": [
   "光・発光",
   "light",
   "diagonal",
   "specular",
   "glint",
   "confined",
   "crystal"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX008",
  "family": "lens",
  "mode": 0,
  "cat": "レンズ効果",
  "name": "ゴーストフレア",
  "note": "光源と画面中心を結ぶ軸上に反射像が並ぶ。",
  "still": "Translucent aperture ghosts aligned opposite a bright source",
  "movie": "The source drifts and a chain of internal reflections slides along the opposing axis.",
  "use": "主観描写・商品カット・場面の導入",
  "effect": "光学系を通した見え方で、焦点や視界の変化を伝える。",
  "tags": [
   "レンズ効果",
   "lens",
   "translucent",
   "aperture",
   "ghosts",
   "aligned",
   "opposite"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX009",
  "family": "lens",
  "mode": 1,
  "cat": "レンズ効果",
  "name": "周辺色収差",
  "note": "中心を保ち、周辺の輪郭ほど色がずれる。",
  "still": "Radial chromatic fringes increasing toward the frame edges",
  "movie": "Color channels part along the radii and converge again at the frame center.",
  "use": "主観描写・商品カット・場面の導入",
  "effect": "光学系を通した見え方で、焦点や視界の変化を伝える。",
  "tags": [
   "レンズ効果",
   "lens",
   "radial",
   "chromatic",
   "fringes",
   "increasing",
   "toward"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX010",
  "family": "lens",
  "mode": 2,
  "cat": "レンズ効果",
  "name": "樽型歪曲",
  "note": "外周へ向かう直線が弧状に膨らむ。",
  "still": "Barrel distortion bowing straight architectural lines",
  "movie": "The field balloons outward while the center stays anchored, then regains its straight lines.",
  "use": "主観描写・商品カット・場面の導入",
  "effect": "光学系を通した見え方で、焦点や視界の変化を伝える。",
  "tags": [
   "レンズ効果",
   "lens",
   "barrel",
   "distortion",
   "bowing",
   "straight",
   "architectural"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX011",
  "family": "lens",
  "mode": 3,
  "cat": "レンズ効果",
  "name": "絞り開閉",
  "note": "多角形の開口が周辺を隠して視野を絞る。",
  "still": "A polygonal iris framing a shrinking field of view",
  "movie": "The aperture blades close around the center and reopen to reveal the full scene.",
  "use": "主観描写・商品カット・場面の導入",
  "effect": "光学系を通した見え方で、焦点や視界の変化を伝える。",
  "tags": [
   "レンズ効果",
   "lens",
   "polygonal",
   "framing",
   "shrinking",
   "field"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX012",
  "family": "lens",
  "mode": 4,
  "cat": "レンズ効果",
  "name": "スプリットディオプター",
  "note": "斜めの境界を挟んで鮮明な面とぼけた面が分かれる。",
  "still": "A split focus field with a diagonal seam",
  "movie": "A diagonal focus boundary sweeps across the image, separating sharp detail from defocus.",
  "use": "主観描写・商品カット・場面の導入",
  "effect": "光学系を通した見え方で、焦点や視界の変化を伝える。",
  "tags": [
   "レンズ効果",
   "lens",
   "split",
   "focus",
   "field",
   "diagonal"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX013",
  "family": "lens",
  "mode": 5,
  "cat": "レンズ効果",
  "name": "玉ぼけ",
  "note": "光点が半透明の絞り像に広がる。",
  "still": "Layered translucent aperture discs around distant highlights",
  "movie": "Diffuse light discs widen from small highlights and overlap as focus drifts.",
  "use": "主観描写・商品カット・場面の導入",
  "effect": "光学系を通した見え方で、焦点や視界の変化を伝える。",
  "tags": [
   "レンズ効果",
   "lens",
   "layered",
   "translucent",
   "aperture",
   "discs",
   "around"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX014",
  "family": "lens",
  "mode": 6,
  "cat": "レンズ効果",
  "name": "水滴レンズ",
  "note": "個々の水滴に背景が拡大して映る。",
  "still": "Magnified inverted patches inside lens droplets",
  "movie": "Droplets creep downward, carrying displaced fragments of scenery within their rims.",
  "use": "主観描写・商品カット・場面の導入",
  "effect": "光学系を通した見え方で、焦点や視界の変化を伝える。",
  "tags": [
   "レンズ効果",
   "lens",
   "magnified",
   "inverted",
   "patches",
   "inside",
   "droplets"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX015",
  "family": "particles",
  "mode": 0,
  "cat": "粒子",
  "name": "放物火花",
  "note": "一点で弾けた線が重力で弧を描く。",
  "still": "Hot tapered sparks on ballistic arcs",
  "movie": "Sparks spring from one point, curve downward and cool as they fall.",
  "use": "消失・出現・動線の強調",
  "effect": "細かな運動を束ねて、発生源や流れの方向を読ませる。",
  "tags": [
   "粒子",
   "particles",
   "tapered",
   "sparks",
   "ballistic"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX016",
  "family": "particles",
  "mode": 1,
  "cat": "粒子",
  "name": "浮遊粉塵",
  "note": "異なる深さの小片がゆっくり漂う。",
  "still": "Fine suspended dust in layered depths",
  "movie": "Dust motes wander through a shallow draft and fade at different depths.",
  "use": "消失・出現・動線の強調",
  "effect": "細かな運動を束ねて、発生源や流れの方向を読ませる。",
  "tags": [
   "粒子",
   "particles",
   "suspended",
   "layered",
   "depths"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX017",
  "family": "particles",
  "mode": 2,
  "cat": "粒子",
  "name": "螺旋吸引",
  "note": "離れた粒が渦を巻きながら中心へ寄る。",
  "still": "Particles winding inward along spiral paths",
  "movie": "Loose particles spiral inward, tighten their orbits and disappear into a small core.",
  "use": "消失・出現・動線の強調",
  "effect": "細かな運動を束ねて、発生源や流れの方向を読ませる。",
  "tags": [
   "粒子",
   "particles",
   "particles",
   "winding",
   "inward",
   "along",
   "spiral"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX018",
  "family": "particles",
  "mode": 3,
  "cat": "粒子",
  "name": "表面剥離",
  "note": "人物の外縁から粒が風下へ剝がれる。",
  "still": "A silhouette shedding luminous grains from its edge",
  "movie": "Grains lift from the silhouette boundary and disperse downwind.",
  "use": "消失・出現・動線の強調",
  "effect": "細かな運動を束ねて、発生源や流れの方向を読ませる。",
  "tags": [
   "粒子",
   "particles",
   "silhouette",
   "shedding",
   "luminous",
   "grains"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX019",
  "family": "particles",
  "mode": 4,
  "cat": "粒子",
  "name": "粒子噴泉",
  "note": "上向きの噴流が頂点で広がり、落ちる。",
  "still": "A branching fountain of bright granular spray",
  "movie": "A narrow jet ascends, opens at its apex and returns in falling arcs.",
  "use": "消失・出現・動線の強調",
  "effect": "細かな運動を束ねて、発生源や流れの方向を読ませる。",
  "tags": [
   "粒子",
   "particles",
   "branching",
   "fountain",
   "bright",
   "granular",
   "spray"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX020",
  "family": "particles",
  "mode": 5,
  "cat": "粒子",
  "name": "軌跡の星屑",
  "note": "移動点が通った曲線に粒だけが残る。",
  "still": "Stardust marking the recent curve of a traveling point",
  "movie": "A bright point sweeps a curve, depositing grains that dim in travel order.",
  "use": "消失・出現・動線の強調",
  "effect": "細かな運動を束ねて、発生源や流れの方向を読ませる。",
  "tags": [
   "粒子",
   "particles",
   "stardust",
   "marking",
   "recent",
   "curve",
   "traveling"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX021",
  "family": "particles",
  "mode": 6,
  "cat": "粒子",
  "name": "粒子格子化",
  "note": "ランダムな粒が整列して面になる。",
  "still": "Scattered specks resolving into a regular lattice",
  "movie": "Scattered points slide onto grid intersections and briefly hold their alignment.",
  "use": "消失・出現・動線の強調",
  "effect": "細かな運動を束ねて、発生源や流れの方向を読ませる。",
  "tags": [
   "粒子",
   "particles",
   "scattered",
   "specks",
   "resolving",
   "regular",
   "lattice"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX022",
  "family": "energy",
  "mode": 0,
  "cat": "エネルギー",
  "name": "枝分かれ放電",
  "note": "主幹から細い枝が伸びる。",
  "still": "A forked discharge with a bright central channel",
  "movie": "A jagged channel connects two points, branches briefly and decays from its tips.",
  "use": "起動・詠唱・音のアタック",
  "effect": "光の進む経路と分岐で、力の起点と終点を示す。",
  "tags": [
   "エネルギー",
   "energy",
   "forked",
   "discharge",
   "bright",
   "central",
   "channel"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX023",
  "family": "energy",
  "mode": 1,
  "cat": "エネルギー",
  "name": "二極アーク",
  "note": "二つの極を結ぶ弧が何本も張り替わる。",
  "still": "Multiple bowed electric arcs stretched between two poles",
  "movie": "Several arcs bow between the poles and exchange their contact positions.",
  "use": "起動・詠唱・音のアタック",
  "effect": "光の進む経路と分岐で、力の起点と終点を示す。",
  "tags": [
   "エネルギー",
   "energy",
   "multiple",
   "bowed",
   "electric",
   "stretched",
   "between"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX024",
  "family": "energy",
  "mode": 2,
  "cat": "エネルギー",
  "name": "プラズマフィラメント",
  "note": "芯の周囲で糸状の流れが絡む。",
  "still": "Braided plasma filaments surrounding a luminous core",
  "movie": "Filaments twist around a shared axis and separate near the far end.",
  "use": "起動・詠唱・音のアタック",
  "effect": "光の進む経路と分岐で、力の起点と終点を示す。",
  "tags": [
   "エネルギー",
   "energy",
   "braided",
   "plasma",
   "filaments",
   "surrounding",
   "luminous"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX025",
  "family": "energy",
  "mode": 3,
  "cat": "エネルギー",
  "name": "パルス導線",
  "note": "折れ曲がった配線に短い光塊が走る。",
  "still": "A bright packet negotiating angular circuit traces",
  "movie": "Light packets follow the corners of the trace and split at a junction.",
  "use": "起動・詠唱・音のアタック",
  "effect": "光の進む経路と分岐で、力の起点と終点を示す。",
  "tags": [
   "エネルギー",
   "energy",
   "bright",
   "packet",
   "negotiating",
   "angular",
   "circuit"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX026",
  "family": "energy",
  "mode": 4,
  "cat": "エネルギー",
  "name": "収束ビーム",
  "note": "周辺から細い光が一つの焦点へ束ねられる。",
  "still": "Multiple rays converging on a single bright focus",
  "movie": "Rays from separated origins tighten into one focal point and flare there.",
  "use": "起動・詠唱・音のアタック",
  "effect": "光の進む経路と分岐で、力の起点と終点を示す。",
  "tags": [
   "エネルギー",
   "energy",
   "multiple",
   "converging",
   "single",
   "bright",
   "focus"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX027",
  "family": "energy",
  "mode": 5,
  "cat": "エネルギー",
  "name": "光刃スイープ",
  "note": "弧状の光面が薄い尾を残して回る。",
  "still": "A crescent energy sheet with a fading curved wake",
  "movie": "A luminous crescent sweeps around its pivot and its trailing arc dissolves.",
  "use": "起動・詠唱・音のアタック",
  "effect": "光の進む経路と分岐で、力の起点と終点を示す。",
  "tags": [
   "エネルギー",
   "energy",
   "crescent",
   "energy",
   "sheet",
   "fading",
   "curved"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX028",
  "family": "energy",
  "mode": 6,
  "cat": "エネルギー",
  "name": "磁束ループ",
  "note": "両極を結ぶ曲線の束に光が巡る。",
  "still": "Nested magnetic flux loops linking paired poles",
  "movie": "Pulses circulate through nested loops and return to the opposite pole.",
  "use": "起動・詠唱・音のアタック",
  "effect": "光の進む経路と分岐で、力の起点と終点を示す。",
  "tags": [
   "エネルギー",
   "energy",
   "nested",
   "magnetic",
   "loops",
   "linking",
   "paired"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX029",
  "family": "impact",
  "mode": 0,
  "cat": "衝撃",
  "name": "屈折衝撃波",
  "note": "輪が届いた場所だけ背景が外向きに押される。",
  "still": "An expanding annular distortion displacing the background",
  "movie": "A narrow shock front propagates outward, bends the scenery it crosses and leaves it restored.",
  "use": "着地・サビ頭・カットのアクセント",
  "effect": "急な解放と遅れて届く反応を、拍や着地のアクセントに使う。",
  "tags": [
   "衝撃",
   "impact",
   "expanding",
   "annular",
   "distortion",
   "displacing",
   "background"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX030",
  "family": "impact",
  "mode": 1,
  "cat": "衝撃",
  "name": "床面クレーター波",
  "note": "接地点から床の楕円波と小石が広がる。",
  "still": "Ground-hugging elliptical rings and ejected grit",
  "movie": "Contact sends a low wave across the floor and throws grit above its rim.",
  "use": "着地・サビ頭・カットのアクセント",
  "effect": "急な解放と遅れて届く反応を、拍や着地のアクセントに使う。",
  "tags": [
   "衝撃",
   "impact",
   "ground-hugging",
   "elliptical",
   "rings",
   "ejected"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX031",
  "family": "impact",
  "mode": 2,
  "cat": "衝撃",
  "name": "放射圧縮",
  "note": "中心へ押し込まれた背景が元の寸法へ戻る。",
  "still": "Scenery squeezed radially into a compact impact point",
  "movie": "The surrounding image contracts toward the impact and springs back.",
  "use": "着地・サビ頭・カットのアクセント",
  "effect": "急な解放と遅れて届く反応を、拍や着地のアクセントに使う。",
  "tags": [
   "衝撃",
   "impact",
   "scenery",
   "squeezed",
   "radially",
   "compact",
   "impact"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX032",
  "family": "impact",
  "mode": 3,
  "cat": "衝撃",
  "name": "インパクトフレーム",
  "note": "短いアクセントで画面が二値の明暗に置き換わる。",
  "still": "A high-contrast inked impact frame",
  "movie": "The image hardens briefly into a two-tone graphic at impact and returns to continuous tone.",
  "use": "着地・サビ頭・カットのアクセント",
  "effect": "急な解放と遅れて届く反応を、拍や着地のアクセントに使う。",
  "tags": [
   "衝撃",
   "impact",
   "high-contrast",
   "inked",
   "impact",
   "frame"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX033",
  "family": "impact",
  "mode": 4,
  "cat": "衝撃",
  "name": "局所振動",
  "note": "衝撃点に近い帯ほど大きく横揺れする。",
  "still": "Localized lateral tremor around an impact",
  "movie": "Horizontal bands shake near the point of contact, with diminishing amplitude outward.",
  "use": "着地・サビ頭・カットのアクセント",
  "effect": "急な解放と遅れて届く反応を、拍や着地のアクセントに使う。",
  "tags": [
   "衝撃",
   "impact",
   "localized",
   "lateral",
   "tremor",
   "around",
   "impact"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX034",
  "family": "impact",
  "mode": 5,
  "cat": "衝撃",
  "name": "破片バースト",
  "note": "角のある板片が回転しながら飛び散る。",
  "still": "Angular fragments rotating away from an impact center",
  "movie": "Rigid fragments launch outward, turn independently and descend.",
  "use": "着地・サビ頭・カットのアクセント",
  "effect": "急な解放と遅れて届く反応を、拍や着地のアクセントに使う。",
  "tags": [
   "衝撃",
   "impact",
   "angular",
   "fragments",
   "rotating",
   "impact",
   "center"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX035",
  "family": "impact",
  "mode": 6,
  "cat": "衝撃",
  "name": "爆光雲",
  "note": "明るい芯の周囲に膨張する雲の縁が残る。",
  "still": "An expanding luminous cloud around a hot core",
  "movie": "The core blooms outward into overlapping lobes while the bright center cools.",
  "use": "着地・サビ頭・カットのアクセント",
  "effect": "急な解放と遅れて届く反応を、拍や着地のアクセントに使う。",
  "tags": [
   "衝撃",
   "impact",
   "expanding",
   "luminous",
   "cloud",
   "around"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX036",
  "family": "fluid",
  "mode": 0,
  "cat": "流体",
  "name": "煙柱",
  "note": "膨らみが上に行くほど広がり、横風へ流れる。",
  "still": "A billowing smoke column bending into a crosswind",
  "movie": "Smoke rises from a narrow source, expands into rolling lobes and thins aloft.",
  "use": "自然現象・抽象映像・質感の転換",
  "effect": "滑らかな輪郭と遅れて崩れる細部で、流体の性質を描き分ける。",
  "tags": [
   "流体",
   "fluid",
   "billowing",
   "smoke",
   "column",
   "bending",
   "crosswind"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX037",
  "family": "fluid",
  "mode": 1,
  "cat": "流体",
  "name": "舌状炎",
  "note": "根元でつながった尖った舌が伸び縮みする。",
  "still": "Nested flame tongues tapering above a shared base",
  "movie": "Thin tongues stretch upward, fold sideways and disappear at their tips.",
  "use": "自然現象・抽象映像・質感の転換",
  "effect": "滑らかな輪郭と遅れて崩れる細部で、流体の性質を描き分ける。",
  "tags": [
   "流体",
   "fluid",
   "nested",
   "flame",
   "tongues",
   "tapering",
   "above"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX038",
  "family": "fluid",
  "mode": 2,
  "cat": "流体",
  "name": "インク拡散",
  "note": "濃い芯から枝状のにじみが水中へ伸びる。",
  "still": "A dense ink bloom with branching tendrils",
  "movie": "An ink drop opens into tendrils and diffuses outward in softer curls.",
  "use": "自然現象・抽象映像・質感の転換",
  "effect": "滑らかな輪郭と遅れて崩れる細部で、流体の性質を描き分ける。",
  "tags": [
   "流体",
   "fluid",
   "dense",
   "bloom",
   "branching",
   "tendrils"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX039",
  "family": "fluid",
  "mode": 3,
  "cat": "流体",
  "name": "液体金属",
  "note": "滑らかな滴の境界に鋭い反射帯が走る。",
  "still": "Coalescing metallic lobes with flowing specular bands",
  "movie": "Reflective lobes approach, merge at the neck and split as the highlight snakes across them.",
  "use": "自然現象・抽象映像・質感の転換",
  "effect": "滑らかな輪郭と遅れて崩れる細部で、流体の性質を描き分ける。",
  "tags": [
   "流体",
   "fluid",
   "coalescing",
   "metallic",
   "lobes",
   "flowing",
   "specular"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX040",
  "family": "fluid",
  "mode": 4,
  "cat": "流体",
  "name": "滝の飛沫",
  "note": "落下する筋が下端で細かな扇に変わる。",
  "still": "Vertical water ribbons breaking into spray at the base",
  "movie": "Ribbons descend together and break into a low fan of spray on contact.",
  "use": "自然現象・抽象映像・質感の転換",
  "effect": "滑らかな輪郭と遅れて崩れる細部で、流体の性質を描き分ける。",
  "tags": [
   "流体",
   "fluid",
   "vertical",
   "water",
   "ribbons",
   "breaking",
   "spray"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX041",
  "family": "fluid",
  "mode": 5,
  "cat": "流体",
  "name": "泡の上昇",
  "note": "透明な輪が膨らみながら蛇行して昇る。",
  "still": "Rising bubbles with curved rim highlights",
  "movie": "Bubbles rise along wavering paths, grow and disappear at the surface.",
  "use": "自然現象・抽象映像・質感の転換",
  "effect": "滑らかな輪郭と遅れて崩れる細部で、流体の性質を描き分ける。",
  "tags": [
   "流体",
   "fluid",
   "rising",
   "bubbles",
   "curved",
   "highlights"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX042",
  "family": "fluid",
  "mode": 6,
  "cat": "流体",
  "name": "水面コースティクス",
  "note": "網目状の集光線が揺れて合流する。",
  "still": "An animated net of refracted caustic light",
  "movie": "Bright caustic seams drift over the surface and momentarily merge at intersections.",
  "use": "自然現象・抽象映像・質感の転換",
  "effect": "滑らかな輪郭と遅れて崩れる細部で、流体の性質を描き分ける。",
  "tags": [
   "流体",
   "fluid",
   "animated",
   "refracted",
   "caustic",
   "light"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX043",
  "family": "wave",
  "mode": 0,
  "cat": "波動",
  "name": "同心波紋",
  "note": "一点から等間隔の輪が連続して出る。",
  "still": "Concentric ripples from a point source",
  "movie": "Successive rings travel outward from one point and fade with distance.",
  "use": "音響の可視化・水面・信号の伝播",
  "effect": "伝播・干渉・周波数の変化を見分ける。",
  "tags": [
   "波動",
   "wave",
   "concentric",
   "ripples",
   "point",
   "source"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX044",
  "family": "wave",
  "mode": 1,
  "cat": "波動",
  "name": "二波源干渉",
  "note": "二つの波源の間に強め合う縞が現れる。",
  "still": "Interference fringes between two circular wave sources",
  "movie": "Two ripple fields overlap, creating moving bands of reinforcement and cancellation.",
  "use": "音響の可視化・水面・信号の伝播",
  "effect": "伝播・干渉・周波数の変化を見分ける。",
  "tags": [
   "波動",
   "wave",
   "interference",
   "fringes",
   "between",
   "circular",
   "sources"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX045",
  "family": "wave",
  "mode": 2,
  "cat": "波動",
  "name": "定在波",
  "note": "固定された節の間で腹だけが振れる。",
  "still": "A standing wave with fixed nodes and moving antinodes",
  "movie": "The nodes remain still while neighboring lobes oscillate in opposite directions.",
  "use": "音響の可視化・水面・信号の伝播",
  "effect": "伝播・干渉・周波数の変化を見分ける。",
  "tags": [
   "波動",
   "wave",
   "standing",
   "fixed",
   "nodes",
   "moving",
   "antinodes"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX046",
  "family": "wave",
  "mode": 3,
  "cat": "波動",
  "name": "周波数スイープ",
  "note": "波頭の間隔が端から徐々に詰まる。",
  "still": "A chirped waveform tapering into densely spaced oscillations",
  "movie": "A wave train travels across the frame while its wavelength contracts toward one end.",
  "use": "音響の可視化・水面・信号の伝播",
  "effect": "伝播・干渉・周波数の変化を見分ける。",
  "tags": [
   "波動",
   "wave",
   "chirped",
   "waveform",
   "tapering",
   "densely",
   "spaced"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX047",
  "family": "wave",
  "mode": 4,
  "cat": "波動",
  "name": "反射波",
  "note": "境界で折り返した波頭が入射波と交差する。",
  "still": "Incident and reflected wavefronts at a hard boundary",
  "movie": "A pulse strikes the boundary and travels back through the incoming field.",
  "use": "音響の可視化・水面・信号の伝播",
  "effect": "伝播・干渉・周波数の変化を見分ける。",
  "tags": [
   "波動",
   "wave",
   "incident",
   "reflected",
   "wavefronts",
   "boundary"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX048",
  "family": "wave",
  "mode": 5,
  "cat": "波動",
  "name": "渦巻き波面",
  "note": "同心円が連続した螺旋状の波面になる。",
  "still": "A rotating spiral wavefront with luminous crests",
  "movie": "A crest curls into a spiral and propagates away from the rotating source.",
  "use": "音響の可視化・水面・信号の伝播",
  "effect": "伝播・干渉・周波数の変化を見分ける。",
  "tags": [
   "波動",
   "wave",
   "rotating",
   "spiral",
   "wavefront",
   "luminous",
   "crests"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX049",
  "family": "wave",
  "mode": 6,
  "cat": "波動",
  "name": "面を伝う波",
  "note": "格子面に山が走り、遅れて谷が追う。",
  "still": "A raised crest traveling across a wire surface",
  "movie": "A ridge runs across the mesh and the delayed trough restores the surface behind it.",
  "use": "音響の可視化・水面・信号の伝播",
  "effect": "伝播・干渉・周波数の変化を見分ける。",
  "tags": [
   "波動",
   "wave",
   "raised",
   "crest",
   "traveling",
   "across",
   "surface"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX050",
  "family": "warp",
  "mode": 0,
  "cat": "空間歪曲",
  "name": "局所重力レンズ",
  "note": "人物の周辺だけ背景の柱と月光が曲がる。",
  "still": "Localized gravitational lensing around a silhouette",
  "movie": "A lens field swells around the silhouette, bends the background inward and gradually collapses.",
  "use": "異変の予兆・心理描写・空間への介入",
  "effect": "背景の直線を基準に、変形が作用する範囲を読む。",
  "tags": [
   "空間歪曲",
   "warp",
   "localized",
   "gravitational",
   "lensing",
   "around",
   "silhouette"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX051",
  "family": "warp",
  "mode": 1,
  "cat": "空間歪曲",
  "name": "熱揺らぎ",
  "note": "上昇する揺れで背景の線がゆらめく。",
  "still": "Vertical heat haze bending distant architecture",
  "movie": "A rising thermal plume makes the background waver and thins above the source.",
  "use": "異変の予兆・心理描写・空間への介入",
  "effect": "背景の直線を基準に、変形が作用する範囲を読む。",
  "tags": [
   "空間歪曲",
   "warp",
   "vertical",
   "bending",
   "distant",
   "architecture"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX052",
  "family": "warp",
  "mode": 2,
  "cat": "空間歪曲",
  "name": "渦巻きねじれ",
  "note": "中心付近だけ角度がずれ、外側は元の向きを保つ。",
  "still": "A localized vortex twisting straight background lines",
  "movie": "The center twists while the outer boundary holds, then unwinds.",
  "use": "異変の予兆・心理描写・空間への介入",
  "effect": "背景の直線を基準に、変形が作用する範囲を読む。",
  "tags": [
   "空間歪曲",
   "warp",
   "localized",
   "vortex",
   "twisting",
   "straight",
   "background"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX053",
  "family": "warp",
  "mode": 3,
  "cat": "空間歪曲",
  "name": "水柱屈折",
  "note": "縦長の透明な層の内側だけ景色が横へずれる。",
  "still": "A vertical refractive column offsetting the scenery behind it",
  "movie": "A refractive column sweeps across the view, sliding the enclosed scenery sideways.",
  "use": "異変の予兆・心理描写・空間への介入",
  "effect": "背景の直線を基準に、変形が作用する範囲を読む。",
  "tags": [
   "空間歪曲",
   "warp",
   "vertical",
   "refractive",
   "column",
   "offsetting",
   "scenery"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX054",
  "family": "warp",
  "mode": 4,
  "cat": "空間歪曲",
  "name": "ピンチ吸い込み",
  "note": "空間の中心が針穴へ絞り込まれる。",
  "still": "A spatial pinch drawing geometry toward a point",
  "movie": "Lines narrow into a central pinch and relax as the field releases.",
  "use": "異変の予兆・心理描写・空間への介入",
  "effect": "背景の直線を基準に、変形が作用する範囲を読む。",
  "tags": [
   "空間歪曲",
   "warp",
   "spatial",
   "pinch",
   "drawing",
   "geometry",
   "toward"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX055",
  "family": "warp",
  "mode": 5,
  "cat": "空間歪曲",
  "name": "サインせん断",
  "note": "平行な帯が波形の位相差で横へずれる。",
  "still": "A sinusoidal shear sweeping across architectural lines",
  "movie": "Adjacent rows slide out of phase and then realign behind the traveling wave.",
  "use": "異変の予兆・心理描写・空間への介入",
  "effect": "背景の直線を基準に、変形が作用する範囲を読む。",
  "tags": [
   "空間歪曲",
   "warp",
   "sinusoidal",
   "shear",
   "sweeping",
   "across",
   "architectural"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX056",
  "family": "warp",
  "mode": 6,
  "cat": "空間歪曲",
  "name": "重力反転落片",
  "note": "床の破片が横倒しの重力へ引かれる。",
  "still": "Loose debris falling sideways under rotated gravity",
  "movie": "Fragments descend, gravity turns sideways and their trajectories bend toward a new floor.",
  "use": "異変の予兆・心理描写・空間への介入",
  "effect": "背景の直線を基準に、変形が作用する範囲を読む。",
  "tags": [
   "空間歪曲",
   "warp",
   "loose",
   "debris",
   "falling",
   "sideways",
   "under"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX057",
  "family": "fracture",
  "mode": 0,
  "cat": "空間破壊",
  "name": "異界クラック",
  "note": "割れた縁の間に別の空と建物が見える。",
  "still": "A jagged fissure exposing a second world",
  "movie": "A hairline crack branches open, reveals another environment and narrows shut.",
  "use": "場面転換・世界の境界・崩壊",
  "effect": "裂け目の形と、切断後の二つの面の関係を比較する。",
  "tags": [
   "空間破壊",
   "fracture",
   "jagged",
   "fissure",
   "exposing",
   "second",
   "world"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX058",
  "family": "fracture",
  "mode": 1,
  "cat": "空間破壊",
  "name": "斜断スライド",
  "note": "斜線を挟んで背景の上下が逆向きに滑る。",
  "still": "Two planes shifted along an oblique spatial cut",
  "movie": "An oblique cut separates the image into planes that slide apart and realign.",
  "use": "場面転換・世界の境界・崩壊",
  "effect": "裂け目の形と、切断後の二つの面の関係を比較する。",
  "tags": [
   "空間破壊",
   "fracture",
   "planes",
   "shifted",
   "along",
   "oblique",
   "spatial"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX059",
  "family": "fracture",
  "mode": 2,
  "cat": "空間破壊",
  "name": "ガラス扇破砕",
  "note": "衝撃点から扇状の鋭い破片が開く。",
  "still": "Fan-shaped glass wedges displaced from a fracture origin",
  "movie": "Triangular panes split around one origin and drift apart along their own axes.",
  "use": "場面転換・世界の境界・崩壊",
  "effect": "裂け目の形と、切断後の二つの面の関係を比較する。",
  "tags": [
   "空間破壊",
   "fracture",
   "fan-shaped",
   "glass",
   "wedges",
   "displaced",
   "fracture"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX060",
  "family": "fracture",
  "mode": 3,
  "cat": "空間破壊",
  "name": "断層階段",
  "note": "段状の境界で景色が複数の高さにずれる。",
  "still": "A stepped fault dividing the scene into offset levels",
  "movie": "A fault moves across the scene and lifts successive bands to different heights.",
  "use": "場面転換・世界の境界・崩壊",
  "effect": "裂け目の形と、切断後の二つの面の関係を比較する。",
  "tags": [
   "空間破壊",
   "fracture",
   "stepped",
   "fault",
   "dividing",
   "scene",
   "offset"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX061",
  "family": "fracture",
  "mode": 4,
  "cat": "空間破壊",
  "name": "蜂巣亀裂",
  "note": "六角形の継ぎ目が順に開いて裏面を見せる。",
  "still": "A honeycomb fracture grid revealing a contrasting underlayer",
  "movie": "Cell borders separate in a spreading sequence before sliding shut.",
  "use": "場面転換・世界の境界・崩壊",
  "effect": "裂け目の形と、切断後の二つの面の関係を比較する。",
  "tags": [
   "空間破壊",
   "fracture",
   "honeycomb",
   "fracture",
   "revealing",
   "contrasting",
   "underlayer"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX062",
  "family": "fracture",
  "mode": 5,
  "cat": "空間破壊",
  "name": "縫合修復",
  "note": "左右の断面が点ごとに中央へ縫い戻される。",
  "still": "A fractured seam closing progressively like a zipper",
  "movie": "The open seam is stitched closed from one end until the backgrounds align.",
  "use": "場面転換・世界の境界・崩壊",
  "effect": "裂け目の形と、切断後の二つの面の関係を比較する。",
  "tags": [
   "空間破壊",
   "fracture",
   "fractured",
   "closing",
   "progressively",
   "zipper"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX063",
  "family": "fracture",
  "mode": 6,
  "cat": "空間破壊",
  "name": "床の陥没",
  "note": "床面に多角形の穴が開き、奥の層が覗く。",
  "still": "A dark polygonal sinkhole exposing deeper strata",
  "movie": "A floor polygon opens and nested strata descend inside the aperture.",
  "use": "場面転換・世界の境界・崩壊",
  "effect": "裂け目の形と、切断後の二つの面の関係を比較する。",
  "tags": [
   "空間破壊",
   "fracture",
   "polygonal",
   "sinkhole",
   "exposing",
   "deeper",
   "strata"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX064",
  "family": "space",
  "mode": 0,
  "cat": "空間変換",
  "name": "円環ポータル",
  "note": "発光縁の円内だけ景色と地平線が替わる。",
  "still": "An annular portal enclosing an alternate horizon",
  "movie": "A ring opens onto a second horizon, expands and seals around its rim.",
  "use": "異界への移動・夢・長回しの転換",
  "effect": "奥にある別空間と手前の空間をつなぐ。",
  "tags": [
   "空間変換",
   "space",
   "annular",
   "portal",
   "enclosing",
   "alternate",
   "horizon"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX065",
  "family": "space",
  "mode": 1,
  "cat": "空間変換",
  "name": "空間折り畳み",
  "note": "一部の帯が蝶番を軸に圧縮され裏面を見せる。",
  "still": "A hinged panel of scenery folding onto its reverse",
  "movie": "A section pivots on a vertical hinge, thins edge-on and reveals its reverse face.",
  "use": "異界への移動・夢・長回しの転換",
  "effect": "奥にある別空間と手前の空間をつなぐ。",
  "tags": [
   "空間変換",
   "space",
   "hinged",
   "panel",
   "scenery",
   "folding",
   "reverse"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX066",
  "family": "space",
  "mode": 2,
  "cat": "空間変換",
  "name": "再帰トンネル",
  "note": "縮小された入口が奥へ何層も続く。",
  "still": "Nested rectangular gateways receding into infinity",
  "movie": "Successive frames approach from the vanishing point and pass into the outer frame.",
  "use": "異界への移動・夢・長回しの転換",
  "effect": "奥にある別空間と手前の空間をつなぐ。",
  "tags": [
   "空間変換",
   "space",
   "nested",
   "rectangular",
   "gateways",
   "receding",
   "infinity"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX067",
  "family": "space",
  "mode": 3,
  "cat": "空間変換",
  "name": "面の裏返し",
  "note": "端から表面がめくれて反対側の世界へ変わる。",
  "still": "A curled page of space exposing a different underside",
  "movie": "A curved fold sweeps across the image and reveals another world beneath it.",
  "use": "異界への移動・夢・長回しの転換",
  "effect": "奥にある別空間と手前の空間をつなぐ。",
  "tags": [
   "空間変換",
   "space",
   "curled",
   "space",
   "exposing",
   "different",
   "underside"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX068",
  "family": "space",
  "mode": 4,
  "cat": "空間変換",
  "name": "並行世界の窓",
  "note": "複数の独立した窓に別の地形が映る。",
  "still": "Separate floating windows into an alternate landscape",
  "movie": "Windows open at different depths and reveal independent slices of another place.",
  "use": "異界への移動・夢・長回しの転換",
  "effect": "奥にある別空間と手前の空間をつなぐ。",
  "tags": [
   "空間変換",
   "space",
   "separate",
   "floating",
   "windows",
   "alternate",
   "landscape"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX069",
  "family": "space",
  "mode": 5,
  "cat": "空間変換",
  "name": "地平線反転",
  "note": "水平線を境に上下が折り返される。",
  "still": "A horizon folding into a reflected sky beneath the ground",
  "movie": "A moving horizon lifts and the world below it reflects upward.",
  "use": "異界への移動・夢・長回しの転換",
  "effect": "奥にある別空間と手前の空間をつなぐ。",
  "tags": [
   "空間変換",
   "space",
   "horizon",
   "folding",
   "reflected",
   "beneath",
   "ground"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX070",
  "family": "space",
  "mode": 6,
  "cat": "空間変換",
  "name": "球内宇宙",
  "note": "球の内面へ別の地形が巻き付く。",
  "still": "A spherical window wrapping a second landscape around its interior",
  "movie": "A spherical pocket swells and the alternate horizon bends along its inner surface.",
  "use": "異界への移動・夢・長回しの転換",
  "effect": "奥にある別空間と手前の空間をつなぐ。",
  "tags": [
   "空間変換",
   "space",
   "spherical",
   "window",
   "wrapping",
   "second",
   "landscape"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX071",
  "family": "time",
  "mode": 0,
  "cat": "時間表現",
  "name": "残留ポーズ",
  "note": "過去の姿勢がその場に留まり、本人だけが先へ進む。",
  "still": "Separated past poses retained along a moving silhouette's path",
  "movie": "Earlier poses remain at their previous positions and fade as the subject moves on.",
  "use": "回想・時間停止・身体運動の強調",
  "effect": "同じ動きの別時刻を空間の中で見比べる。",
  "tags": [
   "時間表現",
   "time",
   "separated",
   "poses",
   "retained",
   "along",
   "moving"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX072",
  "family": "time",
  "mode": 1,
  "cat": "時間表現",
  "name": "局所逆再生",
  "note": "円内の人物の運動だけが時間を巻き戻す。",
  "still": "A circular pocket containing a reversed movement phase",
  "movie": "Motion inside the pocket runs backward while the outer scene continues forward.",
  "use": "回想・時間停止・身体運動の強調",
  "effect": "同じ動きの別時刻を空間の中で見比べる。",
  "tags": [
   "時間表現",
   "time",
   "circular",
   "pocket",
   "containing",
   "reversed",
   "movement"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX073",
  "family": "time",
  "mode": 2,
  "cat": "時間表現",
  "name": "衝撃フリーズ",
  "note": "人物が静止し、その間に衝撃の輪だけが広がる。",
  "still": "A frozen pose surrounded by an expanding impact front",
  "movie": "At contact the pose locks, the pulse travels outward and movement resumes.",
  "use": "回想・時間停止・身体運動の強調",
  "effect": "同じ動きの別時刻を空間の中で見比べる。",
  "tags": [
   "時間表現",
   "time",
   "frozen",
   "surrounded",
   "expanding",
   "impact",
   "front"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX074",
  "family": "time",
  "mode": 3,
  "cat": "時間表現",
  "name": "時間スリット",
  "note": "縦スリットごとに異なる時刻の人物を採る。",
  "still": "A slit-scan body assembled from adjacent moments",
  "movie": "Successive strips show progressively delayed motion, stretching the silhouette across time.",
  "use": "回想・時間停止・身体運動の強調",
  "effect": "同じ動きの別時刻を空間の中で見比べる。",
  "tags": [
   "時間表現",
   "time",
   "slit-scan",
   "assembled",
   "adjacent",
   "moments"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX075",
  "family": "time",
  "mode": 4,
  "cat": "時間表現",
  "name": "時間差三連",
  "note": "三つの姿勢が同じ所作を順番に始める。",
  "still": "A three-part phase cascade of the same action",
  "movie": "Three separated silhouettes perform the same gesture at staggered times.",
  "use": "回想・時間停止・身体運動の強調",
  "effect": "同じ動きの別時刻を空間の中で見比べる。",
  "tags": [
   "時間表現",
   "time",
   "three-part",
   "phase",
   "cascade",
   "action"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX076",
  "family": "time",
  "mode": 5,
  "cat": "時間表現",
  "name": "背景だけ早送り",
  "note": "人物の運動を保ったまま塔の明かりと空が速く巡る。",
  "still": "A normally paced subject against a time-lapsed skyline",
  "movie": "The subject keeps a steady cadence while lights and clouds race through their cycle.",
  "use": "回想・時間停止・身体運動の強調",
  "effect": "同じ動きの別時刻を空間の中で見比べる。",
  "tags": [
   "時間表現",
   "time",
   "normally",
   "paced",
   "subject",
   "against",
   "time-lapsed"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX077",
  "family": "time",
  "mode": 6,
  "cat": "時間表現",
  "name": "時刻量子化",
  "note": "人物が離散した姿勢へ飛び、背景は連続して動く。",
  "still": "Stepped pose exposures against continuously moving surroundings",
  "movie": "The pose holds and jumps to the next exposure while the environment flows smoothly.",
  "use": "回想・時間停止・身体運動の強調",
  "effect": "同じ動きの別時刻を空間の中で見比べる。",
  "tags": [
   "時間表現",
   "time",
   "stepped",
   "exposures",
   "against",
   "continuously",
   "moving"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX078",
  "family": "speed",
  "mode": 0,
  "cat": "速度表現",
  "name": "集中スピード線",
  "note": "外周から中心の周囲へ先細りの線が向かう。",
  "still": "Radial tapered speed lines framing a clear focal point",
  "movie": "Peripheral lines lengthen toward a central gap during the acceleration.",
  "use": "疾走・加速・リズムの強調",
  "effect": "速度線・蓄積像・変形で高速区間を強調する。",
  "tags": [
   "速度表現",
   "speed",
   "radial",
   "tapered",
   "speed",
   "lines",
   "framing"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX079",
  "family": "speed",
  "mode": 1,
  "cat": "速度表現",
  "name": "流線トレイル",
  "note": "人物の進行方向と逆へ平行な線が残る。",
  "still": "Parallel motion streaks trailing a moving figure",
  "movie": "Streaks extend behind the figure and shorten as the motion settles.",
  "use": "疾走・加速・リズムの強調",
  "effect": "速度線・蓄積像・変形で高速区間を強調する。",
  "tags": [
   "速度表現",
   "speed",
   "parallel",
   "motion",
   "streaks",
   "trailing",
   "moving"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX080",
  "family": "speed",
  "mode": 2,
  "cat": "速度表現",
  "name": "多重露光ブラー",
  "note": "直前の運動を短い露光の重なりとして合成する。",
  "still": "Overlapping shutter samples smearing a fast silhouette",
  "movie": "Recent motion samples accumulate into a blur that clears when the subject slows.",
  "use": "疾走・加速・リズムの強調",
  "effect": "速度線・蓄積像・変形で高速区間を強調する。",
  "tags": [
   "速度表現",
   "speed",
   "overlapping",
   "shutter",
   "samples",
   "smearing",
   "silhouette"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX081",
  "family": "speed",
  "mode": 3,
  "cat": "速度表現",
  "name": "ズームブラー",
  "note": "中心から放射方向に拡大した像が重なる。",
  "still": "Radial zoom blur spreading outward from the frame center",
  "movie": "Magnified copies spread along radii and merge back into one sharp image.",
  "use": "疾走・加速・リズムの強調",
  "effect": "速度線・蓄積像・変形で高速区間を強調する。",
  "tags": [
   "速度表現",
   "speed",
   "radial",
   "spreading",
   "outward",
   "frame",
   "center"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX082",
  "family": "speed",
  "mode": 4,
  "cat": "速度表現",
  "name": "速度スメア",
  "note": "人物が一瞬だけ横長のシルエットになる。",
  "still": "An elongated smear pose stretched along the travel axis",
  "movie": "The body stretches across its travel path and snaps back to its original proportions.",
  "use": "疾走・加速・リズムの強調",
  "effect": "速度線・蓄積像・変形で高速区間を強調する。",
  "tags": [
   "速度表現",
   "speed",
   "elongated",
   "smear",
   "stretched",
   "along",
   "travel"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX083",
  "family": "speed",
  "mode": 5,
  "cat": "速度表現",
  "name": "追い越す光帯",
  "note": "人物の前方に抜ける帯が速度差を見せる。",
  "still": "Overtaking bands of light crossing the subject's trajectory",
  "movie": "Luminous bands catch up from behind and pass beyond the figure.",
  "use": "疾走・加速・リズムの強調",
  "effect": "速度線・蓄積像・変形で高速区間を強調する。",
  "tags": [
   "速度表現",
   "speed",
   "overtaking",
   "bands",
   "light",
   "crossing",
   "subject's"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX084",
  "family": "speed",
  "mode": 6,
  "cat": "速度表現",
  "name": "ストロボ足跡",
  "note": "進んだ床に足形が交互に点灯する。",
  "still": "Alternating luminous footprints along a travel path",
  "movie": "Footprints appear at successive contact points and decay after the subject passes.",
  "use": "疾走・加速・リズムの強調",
  "effect": "速度線・蓄積像・変形で高速区間を強調する。",
  "tags": [
   "速度表現",
   "speed",
   "alternating",
   "luminous",
   "footprints",
   "along",
   "travel"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX085",
  "family": "shape",
  "mode": 0,
  "cat": "変形",
  "name": "円から角へ",
  "note": "滑らかな輪郭に角が立ち、四角へ移る。",
  "still": "A continuous morph between a circle and a rounded square",
  "movie": "A circular contour develops corners, holds the square form and softens again.",
  "use": "ロゴ変形・有機的な動き・物体変化",
  "effect": "輪郭の対応を保ちながら物体の形を入れ替える。",
  "tags": [
   "変形",
   "shape",
   "continuous",
   "morph",
   "between",
   "circle",
   "rounded"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX086",
  "family": "shape",
  "mode": 1,
  "cat": "変形",
  "name": "伸縮反動",
  "note": "縦につぶした形が横幅を保ちながら跳ね返る。",
  "still": "A squashed form rebounding into a stretched silhouette",
  "movie": "The form compresses against its base, elongates upward and settles.",
  "use": "ロゴ変形・有機的な動き・物体変化",
  "effect": "輪郭の対応を保ちながら物体の形を入れ替える。",
  "tags": [
   "変形",
   "shape",
   "squashed",
   "rebounding",
   "stretched",
   "silhouette"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX087",
  "family": "shape",
  "mode": 2,
  "cat": "変形",
  "name": "ねじり柱",
  "note": "上下で異なる角度を持つ断面が柱をひねる。",
  "still": "A column twisted by differential rotation along its height",
  "movie": "Rotation travels from base to crown and winds the column into a helix.",
  "use": "ロゴ変形・有機的な動き・物体変化",
  "effect": "輪郭の対応を保ちながら物体の形を入れ替える。",
  "tags": [
   "変形",
   "shape",
   "column",
   "twisted",
   "differential",
   "rotation",
   "along"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX088",
  "family": "shape",
  "mode": 3,
  "cat": "変形",
  "name": "局所膨張",
  "note": "物体の一箇所にだけ膨らみが移動する。",
  "still": "A localized bulge traveling around an elastic contour",
  "movie": "A swelling moves along the perimeter while the rest of the outline holds.",
  "use": "ロゴ変形・有機的な動き・物体変化",
  "effect": "輪郭の対応を保ちながら物体の形を入れ替える。",
  "tags": [
   "変形",
   "shape",
   "localized",
   "bulge",
   "traveling",
   "around",
   "elastic"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX089",
  "family": "shape",
  "mode": 4,
  "cat": "変形",
  "name": "液だれ輪郭",
  "note": "下縁の一部が糸状に垂れて落ちる。",
  "still": "An elastic lower edge stretching into hanging liquid threads",
  "movie": "The lower contour sags into filaments that retract toward the main mass.",
  "use": "ロゴ変形・有機的な動き・物体変化",
  "effect": "輪郭の対応を保ちながら物体の形を入れ替える。",
  "tags": [
   "変形",
   "shape",
   "elastic",
   "lower",
   "stretching",
   "hanging",
   "liquid"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX090",
  "family": "shape",
  "mode": 5,
  "cat": "変形",
  "name": "リボン反転",
  "note": "帯の表と裏が重なりながら交互に現れる。",
  "still": "A twisting ribbon alternating between lit front and shaded back",
  "movie": "A twist travels along the ribbon and turns successive segments edge-on.",
  "use": "ロゴ変形・有機的な動き・物体変化",
  "effect": "輪郭の対応を保ちながら物体の形を入れ替える。",
  "tags": [
   "変形",
   "shape",
   "twisting",
   "ribbon",
   "alternating",
   "between",
   "front"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX091",
  "family": "shape",
  "mode": 6,
  "cat": "変形",
  "name": "分裂メタボール",
  "note": "接触した二滴の細い首が切れて独立する。",
  "still": "Two fluid lobes joined by a narrowing neck",
  "movie": "The lobes pull apart, the neck thins to a thread and the masses separate.",
  "use": "ロゴ変形・有機的な動き・物体変化",
  "effect": "輪郭の対応を保ちながら物体の形を入れ替える。",
  "tags": [
   "変形",
   "shape",
   "fluid",
   "lobes",
   "joined",
   "narrowing"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX092",
  "family": "rebuild",
  "mode": 0,
  "cat": "分解・再構築",
  "name": "ボクセル離散",
  "note": "人物のセルが奥行きのある小箱として離れる。",
  "still": "A silhouette breaking apart into suspended cubic voxels",
  "movie": "Blocks detach from the figure and spread into layered depth.",
  "use": "転送・実体化・タイトルの変換",
  "effect": "形を構成する単位と、それが散る順番を読み取る。",
  "tags": [
   "分解・再構築",
   "rebuild",
   "silhouette",
   "breaking",
   "apart",
   "suspended",
   "cubic"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX093",
  "family": "rebuild",
  "mode": 1,
  "cat": "分解・再構築",
  "name": "粒子再構築",
  "note": "散った点が元の人物の座標へ集まる。",
  "still": "A body taking shape from converging points",
  "movie": "Points converge from scattered positions and lock into the original silhouette.",
  "use": "転送・実体化・タイトルの変換",
  "effect": "形を構成する単位と、それが散る順番を読み取る。",
  "tags": [
   "分解・再構築",
   "rebuild",
   "taking",
   "shape",
   "converging",
   "points"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX094",
  "family": "rebuild",
  "mode": 2,
  "cat": "分解・再構築",
  "name": "短冊分離",
  "note": "細長い断片が異なる位相で浮き上がる。",
  "still": "An image split into lifted vertical strips",
  "movie": "Narrow slices lift in a traveling sequence and descend back into alignment.",
  "use": "転送・実体化・タイトルの変換",
  "effect": "形を構成する単位と、それが散る順番を読み取る。",
  "tags": [
   "分解・再構築",
   "rebuild",
   "image",
   "split",
   "lifted",
   "vertical",
   "strips"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX095",
  "family": "rebuild",
  "mode": 3,
  "cat": "分解・再構築",
  "name": "三角形爆散",
  "note": "三角片が回転しながら元の絵柄を運ぶ。",
  "still": "Rotating triangular shards carrying pieces of an image",
  "movie": "Image-bearing triangles rotate outward from their original positions.",
  "use": "転送・実体化・タイトルの変換",
  "effect": "形を構成する単位と、それが散る順番を読み取る。",
  "tags": [
   "分解・再構築",
   "rebuild",
   "rotating",
   "triangular",
   "shards",
   "carrying",
   "pieces"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX096",
  "family": "rebuild",
  "mode": 4,
  "cat": "分解・再構築",
  "name": "走査実体化",
  "note": "水平な走査面が通ったところから形が固まる。",
  "still": "A solid silhouette forming behind a luminous scan plane",
  "movie": "A horizontal sweep converts loose samples into a continuous figure.",
  "use": "転送・実体化・タイトルの変換",
  "effect": "形を構成する単位と、それが散る順番を読み取る。",
  "tags": [
   "分解・再構築",
   "rebuild",
   "solid",
   "silhouette",
   "forming",
   "behind",
   "luminous"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX097",
  "family": "rebuild",
  "mode": 5,
  "cat": "分解・再構築",
  "name": "輪郭から充填",
  "note": "境界に点が集まり、その後内側が埋まる。",
  "still": "A dotted outline filling inward into a solid form",
  "movie": "Samples settle along the perimeter first and progressively fill the interior.",
  "use": "転送・実体化・タイトルの変換",
  "effect": "形を構成する単位と、それが散る順番を読み取る。",
  "tags": [
   "分解・再構築",
   "rebuild",
   "dotted",
   "outline",
   "filling",
   "inward",
   "solid"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX098",
  "family": "rebuild",
  "mode": 6,
  "cat": "分解・再構築",
  "name": "文字片の地形化",
  "note": "文字の小片が移動して山の稜線を構成する。",
  "still": "Glyph fragments reorganized into a rising mountain ridge",
  "movie": "Fragments detach from a glyph and settle into successive strata of a landscape.",
  "use": "転送・実体化・タイトルの変換",
  "effect": "形を構成する単位と、それが散る順番を読み取る。",
  "tags": [
   "分解・再構築",
   "rebuild",
   "glyph",
   "fragments",
   "reorganized",
   "rising",
   "mountain"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX099",
  "family": "digital",
  "mode": 0,
  "cat": "デジタル効果",
  "name": "RGB分離",
  "note": "像全体が独立した三色の面へ分かれる。",
  "still": "Misregistered red green and blue image planes",
  "movie": "The three channel planes slip in separate directions and register together again.",
  "use": "伝送障害・端末画面・電子音楽MV",
  "effect": "画素・走査・ブロックの破損を映像の切れ目に使う。",
  "tags": [
   "デジタル効果",
   "digital",
   "misregistered",
   "green",
   "image",
   "planes"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX100",
  "family": "digital",
  "mode": 1,
  "cat": "デジタル効果",
  "name": "ラインティア",
  "note": "一部の水平帯だけがずれて断層を作る。",
  "still": "Horizontal tearing bands with displaced scan rows",
  "movie": "Isolated scan bands jump sideways and settle back into place.",
  "use": "伝送障害・端末画面・電子音楽MV",
  "effect": "画素・走査・ブロックの破損を映像の切れ目に使う。",
  "tags": [
   "デジタル効果",
   "digital",
   "horizontal",
   "tearing",
   "bands",
   "displaced"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX101",
  "family": "digital",
  "mode": 2,
  "cat": "デジタル効果",
  "name": "走査残光",
  "note": "走査線の直後に明るい履歴が残る。",
  "still": "A traveling scan line with phosphor persistence",
  "movie": "A bright readout line sweeps downward and leaves a decaying trail.",
  "use": "伝送障害・端末画面・電子音楽MV",
  "effect": "画素・走査・ブロックの破損を映像の切れ目に使う。",
  "tags": [
   "デジタル効果",
   "digital",
   "traveling",
   "phosphor",
   "persistence"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX102",
  "family": "digital",
  "mode": 3,
  "cat": "デジタル効果",
  "name": "ブロック転送エラー",
  "note": "矩形単位で離れた場所の色が転写される。",
  "still": "Misplaced rectangular macroblocks copied from neighboring regions",
  "movie": "Blocks fetch the wrong image region and recover as the corruption moves on.",
  "use": "伝送障害・端末画面・電子音楽MV",
  "effect": "画素・走査・ブロックの破損を映像の切れ目に使う。",
  "tags": [
   "デジタル効果",
   "digital",
   "misplaced",
   "rectangular",
   "macroblocks",
   "copied",
   "neighboring"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX103",
  "family": "digital",
  "mode": 4,
  "cat": "デジタル効果",
  "name": "ビットプレーン落ち",
  "note": "輝度が離散した数段に砕ける。",
  "still": "A posterized field with missing tonal bit planes",
  "movie": "Tonal levels collapse into coarse bands and return in a rolling region.",
  "use": "伝送障害・端末画面・電子音楽MV",
  "effect": "画素・走査・ブロックの破損を映像の切れ目に使う。",
  "tags": [
   "デジタル効果",
   "digital",
   "posterized",
   "field",
   "missing",
   "tonal",
   "planes"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX104",
  "family": "digital",
  "mode": 5,
  "cat": "デジタル効果",
  "name": "ディザ蒸発",
  "note": "網点の閾値に沿って絵が抜けていく。",
  "still": "Ordered dither cells opening into an underlying image",
  "movie": "A threshold crosses the dither matrix, exposing the second plate dot by dot.",
  "use": "伝送障害・端末画面・電子音楽MV",
  "effect": "画素・走査・ブロックの破損を映像の切れ目に使う。",
  "tags": [
   "デジタル効果",
   "digital",
   "ordered",
   "dither",
   "cells",
   "opening",
   "underlying"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX105",
  "family": "digital",
  "mode": 6,
  "cat": "デジタル効果",
  "name": "CRT湾曲",
  "note": "曲面の外周に走査線と暗い角が残る。",
  "still": "A curved CRT face with scanlines and dark corners",
  "movie": "The curved raster rolls through a scan cycle as the corners fall into shadow.",
  "use": "伝送障害・端末画面・電子音楽MV",
  "effect": "画素・走査・ブロックの破損を映像の切れ目に使う。",
  "tags": [
   "デジタル効果",
   "digital",
   "curved",
   "scanlines",
   "corners"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX106",
  "family": "geo",
  "mode": 0,
  "cat": "幾何学効果",
  "name": "万華鏡",
  "note": "扇形を交互に反射して回転対称の空間を作る。",
  "still": "Mirrored angular sectors forming a kaleidoscopic chamber",
  "movie": "Reflected sectors turn about their common center, repeating a moving slice of scenery.",
  "use": "抽象ループ・背景映像・反復する楽節",
  "effect": "対称・反復・自己相似を使って空間の規則を変える。",
  "tags": [
   "幾何学効果",
   "geo",
   "mirrored",
   "angular",
   "sectors",
   "forming",
   "kaleidoscopic"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX107",
  "family": "geo",
  "mode": 1,
  "cat": "幾何学効果",
  "name": "対数螺旋",
  "note": "同じ形が回るほど縮小して中心へ続く。",
  "still": "A logarithmic spiral of diminishing scene fragments",
  "movie": "Successive copies rotate and shrink toward a common vanishing point.",
  "use": "抽象ループ・背景映像・反復する楽節",
  "effect": "対称・反復・自己相似を使って空間の規則を変える。",
  "tags": [
   "幾何学効果",
   "geo",
   "logarithmic",
   "spiral",
   "diminishing",
   "scene",
   "fragments"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX108",
  "family": "geo",
  "mode": 2,
  "cat": "幾何学効果",
  "name": "球面タイリング",
  "note": "円盤の中で同じ景色が小円に反復する。",
  "still": "Repeated circular windows packed across a surface",
  "movie": "Circular tiles reveal repeating portions of the scene as their sampling offsets drift.",
  "use": "抽象ループ・背景映像・反復する楽節",
  "effect": "対称・反復・自己相似を使って空間の規則を変える。",
  "tags": [
   "幾何学効果",
   "geo",
   "repeated",
   "circular",
   "windows",
   "packed",
   "across"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX109",
  "family": "geo",
  "mode": 3,
  "cat": "幾何学効果",
  "name": "三角モザイク",
  "note": "向きの異なる三角形で像を再標本化する。",
  "still": "A faceted triangular mosaic assembled from sampled colors",
  "movie": "Triangular facets grow from the image and drift back into continuous detail.",
  "use": "抽象ループ・背景映像・反復する楽節",
  "effect": "対称・反復・自己相似を使って空間の規則を変える。",
  "tags": [
   "幾何学効果",
   "geo",
   "faceted",
   "triangular",
   "mosaic",
   "assembled",
   "sampled"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX110",
  "family": "geo",
  "mode": 4,
  "cat": "幾何学効果",
  "name": "鏡面回廊",
  "note": "対向した鏡像が小さくなって奥へ並ぶ。",
  "still": "Alternating reflections receding down a mirrored corridor",
  "movie": "Reflected frames nest deeper and alternate orientation at each bounce.",
  "use": "抽象ループ・背景映像・反復する楽節",
  "effect": "対称・反復・自己相似を使って空間の規則を変える。",
  "tags": [
   "幾何学効果",
   "geo",
   "alternating",
   "reflections",
   "receding",
   "mirrored",
   "corridor"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX111",
  "family": "geo",
  "mode": 5,
  "cat": "幾何学効果",
  "name": "シェルピンスキー窓",
  "note": "三角形の穴が入れ子で別世界を覗かせる。",
  "still": "Recursive triangular voids revealing a second landscape",
  "movie": "Triangles subdivide into smaller openings and reveal the underlying world.",
  "use": "抽象ループ・背景映像・反復する楽節",
  "effect": "対称・反復・自己相似を使って空間の規則を変える。",
  "tags": [
   "幾何学効果",
   "geo",
   "recursive",
   "triangular",
   "voids",
   "revealing",
   "second"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX112",
  "family": "geo",
  "mode": 6,
  "cat": "幾何学効果",
  "name": "干渉格子",
  "note": "二枚の格子の角度差から大きなモアレが動く。",
  "still": "Large moire bands between two fine angled grids",
  "movie": "One grid rotates over another and broad interference bands travel across the frame.",
  "use": "抽象ループ・背景映像・反復する楽節",
  "effect": "対称・反復・自己相似を使って空間の規則を変える。",
  "tags": [
   "幾何学効果",
   "geo",
   "large",
   "moire",
   "bands",
   "between",
   "angled"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX113",
  "family": "magic",
  "mode": 0,
  "cat": "魔法表現",
  "name": "回転魔法陣",
  "note": "刻印と多角形が同心環の中で逆回転する。",
  "still": "Counter-rotating inscribed rings around a geometric seal",
  "movie": "The outer seal ignites, inner polygons counterrotate and the markings settle into alignment.",
  "use": "召喚・封印・能力発動",
  "effect": "図形の起動順と作用範囲で非現実的な力を示す。",
  "tags": [
   "魔法表現",
   "magic",
   "counter-rotating",
   "inscribed",
   "rings",
   "around",
   "geometric"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX114",
  "family": "magic",
  "mode": 1,
  "cat": "魔法表現",
  "name": "召喚柱",
  "note": "床の楕円から薄い光の柱が立ち上がる。",
  "still": "A vertical column of light rising from a floor sigil",
  "movie": "A floor seal opens and a luminous column grows upward from its center.",
  "use": "召喚・封印・能力発動",
  "effect": "図形の起動順と作用範囲で非現実的な力を示す。",
  "tags": [
   "魔法表現",
   "magic",
   "vertical",
   "column",
   "light",
   "rising",
   "floor"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX115",
  "family": "magic",
  "mode": 2,
  "cat": "魔法表現",
  "name": "結界ドーム",
  "note": "格子線が半球状に立ち上がり空間を包む。",
  "still": "A hemispherical protective lattice enclosing a subject",
  "movie": "Ribs rise from the ground circle, meet overhead and hold the dome.",
  "use": "召喚・封印・能力発動",
  "effect": "図形の起動順と作用範囲で非現実的な力を示す。",
  "tags": [
   "魔法表現",
   "magic",
   "hemispherical",
   "protective",
   "lattice",
   "enclosing",
   "subject"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX116",
  "family": "magic",
  "mode": 3,
  "cat": "魔法表現",
  "name": "封印鎖",
  "note": "二方向から鎖状の環が中心へ交差する。",
  "still": "Interlocking luminous chain links crossing over a seal",
  "movie": "Chains extend from opposite corners and lock over the center.",
  "use": "召喚・封印・能力発動",
  "effect": "図形の起動順と作用範囲で非現実的な力を示す。",
  "tags": [
   "魔法表現",
   "magic",
   "interlocking",
   "luminous",
   "chain",
   "links",
   "crossing"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX117",
  "family": "magic",
  "mode": 4,
  "cat": "魔法表現",
  "name": "ルーン軌道",
  "note": "個別の記号が異なる軌道を巡る。",
  "still": "Runes distributed along elliptical orbits",
  "movie": "Symbols circulate on tilted rings and meet briefly at their crossings.",
  "use": "召喚・封印・能力発動",
  "effect": "図形の起動順と作用範囲で非現実的な力を示す。",
  "tags": [
   "魔法表現",
   "magic",
   "runes",
   "distributed",
   "along",
   "elliptical",
   "orbits"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX118",
  "family": "magic",
  "mode": 5,
  "cat": "魔法表現",
  "name": "魔力蓄積",
  "note": "多重の円弧が小さな核へ折りたたまれる。",
  "still": "Concentric arcs contracting around a bright core",
  "movie": "Outer arcs collapse toward the core in sequence as the center brightens.",
  "use": "召喚・封印・能力発動",
  "effect": "図形の起動順と作用範囲で非現実的な力を示す。",
  "tags": [
   "魔法表現",
   "magic",
   "concentric",
   "contracting",
   "around",
   "bright"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX119",
  "family": "magic",
  "mode": 6,
  "cat": "魔法表現",
  "name": "紋章描画",
  "note": "線の先端が進んで一筆ずつ紋章が完成する。",
  "still": "A geometric emblem partially traced by a luminous tip",
  "movie": "A bright tip traces each stroke and leaves the finished emblem suspended.",
  "use": "召喚・封印・能力発動",
  "effect": "図形の起動順と作用範囲で非現実的な力を示す。",
  "tags": [
   "魔法表現",
   "magic",
   "geometric",
   "emblem",
   "partially",
   "traced",
   "luminous"
  ],
  "duration": 4,
  "transparent": true,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX120",
  "family": "shadow",
  "mode": 0,
  "cat": "影・シルエット",
  "name": "影の増殖",
  "note": "一人の足元から複数方向へ影が広がる。",
  "still": "Multiple shadows fanning from one grounded figure",
  "movie": "Additional shadows grow from the same contact point and spread into a fan.",
  "use": "不安の予兆・分身・人物の心理",
  "effect": "影を独立した演者として扱い、人物との関係を変える。",
  "tags": [
   "影・シルエット",
   "shadow",
   "multiple",
   "shadows",
   "fanning",
   "grounded",
   "figure"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX121",
  "family": "shadow",
  "mode": 1,
  "cat": "影・シルエット",
  "name": "独立影",
  "note": "人物が進んでも影だけが別の方向へ動く。",
  "still": "A detached shadow moving independently of its owner",
  "movie": "The shadow slips away from the figure, takes a separate path and returns.",
  "use": "不安の予兆・分身・人物の心理",
  "effect": "影を独立した演者として扱い、人物との関係を変える。",
  "tags": [
   "影・シルエット",
   "shadow",
   "detached",
   "shadow",
   "moving",
   "independently",
   "owner"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX122",
  "family": "shadow",
  "mode": 2,
  "cat": "影・シルエット",
  "name": "逆立ち影",
  "note": "影が床から起き上がり垂直な影像になる。",
  "still": "A ground shadow lifting into a vertical silhouette",
  "movie": "The flat shadow peels off the floor and rises to stand upright.",
  "use": "不安の予兆・分身・人物の心理",
  "effect": "影を独立した演者として扱い、人物との関係を変える。",
  "tags": [
   "影・シルエット",
   "shadow",
   "ground",
   "shadow",
   "lifting",
   "vertical",
   "silhouette"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX123",
  "family": "shadow",
  "mode": 3,
  "cat": "影・シルエット",
  "name": "遅延する影",
  "note": "人物の今の姿勢と影の古い姿勢が食い違う。",
  "still": "A delayed shadow holding an earlier body pose",
  "movie": "The figure moves first and its shadow repeats the gesture a beat later.",
  "use": "不安の予兆・分身・人物の心理",
  "effect": "影を独立した演者として扱い、人物との関係を変える。",
  "tags": [
   "影・シルエット",
   "shadow",
   "delayed",
   "shadow",
   "holding",
   "earlier"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX124",
  "family": "shadow",
  "mode": 4,
  "cat": "影・シルエット",
  "name": "巨大投影影",
  "note": "小さい人物の背後に大きい影が迫る。",
  "still": "An oversized cast silhouette expanding behind a figure",
  "movie": "A small figure holds the foreground while its projected shadow grows across the backdrop.",
  "use": "不安の予兆・分身・人物の心理",
  "effect": "影を独立した演者として扱い、人物との関係を変える。",
  "tags": [
   "影・シルエット",
   "shadow",
   "oversized",
   "silhouette",
   "expanding",
   "behind",
   "figure"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX125",
  "family": "shadow",
  "mode": 5,
  "cat": "影・シルエット",
  "name": "負のシルエット",
  "note": "人物の形だけ別の明度・色面へ反転する。",
  "still": "A negative silhouette cut into the surrounding colors",
  "movie": "The figure crosses the image as an inverted cutout revealing reversed tones.",
  "use": "不安の予兆・分身・人物の心理",
  "effect": "影を独立した演者として扱い、人物との関係を変える。",
  "tags": [
   "影・シルエット",
   "shadow",
   "negative",
   "silhouette",
   "surrounding",
   "colors"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX126",
  "family": "shadow",
  "mode": 6,
  "cat": "影・シルエット",
  "name": "影の侵食",
  "note": "影の端が粒状に広がり人物を覆う。",
  "still": "A granular shadow edge consuming a silhouette",
  "movie": "A creeping field of shadow grains spreads upward until it covers the figure.",
  "use": "不安の予兆・分身・人物の心理",
  "effect": "影を独立した演者として扱い、人物との関係を変える。",
  "tags": [
   "影・シルエット",
   "shadow",
   "granular",
   "shadow",
   "consuming",
   "silhouette"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX127",
  "family": "mask",
  "mode": 0,
  "cat": "マスク・遮蔽",
  "name": "鍵穴窓",
  "note": "鍵穴の形だけ奥の景色が見える。",
  "still": "An alternate vista visible through a keyhole aperture",
  "movie": "A keyhole-shaped window widens and exposes a second vista through its opening.",
  "use": "映像の切り替え・人物内映像・情報開示",
  "effect": "境界の形・向き・質感で二つの空間を分ける。",
  "tags": [
   "マスク・遮蔽",
   "mask",
   "alternate",
   "vista",
   "visible",
   "through",
   "keyhole"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX128",
  "family": "mask",
  "mode": 1,
  "cat": "マスク・遮蔽",
  "name": "人物内映像",
  "note": "動く人物の中にもう一つの景色が入る。",
  "still": "A moving silhouette filled with another landscape",
  "movie": "A silhouette travels across the frame with an independent horizon inside it.",
  "use": "映像の切り替え・人物内映像・情報開示",
  "effect": "境界の形・向き・質感で二つの空間を分ける。",
  "tags": [
   "マスク・遮蔽",
   "mask",
   "moving",
   "silhouette",
   "filled",
   "another",
   "landscape"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX129",
  "family": "mask",
  "mode": 2,
  "cat": "マスク・遮蔽",
  "name": "ルーバー遮蔽",
  "note": "細長い板が順に回り、裏の絵が帯状に現れる。",
  "still": "Louvered slats revealing alternating strips of space",
  "movie": "Slats rotate in sequence and uncover the second scene through widening gaps.",
  "use": "映像の切り替え・人物内映像・情報開示",
  "effect": "境界の形・向き・質感で二つの空間を分ける。",
  "tags": [
   "マスク・遮蔽",
   "mask",
   "louvered",
   "slats",
   "revealing",
   "alternating",
   "strips"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX130",
  "family": "mask",
  "mode": 3,
  "cat": "マスク・遮蔽",
  "name": "液状マット",
  "note": "にじんだ不規則な境界で別世界が浸入する。",
  "still": "An organic liquid matte cutting between two worlds",
  "movie": "Rounded pools spread, join at their edges and expose the underlying environment.",
  "use": "映像の切り替え・人物内映像・情報開示",
  "effect": "境界の形・向き・質感で二つの空間を分ける。",
  "tags": [
   "マスク・遮蔽",
   "mask",
   "organic",
   "liquid",
   "matte",
   "cutting",
   "between"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX131",
  "family": "mask",
  "mode": 4,
  "cat": "マスク・遮蔽",
  "name": "ルミナンスキー",
  "note": "明るい部分から順番に別の映像へ置換される。",
  "still": "A luminance-gated reveal starting at the brightest surfaces",
  "movie": "Bright features reveal the second plate first and darker features follow.",
  "use": "映像の切り替え・人物内映像・情報開示",
  "effect": "境界の形・向き・質感で二つの空間を分ける。",
  "tags": [
   "マスク・遮蔽",
   "mask",
   "luminance-gated",
   "reveal",
   "starting",
   "brightest",
   "surfaces"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX132",
  "family": "mask",
  "mode": 5,
  "cat": "マスク・遮蔽",
  "name": "格子シャッター",
  "note": "格子状の窓が中心から周辺へ開く。",
  "still": "A grid of apertures opening from the center outward",
  "movie": "Small shutters open in a radial sequence and reveal the alternate plate.",
  "use": "映像の切り替え・人物内映像・情報開示",
  "effect": "境界の形・向き・質感で二つの空間を分ける。",
  "tags": [
   "マスク・遮蔽",
   "mask",
   "apertures",
   "opening",
   "center",
   "outward"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX133",
  "family": "mask",
  "mode": 6,
  "cat": "マスク・遮蔽",
  "name": "ひび割れマット",
  "note": "細い筋の内部から別色の地面が見えてくる。",
  "still": "A network of narrow cracks exposing another surface",
  "movie": "Thin seams creep across the surface and broaden into connected channels.",
  "use": "映像の切り替え・人物内映像・情報開示",
  "effect": "境界の形・向き・質感で二つの空間を分ける。",
  "tags": [
   "マスク・遮蔽",
   "mask",
   "network",
   "narrow",
   "cracks",
   "exposing",
   "another"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX134",
  "family": "layer",
  "mode": 0,
  "cat": "多層合成",
  "name": "多層パララックス",
  "note": "遠景と手前の梁が異なる距離を流れる。",
  "still": "Layered architecture moving at different parallax depths",
  "movie": "The foreground crosses rapidly while the skyline drifts behind the central figure.",
  "use": "登場・奥行きの強調・合成ショット",
  "effect": "前景・人物・遠景の重なり順と相対速度を変える。",
  "tags": [
   "多層合成",
   "layer",
   "layered",
   "architecture",
   "moving",
   "different",
   "parallax"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX135",
  "family": "layer",
  "mode": 1,
  "cat": "多層合成",
  "name": "前景侵入",
  "note": "大きい柱が手前を通って人物を一時隠す。",
  "still": "A near pillar crossing in front of a distant skyline",
  "movie": "A near column sweeps over the subject and clears the frame.",
  "use": "登場・奥行きの強調・合成ショット",
  "effect": "前景・人物・遠景の重なり順と相対速度を変える。",
  "tags": [
   "多層合成",
   "layer",
   "pillar",
   "crossing",
   "front",
   "distant",
   "skyline"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX136",
  "family": "layer",
  "mode": 2,
  "cat": "多層合成",
  "name": "背景のみ傾斜",
  "note": "人物は直立のまま背景の水平線だけ傾く。",
  "still": "An upright figure against a tilted horizon",
  "movie": "The background tilts around the upright figure and returns to level.",
  "use": "登場・奥行きの強調・合成ショット",
  "effect": "前景・人物・遠景の重なり順と相対速度を変える。",
  "tags": [
   "多層合成",
   "layer",
   "upright",
   "figure",
   "against",
   "tilted",
   "horizon"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX137",
  "family": "layer",
  "mode": 3,
  "cat": "多層合成",
  "name": "前後入替",
  "note": "横切る輪が人物の前後を入れ替わる。",
  "still": "An orbital ribbon crossing behind and in front of a figure",
  "movie": "A ring passes behind the upper body and curves back across its near side.",
  "use": "登場・奥行きの強調・合成ショット",
  "effect": "前景・人物・遠景の重なり順と相対速度を変える。",
  "tags": [
   "多層合成",
   "layer",
   "orbital",
   "ribbon",
   "crossing",
   "behind",
   "front"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX138",
  "family": "layer",
  "mode": 4,
  "cat": "多層合成",
  "name": "空の分離スライド",
  "note": "地面を残し、空の層だけが横へ滑る。",
  "still": "A detached sky plate offset above a stable ground plane",
  "movie": "The sky slides laterally above a stationary horizon and settles back.",
  "use": "登場・奥行きの強調・合成ショット",
  "effect": "前景・人物・遠景の重なり順と相対速度を変える。",
  "tags": [
   "多層合成",
   "layer",
   "detached",
   "plate",
   "offset",
   "above",
   "stable"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX139",
  "family": "layer",
  "mode": 5,
  "cat": "多層合成",
  "name": "浮遊島の剥離",
  "note": "床の一部だけが影を残して浮き上がる。",
  "still": "A floating section of ground casting a separated shadow",
  "movie": "A ground slab lifts from its matching footprint and lowers back into the gap.",
  "use": "登場・奥行きの強調・合成ショット",
  "effect": "前景・人物・遠景の重なり順と相対速度を変える。",
  "tags": [
   "多層合成",
   "layer",
   "floating",
   "section",
   "ground",
   "casting",
   "separated"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX140",
  "family": "layer",
  "mode": 6,
  "cat": "多層合成",
  "name": "二重露光景",
  "note": "人物像と遠景の灯りを同一面へ重ねる。",
  "still": "A double exposure combining a silhouette and a luminous skyline",
  "movie": "The silhouette gains a second exposure of distant lights and slowly returns to a solid shape.",
  "use": "登場・奥行きの強調・合成ショット",
  "effect": "前景・人物・遠景の重なり順と相対速度を変える。",
  "tags": [
   "多層合成",
   "layer",
   "double",
   "exposure",
   "combining",
   "silhouette",
   "luminous"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX141",
  "family": "type",
  "mode": 0,
  "cat": "文字・空間",
  "name": "文字内異界",
  "note": "字形の内側にだけ異なる空が動く。",
  "still": "A second horizon contained inside giant letterforms",
  "movie": "An alternate landscape drifts independently inside fixed glyph contours.",
  "use": "歌詞MV・タイトル・空間タイポグラフィ",
  "effect": "字形をマスク・地形・物体として映像の奥行きに組み込む。",
  "tags": [
   "文字・空間",
   "type",
   "second",
   "horizon",
   "contained",
   "inside",
   "giant"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX142",
  "family": "type",
  "mode": 1,
  "cat": "文字・空間",
  "name": "立体押し出し",
  "note": "文字の側面が奥へ伸び、厚みを現す。",
  "still": "Extruded glyphs with layered illuminated side faces",
  "movie": "The glyph faces separate from their shadows as the side walls grow in depth.",
  "use": "歌詞MV・タイトル・空間タイポグラフィ",
  "effect": "字形をマスク・地形・物体として映像の奥行きに組み込む。",
  "tags": [
   "文字・空間",
   "type",
   "extruded",
   "glyphs",
   "layered",
   "illuminated",
   "faces"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX143",
  "family": "type",
  "mode": 2,
  "cat": "文字・空間",
  "name": "文字峡谷",
  "note": "近い文字が人物の手前を通り、遠い字列は背後へ残る。",
  "still": "A traveler passing between monumental layers of type",
  "movie": "The subject crosses a corridor between distant and near letterforms that occlude it in sequence.",
  "use": "歌詞MV・タイトル・空間タイポグラフィ",
  "effect": "字形をマスク・地形・物体として映像の奥行きに組み込む。",
  "tags": [
   "文字・空間",
   "type",
   "traveler",
   "passing",
   "between",
   "monumental",
   "layers"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX144",
  "family": "type",
  "mode": 3,
  "cat": "文字・空間",
  "name": "反応する活字",
  "note": "人物が通った位置でだけ文字の帯が曲がる。",
  "still": "Type locally buckled by a passing silhouette",
  "movie": "Letters bow away from the moving figure and spring back after it passes.",
  "use": "歌詞MV・タイトル・空間タイポグラフィ",
  "effect": "字形をマスク・地形・物体として映像の奥行きに組み込む。",
  "tags": [
   "文字・空間",
   "type",
   "locally",
   "buckled",
   "passing",
   "silhouette"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX145",
  "family": "type",
  "mode": 4,
  "cat": "文字・空間",
  "name": "活字の建築化",
  "note": "文字の縦列が伸び、窓のある塔列になる。",
  "still": "Glyph strokes extruded into a row of windowed towers",
  "movie": "Vertical slices of the glyph extend into towers and acquire rows of lit windows.",
  "use": "歌詞MV・タイトル・空間タイポグラフィ",
  "effect": "字形をマスク・地形・物体として映像の奥行きに組み込む。",
  "tags": [
   "文字・空間",
   "type",
   "glyph",
   "strokes",
   "extruded",
   "windowed",
   "towers"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX146",
  "family": "type",
  "mode": 5,
  "cat": "文字・空間",
  "name": "文字の砂崩れ",
  "note": "字面が上から粒へ変わり床に積もる。",
  "still": "Disintegrating type accumulating as grains on the floor",
  "movie": "The upper strokes break into grains that descend and settle into a low pile.",
  "use": "歌詞MV・タイトル・空間タイポグラフィ",
  "effect": "字形をマスク・地形・物体として映像の奥行きに組み込む。",
  "tags": [
   "文字・空間",
   "type",
   "disintegrating",
   "accumulating",
   "grains",
   "floor"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX147",
  "family": "type",
  "mode": 6,
  "cat": "文字・空間",
  "name": "文字の断面開示",
  "note": "左右へずれた字の断面に別色の層が続く。",
  "still": "Sliced letterforms with exposed colored cross sections",
  "movie": "Slices of a glyph slide apart and expose their layered cross sections.",
  "use": "歌詞MV・タイトル・空間タイポグラフィ",
  "effect": "字形をマスク・地形・物体として映像の奥行きに組み込む。",
  "tags": [
   "文字・空間",
   "type",
   "sliced",
   "letterforms",
   "exposed",
   "colored",
   "cross"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX148",
  "family": "screen",
  "mode": 0,
  "cat": "画面変換",
  "name": "対角二分割",
  "note": "対角線の両側で別の視点がずれる。",
  "still": "Two offset views divided by a diagonal seam",
  "movie": "The diagonal split opens and the views slide past one another.",
  "use": "多視点モンタージュ・転換・間奏",
  "effect": "一枚の画面を複数の異なる視野へ分ける。",
  "tags": [
   "画面変換",
   "screen",
   "offset",
   "views",
   "divided",
   "diagonal"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX149",
  "family": "screen",
  "mode": 1,
  "cat": "画面変換",
  "name": "四面投影",
  "note": "四分割された面に異なる向きの像が同期する。",
  "still": "Four synchronized projections in opposing orientations",
  "movie": "The four views rotate into separate orientations while remaining synchronized.",
  "use": "多視点モンタージュ・転換・間奏",
  "effect": "一枚の画面を複数の異なる視野へ分ける。",
  "tags": [
   "画面変換",
   "screen",
   "synchronized",
   "projections",
   "opposing",
   "orientations"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX150",
  "family": "screen",
  "mode": 2,
  "cat": "画面変換",
  "name": "中心反転",
  "note": "中央から半径方向の内外が入れ替わる。",
  "still": "An inverted circular field wrapping distant space into its center",
  "movie": "A circular inversion grows and draws distant regions into its inner core.",
  "use": "多視点モンタージュ・転換・間奏",
  "effect": "一枚の画面を複数の異なる視野へ分ける。",
  "tags": [
   "画面変換",
   "screen",
   "inverted",
   "circular",
   "field",
   "wrapping",
   "distant"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX151",
  "family": "screen",
  "mode": 3,
  "cat": "画面変換",
  "name": "折本スクリーン",
  "note": "複数の縦面が交互に明暗と遠近を変える。",
  "still": "An accordion screen of alternating shaded planes",
  "movie": "The image folds into vertical pleats and opens back into a flat projection.",
  "use": "多視点モンタージュ・転換・間奏",
  "effect": "一枚の画面を複数の異なる視野へ分ける。",
  "tags": [
   "画面変換",
   "screen",
   "accordion",
   "screen",
   "alternating",
   "shaded",
   "planes"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX152",
  "family": "screen",
  "mode": 4,
  "cat": "画面変換",
  "name": "ピクチャー落下",
  "note": "小さな別画面が浮き上がり床方向へ落ちる。",
  "still": "An inset view dropping over the main projection",
  "movie": "An inset rises, tilts and drops across the parent view.",
  "use": "多視点モンタージュ・転換・間奏",
  "effect": "一枚の画面を複数の異なる視野へ分ける。",
  "tags": [
   "画面変換",
   "screen",
   "inset",
   "dropping",
   "projection"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX153",
  "family": "screen",
  "mode": 5,
  "cat": "画面変換",
  "name": "多重走馬灯",
  "note": "複数の額縁が異なる深さで横へ巡る。",
  "still": "A carousel of separate framed projections",
  "movie": "Framed views pass around an ellipse, growing near the front and shrinking behind.",
  "use": "多視点モンタージュ・転換・間奏",
  "effect": "一枚の画面を複数の異なる視野へ分ける。",
  "tags": [
   "画面変換",
   "screen",
   "carousel",
   "separate",
   "framed",
   "projections"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX154",
  "family": "screen",
  "mode": 6,
  "cat": "画面変換",
  "name": "合わせ鏡分割",
  "note": "中心の継ぎ目を境に左右の景色が対称に動く。",
  "still": "An image mirrored across a sliding center seam",
  "movie": "A traveling seam folds the view onto its mirror image and returns to center.",
  "use": "多視点モンタージュ・転換・間奏",
  "effect": "一枚の画面を複数の異なる視野へ分ける。",
  "tags": [
   "画面変換",
   "screen",
   "image",
   "mirrored",
   "across",
   "sliding",
   "center"
  ],
  "duration": 4,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX155",
  "family": "combo",
  "mode": 0,
  "cat": "複合演出",
  "name": "星核破裂",
  "note": "魔力蓄積で生じた核が景色を曲げ、波頭が届くと破片が飛ぶ。",
  "still": "A compressed luminous core surrounded by refracted scenery and outward debris",
  "movie": "Arcs gather into a core, the surroundings buckle, a shock front expands and fragments follow its wake.",
  "use": "MVの節目・場面転換・見せ場の着地。",
  "parts": [
   "FX118",
   "FX050",
   "FX029",
   "FX034"
  ],
  "effect": "MVの節目・場面転換・見せ場の着地。",
  "tags": [
   "複合演出",
   "combo",
   "compressed",
   "luminous",
   "surrounded",
   "refracted",
   "scenery"
  ],
  "duration": 6,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX156",
  "family": "combo",
  "mode": 1,
  "cat": "複合演出",
  "name": "裂界通過",
  "note": "ひびに現れた別世界が開口を押し広げ、画面を占める。",
  "still": "A broken spatial seam widening into a portal to a second horizon",
  "movie": "A crack opens on another world, the opening rounds into a portal and the new horizon fills the view.",
  "use": "MVの節目・場面転換・見せ場の着地。",
  "parts": [
   "FX057",
   "FX064"
  ],
  "effect": "MVの節目・場面転換・見せ場の着地。",
  "tags": [
   "複合演出",
   "combo",
   "broken",
   "spatial",
   "widening",
   "portal",
   "second"
  ],
  "duration": 6,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX157",
  "family": "combo",
  "mode": 2,
  "cat": "複合演出",
  "name": "残像封印",
  "note": "過去の姿勢が囲む場所に紋章が描かれ、交差する鎖が閉じる。",
  "still": "Retained poses surrounding a traced seal crossed by light chains",
  "movie": "Earlier poses linger as a seal is traced around their shared position, then chains lock across it.",
  "use": "MVの節目・場面転換・見せ場の着地。",
  "parts": [
   "FX071",
   "FX119",
   "FX116"
  ],
  "effect": "MVの節目・場面転換・見せ場の着地。",
  "tags": [
   "複合演出",
   "combo",
   "retained",
   "poses",
   "surrounding",
   "traced",
   "crossed"
  ],
  "duration": 6,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX158",
  "family": "combo",
  "mode": 3,
  "cat": "複合演出",
  "name": "分解転送",
  "note": "人物の形から離れた粒子群が横へ流れ、別の位置で形を結ぶ。",
  "still": "A silhouette transported as a stream of detached particles",
  "movie": "The silhouette breaks into particles, travels sideways as one stream and reforms at a displaced destination.",
  "use": "MVの節目・場面転換・見せ場の着地。",
  "parts": [
   "FX092",
   "FX093"
  ],
  "effect": "MVの節目・場面転換・見せ場の着地。",
  "tags": [
   "複合演出",
   "combo",
   "silhouette",
   "transported",
   "stream",
   "detached",
   "particles"
  ],
  "duration": 6,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX159",
  "family": "combo",
  "mode": 4,
  "cat": "複合演出",
  "name": "文字都市の夜明け",
  "note": "字面に別の空が点き、その輪郭から窓のある街が立つ。",
  "still": "A city growing out of glyphs filled with a second sky",
  "movie": "Another sky appears inside the letters, the strokes lift into towers and their windows bloom.",
  "use": "MVの節目・場面転換・見せ場の着地。",
  "parts": [
   "FX141",
   "FX145",
   "FX001"
  ],
  "effect": "MVの節目・場面転換・見せ場の着地。",
  "tags": [
   "複合演出",
   "combo",
   "growing",
   "glyphs",
   "filled",
   "second"
  ],
  "duration": 6,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX160",
  "family": "combo",
  "mode": 5,
  "cat": "複合演出",
  "name": "圧縮解放",
  "note": "画面が一点に押し込まれ、そこから場を戻す波と火花が走る。",
  "still": "Compressed spatial lines releasing an annular wave and sparks",
  "movie": "Space pinches inward until a wave breaks free, followed by ballistic sparks as the field relaxes.",
  "use": "MVの節目・場面転換・見せ場の着地。",
  "parts": [
   "FX054",
   "FX029",
   "FX015"
  ],
  "effect": "MVの節目・場面転換・見せ場の着地。",
  "tags": [
   "複合演出",
   "combo",
   "compressed",
   "spatial",
   "lines",
   "releasing",
   "annular"
  ],
  "duration": 6,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX161",
  "family": "combo",
  "mode": 6,
  "cat": "複合演出",
  "name": "停止露光",
  "note": "衝撃で人物が止まり、残留像に光帯が追い付き、再び動く。",
  "still": "A frozen silhouette intersected by luminous exposure trails",
  "movie": "The action freezes at impact, earlier poses register as afterimages and an overtaking streak releases the motion.",
  "use": "MVの節目・場面転換・見せ場の着地。",
  "parts": [
   "FX073",
   "FX071",
   "FX083"
  ],
  "effect": "MVの節目・場面転換・見せ場の着地。",
  "tags": [
   "複合演出",
   "combo",
   "frozen",
   "silhouette",
   "intersected",
   "luminous",
   "exposure"
  ],
  "duration": 6,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX162",
  "family": "combo",
  "mode": 7,
  "cat": "複合演出",
  "name": "異界インク侵入",
  "note": "にじんだ液状窓から異界が現れ、境界の上にインクの枝が育つ。",
  "still": "A branching ink boundary between two separate landscapes",
  "movie": "Liquid openings merge and disclose another landscape while branching ink spreads beyond the advancing edge.",
  "use": "MVの節目・場面転換・見せ場の着地。",
  "parts": [
   "FX130",
   "FX038"
  ],
  "effect": "MVの節目・場面転換・見せ場の着地。",
  "tags": [
   "複合演出",
   "combo",
   "branching",
   "boundary",
   "between",
   "separate",
   "landscapes"
  ],
  "duration": 6,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX163",
  "family": "combo",
  "mode": 8,
  "cat": "複合演出",
  "name": "静止世界の旋回",
  "note": "歩行が止まった姿勢を軸に視点だけが回り込み、回転の終端で時間が戻る。",
  "still": "A frozen stride viewed from a circling position amid suspended architecture",
  "movie": "A stride freezes at contact. The viewpoint circles the held pose as the pillars trade places, then the stride resumes from the same instant.",
  "use": "MVの間奏・場面転換・タイトルの見せ場",
  "effect": "歩行が止まった姿勢を軸に視点だけが回り込み、回転の終端で時間が戻る。",
  "parts": [
   "FX073",
   "FX134",
   "FX075"
  ],
  "tags": [
   "複合演出",
   "空間",
   "時間",
   "衝撃フリーズ",
   "多層パララックス",
   "時間差三連"
  ],
  "duration": 6,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 },
 {
  "id": "FX164",
  "family": "combo",
  "mode": 9,
  "cat": "複合演出",
  "name": "活字トンネル崩落",
  "note": "字の側面を伸ばし、字間を通過した後に字片が床へ落ちる。",
  "still": "Monumental extruded glyphs framing a corridor of falling typographic debris",
  "movie": "Letters gain thickness and open a corridor. The view passes between the strokes before the lettering breaks into grains that settle on the floor.",
  "use": "MVの間奏・場面転換・タイトルの見せ場",
  "effect": "字の側面を伸ばし、字間を通過した後に字片が床へ落ちる。",
  "parts": [
   "FX142",
   "FX143",
   "FX146"
  ],
  "tags": [
   "複合演出",
   "空間",
   "時間",
   "立体押し出し",
   "文字峡谷",
   "文字の砂崩れ"
  ],
  "duration": 6,
  "transparent": false,
  "parameters": {
   "strength": 1,
   "scale": 1
  }
 }
];