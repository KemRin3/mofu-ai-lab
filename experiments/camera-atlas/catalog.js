window.catalog = [
 {
  "id": "C001",
  "name": "固定ロング",
  "cat": "固定・基本",
  "effect": "画面の基準線を作り、人物の向きや背景との位置関係を読ませる。",
  "use": "会話の導入・舞台の提示",
  "prompt": "Keep the camera locked on a wide composition while movement crosses the frame.",
  "flags": [
   "cross"
  ],
  "path": [
   [
    0,
    2,
    7
   ]
  ],
  "duration": 4.8,
  "note": "カメラを固定し、人物だけが画面を横切る。"
 },
 {
  "id": "C002",
  "name": "水平パン",
  "cat": "固定・基本",
  "effect": "画面の基準線を作り、人物の向きや背景との位置関係を読ませる。",
  "use": "会話の導入・舞台の提示",
  "prompt": "Pivot horizontally on a fixed axis from the near column to the open courtyard.",
  "flags": [],
  "path": [
   [
    0,
    2,
    6,
    -3
   ],
   [
    0,
    2,
    6,
    3
   ]
  ],
  "duration": 4.8,
  "note": "三脚の位置を保ち、柱から反対側の空間へ水平に首を振る。"
 },
 {
  "id": "C003",
  "name": "縦チルト",
  "cat": "固定・基本",
  "effect": "画面の基準線を作り、人物の向きや背景との位置関係を読ませる。",
  "use": "会話の導入・舞台の提示",
  "prompt": "Tilt upward from the floor markings to the high lintel on a fixed head.",
  "flags": [],
  "path": [
   [
    0,
    1.3,
    5,
    0,
    0
   ],
   [
    0,
    1.3,
    5,
    0,
    4
   ]
  ],
  "duration": 4.8,
  "note": "床面の目印から門の梁へ、固定位置で視軸だけを上げる。"
 },
 {
  "id": "C004",
  "name": "ダッチロール",
  "cat": "固定・基本",
  "effect": "画面の基準線を作り、人物の向きや背景との位置関係を読ませる。",
  "use": "会話の導入・舞台の提示",
  "prompt": "Roll the horizon into a held diagonal while keeping the optical center fixed.",
  "flags": [],
  "path": [
   [
    0,
    2,
    6,
    0,
    1,
    0,
    0
   ],
   [
    0,
    2,
    6,
    0,
    1,
    0,
    30
   ]
  ],
  "duration": 4.8,
  "note": "画面中心を固定したまま水平線を斜めへ倒す。"
 },
 {
  "id": "C005",
  "name": "斜めパンチルト",
  "cat": "固定・基本",
  "effect": "画面の基準線を作り、人物の向きや背景との位置関係を読ませる。",
  "use": "会話の導入・舞台の提示",
  "prompt": "Pivot diagonally from a low corner to the opposite high corner.",
  "flags": [],
  "path": [
   [
    0,
    2,
    6,
    -3,
    0
   ],
   [
    0,
    2,
    6,
    3,
    3
   ]
  ],
  "duration": 4.8,
  "note": "低い隅から反対の高い隅へ、横と縦を同時に振る。"
 },
 {
  "id": "C006",
  "name": "往復スキャン",
  "cat": "固定・基本",
  "effect": "画面の基準線を作り、人物の向きや背景との位置関係を読ませる。",
  "use": "会話の導入・舞台の提示",
  "prompt": "Sweep across the width of the set and return to the central mark.",
  "flags": [],
  "path": [
   [
    0,
    2,
    6,
    -3
   ],
   [
    0,
    2,
    6,
    3
   ],
   [
    0,
    2,
    6,
    0
   ]
  ],
  "duration": 4.8,
  "note": "左端から右端まで見渡し、中央の目印へ振り戻す。"
 },
 {
  "id": "C007",
  "name": "見送りパン",
  "cat": "固定・基本",
  "effect": "画面の基準線を作り、人物の向きや背景との位置関係を読ませる。",
  "use": "会話の導入・舞台の提示",
  "prompt": "Hold the tripod position and swivel to keep the crossing subject framed.",
  "flags": [
   "panFollow"
  ],
  "path": [
   [
    0,
    1.6,
    4
   ]
  ],
  "duration": 4.8,
  "note": "移動する人物を同じ場所からパンで見送る。"
 },
 {
  "id": "C008",
  "name": "水平復帰",
  "cat": "固定・基本",
  "effect": "画面の基準線を作り、人物の向きや背景との位置関係を読ませる。",
  "use": "会話の導入・舞台の提示",
  "prompt": "Begin with a canted horizon and slowly restore a level frame.",
  "flags": [],
  "path": [
   [
    0,
    2,
    5,
    0,
    1,
    0,
    -32
   ],
   [
    0,
    2,
    5,
    0,
    1,
    0,
    0
   ]
  ],
  "duration": 4.8,
  "note": "傾いた水平線を徐々に水平へ戻す。"
 },
 {
  "id": "C009",
  "name": "横トラック",
  "cat": "平行移動",
  "effect": "手前の柱と遠景の移動量に差が生まれ、セットの奥行きが現れる。",
  "use": "街路・ステージ・商品紹介",
  "prompt": "Truck across the set with the lens facing straight ahead throughout.",
  "flags": [],
  "path": [
   [
    -4,
    1.6,
    5,
    -4
   ],
   [
    4,
    1.6,
    5,
    4
   ]
  ],
  "duration": 4.8,
  "note": "レンズの向きを保ち、柱に対して横へ平行移動する。"
 },
 {
  "id": "C010",
  "name": "斜行スライダー",
  "cat": "平行移動",
  "effect": "手前の柱と遠景の移動量に差が生まれ、セットの奥行きが現れる。",
  "use": "街路・ステージ・商品紹介",
  "prompt": "Travel diagonally across the foreground, narrowing the distance as the background slips sideways.",
  "flags": [],
  "path": [
   [
    -3,
    1.2,
    7,
    -2
   ],
   [
    2,
    1.2,
    4,
    2
   ]
  ],
  "duration": 4.8,
  "note": "横移動に前進を重ねることで、奥行きと横ずれが同時に変わる。"
 },
 {
  "id": "C011",
  "name": "ペデスタル上昇",
  "cat": "平行移動",
  "effect": "手前の柱と遠景の移動量に差が生まれ、セットの奥行きが現れる。",
  "use": "街路・ステージ・商品紹介",
  "prompt": "Lift the camera vertically with a level optical axis.",
  "flags": [],
  "path": [
   [
    0,
    0.35,
    5,
    0,
    0.35
   ],
   [
    0,
    4,
    5,
    0,
    4
   ]
  ],
  "duration": 4.8,
  "note": "光軸を水平に保ってカメラの高さだけを上げる。"
 },
 {
  "id": "C012",
  "name": "クレーン降下",
  "cat": "平行移動",
  "effect": "手前の柱と遠景の移動量に差が生まれ、セットの奥行きが現れる。",
  "use": "街路・ステージ・商品紹介",
  "prompt": "Descend in a broad boom arc and settle at standing eye level.",
  "flags": [],
  "path": [
   [
    3,
    6,
    6
   ],
   [
    2,
    3,
    5
   ],
   [
    0,
    1.2,
    4
   ]
  ],
  "duration": 4.8,
  "note": "高い斜め位置から張り出したブームのように中央へ下ろす。"
 },
 {
  "id": "C013",
  "name": "ロー・トラック",
  "cat": "平行移動",
  "effect": "手前の柱と遠景の移動量に差が生まれ、セットの奥行きが現れる。",
  "use": "街路・ステージ・商品紹介",
  "prompt": "Slide laterally just above the floor, letting nearby markings streak across the frame.",
  "flags": [],
  "path": [
   [
    -4,
    0.3,
    3,
    -4,
    0.4
   ],
   [
    4,
    0.3,
    3,
    4,
    0.4
   ]
  ],
  "duration": 4.8,
  "note": "床に近い高さで横移動し、近景の目盛りを速く流す。"
 },
 {
  "id": "C014",
  "name": "高所トラバース",
  "cat": "平行移動",
  "effect": "手前の柱と遠景の移動量に差が生まれ、セットの奥行きが現れる。",
  "use": "街路・ステージ・商品紹介",
  "prompt": "Traverse above the courtyard at a fixed downward viewing angle.",
  "flags": [],
  "path": [
   [
    -5,
    5,
    4,
    -5,
    0
   ],
   [
    5,
    5,
    4,
    5,
    0
   ]
  ],
  "duration": 4.8,
  "note": "俯角を保って高所を横断し、床と人物の位置関係を見せる。"
 },
 {
  "id": "C015",
  "name": "階段状リフト",
  "cat": "平行移動",
  "effect": "手前の柱と遠景の移動量に差が生まれ、セットの奥行きが現れる。",
  "use": "街路・ステージ・商品紹介",
  "prompt": "Lift to a new level, travel sideways and lift again in distinct stages.",
  "flags": [],
  "path": [
   [
    -2,
    1,
    5
   ],
   [
    -2,
    3,
    5
   ],
   [
    2,
    3,
    5
   ],
   [
    2,
    5,
    5
   ]
  ],
  "duration": 7,
  "note": "上昇、横移動、再上昇の順にレールの高さを替える。"
 },
 {
  "id": "C016",
  "name": "ドリーイン",
  "cat": "接近・離脱",
  "effect": "被写体の大きさと背景の見え方が一緒に変わり、注目点が絞られる。",
  "use": "登場・告白・サビの入り",
  "prompt": "Dolly straight toward the center, keeping the optical axis steady.",
  "flags": [],
  "path": [
   [
    0,
    1.6,
    8
   ],
   [
    0,
    1.6,
    2.2
   ]
  ],
  "duration": 4.8,
  "note": "中央に向けて本体を前進させ、人物と背景の遠近差を広げる。"
 },
 {
  "id": "C017",
  "name": "プルアウト",
  "cat": "接近・離脱",
  "effect": "被写体の大きさと背景の見え方が一緒に変わり、注目点が絞られる。",
  "use": "登場・告白・サビの入り",
  "prompt": "Pull away from a close position to reveal the surrounding architecture.",
  "flags": [],
  "path": [
   [
    0,
    1.6,
    2.2
   ],
   [
    0,
    2,
    9
   ]
  ],
  "duration": 4.8,
  "note": "中央から後退して広い空間を開示する。"
 },
 {
  "id": "C018",
  "name": "地面すれすれの突入",
  "cat": "接近・離脱",
  "effect": "被写体の大きさと背景の見え方が一緒に変わり、注目点が絞られる。",
  "use": "登場・告白・サビの入り",
  "prompt": "Skim forward at floor level and finish beneath the point of interest.",
  "flags": [],
  "path": [
   [
    0,
    0.24,
    9,
    0,
    0.6
   ],
   [
    0,
    0.24,
    2,
    0,
    1.1
   ]
  ],
  "duration": 4.8,
  "note": "床面をかすめて迫り、人物を下から大きく捉える。"
 },
 {
  "id": "C019",
  "name": "肩越しから接近",
  "cat": "接近・離脱",
  "effect": "被写体の大きさと背景の見え方が一緒に変わり、注目点が絞られる。",
  "use": "登場・告白・サビの入り",
  "prompt": "Advance from an offset shoulder line while tightening the angle toward the center.",
  "flags": [],
  "path": [
   [
    -1.7,
    1.7,
    7
   ],
   [
    -0.8,
    1.8,
    2.2
   ]
  ],
  "duration": 4.8,
  "note": "肩の横をなぞるような斜めの線から人物に近づく。"
 },
 {
  "id": "C020",
  "name": "斜め離脱",
  "cat": "接近・離脱",
  "effect": "被写体の大きさと背景の見え方が一緒に変わり、注目点が絞られる。",
  "use": "登場・告白・サビの入り",
  "prompt": "Retreat diagonally, sliding the foreground away to expose the side of the set.",
  "flags": [],
  "path": [
   [
    0,
    1.6,
    2
   ],
   [
    -4,
    2,
    7
   ]
  ],
  "duration": 4.8,
  "note": "寄りから斜め後方へ退き、人物の横に余白を作る。"
 },
 {
  "id": "C021",
  "name": "接近して引き返す",
  "cat": "接近・離脱",
  "effect": "被写体の大きさと背景の見え方が一緒に変わり、注目点が絞られる。",
  "use": "登場・告白・サビの入り",
  "prompt": "Approach a tight frame, hesitate at the nearest point and retreat along the same line.",
  "flags": [],
  "path": [
   [
    0,
    1.6,
    8
   ],
   [
    0,
    1.6,
    2
   ],
   [
    0,
    1.6,
    6
   ]
  ],
  "duration": 4.8,
  "note": "もっとも近い点を折り返しにし、同じ線に沿って遠ざかる。"
 },
 {
  "id": "C022",
  "name": "足元から顔へ",
  "cat": "接近・離脱",
  "effect": "被写体の大きさと背景の見え方が一緒に変わり、注目点が絞られる。",
  "use": "登場・告白・サビの入り",
  "prompt": "Advance while raising the lens and bringing attention from ground level to eye height.",
  "flags": [],
  "path": [
   [
    0,
    0.4,
    5,
    0,
    0.2
   ],
   [
    0,
    1.7,
    2.2,
    0,
    1.65
   ]
  ],
  "duration": 4.8,
  "note": "足元から目の高さへ注視点を上げながら距離を詰める。"
 },
 {
  "id": "C023",
  "name": "四分円アーク",
  "cat": "旋回",
  "effect": "人物を支点に前後景が入れ替わり、立体形状と周囲の関係が伝わる。",
  "use": "人物紹介・プロダクト・舞台",
  "prompt": "Arc a quarter circle around a fixed point, holding distance and gaze.",
  "flags": [
   "orbit"
  ],
  "path": [
   [
    0,
    1.7,
    4
   ],
   [
    90,
    1.7,
    4
   ]
  ],
  "duration": 4.8,
  "note": "人物までの距離を保ち、正面から側面へ90度回る。"
 },
 {
  "id": "C024",
  "name": "半周リバース",
  "cat": "旋回",
  "effect": "人物を支点に前後景が入れ替わり、立体形状と周囲の関係が伝わる。",
  "use": "人物紹介・プロダクト・舞台",
  "prompt": "Circle halfway around the center to exchange front and rear backgrounds.",
  "flags": [
   "orbit"
  ],
  "path": [
   [
    0,
    1.7,
    4
   ],
   [
    180,
    1.7,
    4
   ]
  ],
  "duration": 4.8,
  "note": "人物を中心に半周し、背景と正面・背面を入れ替える。"
 },
 {
  "id": "C025",
  "name": "全周オービット",
  "cat": "旋回",
  "effect": "人物を支点に前後景が入れ替わり、立体形状と周囲の関係が伝わる。",
  "use": "人物紹介・プロダクト・舞台",
  "prompt": "Complete a full orbit at constant radius with a level horizon.",
  "flags": [
   "orbit"
  ],
  "path": [
   [
    0,
    2,
    4
   ],
   [
    360,
    2,
    4
   ]
  ],
  "duration": 7,
  "note": "半径を保ち、一周後に元の視点へ帰る。"
 },
 {
  "id": "C026",
  "name": "楕円周回",
  "cat": "旋回",
  "effect": "人物を支点に前後景が入れ替わり、立体形状と周囲の関係が伝わる。",
  "use": "人物紹介・プロダクト・舞台",
  "prompt": "Circle on a flattened oval, breathing in and out of proximity at the sides.",
  "flags": [
   "orbit"
  ],
  "path": [
   [
    0,
    2,
    5
   ],
   [
    90,
    2,
    2.5
   ],
   [
    180,
    2,
    5
   ],
   [
    270,
    2,
    2.5
   ],
   [
    360,
    2,
    5
   ]
  ],
  "duration": 7,
  "note": "左右の側面で半径が縮む周回。画角固定でも人物の大きさが脈打つ。"
 },
 {
  "id": "C027",
  "name": "螺旋接近",
  "cat": "旋回",
  "effect": "人物を支点に前後景が入れ替わり、立体形状と周囲の関係が伝わる。",
  "use": "人物紹介・プロダクト・舞台",
  "prompt": "Spiral inward around the center, closing the radius throughout the turn.",
  "flags": [
   "orbit"
  ],
  "path": [
   [
    0,
    2,
    7
   ],
   [
    270,
    1.6,
    2.5
   ]
  ],
  "duration": 4.8,
  "note": "人物の周りを回りながら半径を絞る。"
 },
 {
  "id": "C028",
  "name": "上昇ヘリックス",
  "cat": "旋回",
  "effect": "人物を支点に前後景が入れ替わり、立体形状と周囲の関係が伝わる。",
  "use": "人物紹介・プロダクト・舞台",
  "prompt": "Climb continuously through one complete circular turn.",
  "flags": [
   "orbit"
  ],
  "path": [
   [
    0,
    0.5,
    4
   ],
   [
    360,
    5,
    4
   ]
  ],
  "duration": 7,
  "note": "一定半径の一周に連続した上昇を重ねる。"
 },
 {
  "id": "C029",
  "name": "ブーメランアーク",
  "cat": "旋回",
  "effect": "人物を支点に前後景が入れ替わり、立体形状と周囲の関係が伝わる。",
  "use": "人物紹介・プロダクト・舞台",
  "prompt": "Swing across an arc, reverse around the same pivot and ease back.",
  "flags": [
   "orbit"
  ],
  "path": [
   [
    -65,
    2,
    4
   ],
   [
    65,
    2,
    4
   ],
   [
    -30,
    2,
    4
   ]
  ],
  "duration": 4.8,
  "note": "同じ円弧を振り子のように通過し、途中で方向を反転する。"
 },
 {
  "id": "C030",
  "name": "天頂越え",
  "cat": "旋回",
  "effect": "人物を支点に前後景が入れ替わり、立体形状と周囲の関係が伝わる。",
  "use": "人物紹介・プロダクト・舞台",
  "prompt": "Rise over the crown of the scene and descend on its far side.",
  "flags": [
   "orbit"
  ],
  "path": [
   [
    0,
    1.5,
    4
   ],
   [
    0,
    4,
    2
   ],
   [
    0,
    5,
    0.08
   ],
   [
    180,
    4,
    2
   ],
   [
    180,
    1.5,
    4
   ]
  ],
  "duration": 7,
  "note": "片側から人物の真上を越え、反対側に降りる。"
 },
 {
  "id": "C031",
  "name": "背後追従",
  "cat": "追従",
  "effect": "被写体の画面位置を保ちながら周囲の流れで移動速度を伝える。",
  "use": "移動会話・レース・ゲーム",
  "prompt": "Follow behind the moving subject at a constant gap and shoulder height.",
  "flags": [
   "follow"
  ],
  "path": [
   [
    0,
    1.9,
    -3.2
   ]
  ],
  "duration": 4.8,
  "note": "移動方向の後方に一定の距離を取る。"
 },
 {
  "id": "C032",
  "name": "正面後退",
  "cat": "追従",
  "effect": "被写体の画面位置を保ちながら周囲の流れで移動速度を伝える。",
  "use": "移動会話・レース・ゲーム",
  "prompt": "Retreat in front of the advancing subject, maintaining a consistent frontal size.",
  "flags": [
   "follow"
  ],
  "path": [
   [
    0,
    1.6,
    3.4
   ]
  ],
  "duration": 4.8,
  "note": "人物の前方を、顔の方へ向いたまま後退する。"
 },
 {
  "id": "C033",
  "name": "側面並走",
  "cat": "追従",
  "effect": "被写体の画面位置を保ちながら周囲の流れで移動速度を伝える。",
  "use": "移動会話・レース・ゲーム",
  "prompt": "Track alongside at matching speed and lateral distance as the background slides past.",
  "flags": [
   "follow"
  ],
  "path": [
   [
    3.3,
    1.5,
    0
   ]
  ],
  "duration": 4.8,
  "note": "横方向の間隔と前進速度を保ち、背景だけを横に流す。"
 },
 {
  "id": "C034",
  "name": "斜め後方追走",
  "cat": "追従",
  "effect": "被写体の画面位置を保ちながら周囲の流れで移動速度を伝える。",
  "use": "移動会話・レース・ゲーム",
  "prompt": "Follow from the rear quarter so both the path ahead and the trailing edge remain visible.",
  "flags": [
   "follow"
  ],
  "path": [
   [
    2.2,
    2,
    -3.2
   ]
  ],
  "duration": 4.8,
  "note": "進行方向の後ろ斜めに付き、人物の奥に進路を残す。"
 },
 {
  "id": "C035",
  "name": "俯瞰追従",
  "cat": "追従",
  "effect": "被写体の画面位置を保ちながら周囲の流れで移動速度を伝える。",
  "use": "移動会話・レース・ゲーム",
  "prompt": "Travel above the subject and keep its ground position centered beneath the lens.",
  "flags": [
   "follow"
  ],
  "path": [
   [
    1,
    6,
    -1.2
   ]
  ],
  "duration": 4.8,
  "note": "高い位置から進行に合わせて移動し、地面上の位置を読ませる。"
 },
 {
  "id": "C036",
  "name": "足元追走",
  "cat": "追従",
  "effect": "被写体の画面位置を保ちながら周囲の流れで移動速度を伝える。",
  "use": "移動会話・レース・ゲーム",
  "prompt": "Keep a low trailing angle and match the pace close to the moving feet.",
  "flags": [
   "follow"
  ],
  "path": [
   [
    1,
    0.35,
    -1.4,
    0,
    0.3
   ]
  ],
  "duration": 4.8,
  "note": "低い後方から足元へ視軸を置き、接地の拍を拾う。"
 },
 {
  "id": "C037",
  "name": "ゆらぎ追走",
  "cat": "追従",
  "effect": "被写体の画面位置を保ちながら周囲の流れで移動速度を伝える。",
  "use": "移動会話・レース・ゲーム",
  "prompt": "Track behind with a slight alternating footfall sway in the camera position.",
  "flags": [
   "follow",
   "bob"
  ],
  "path": [
   [
    0.4,
    1.7,
    -3
   ]
  ],
  "duration": 4.8,
  "note": "背後追従に小さな上下・左右の足運びを重ねる。"
 },
 {
  "id": "C038",
  "name": "カーブ追従",
  "cat": "追従",
  "effect": "被写体の画面位置を保ちながら周囲の流れで移動速度を伝える。",
  "use": "移動会話・レース・ゲーム",
  "prompt": "Ride the tangent of a curved route, keeping a constant trailing gap as the heading changes.",
  "flags": [
   "curveFollow"
  ],
  "path": [
   [
    0,
    2,
    -3
   ]
  ],
  "duration": 4.8,
  "note": "曲線を走る人物の進行方位に合わせて、カメラの後方位置も回す。"
 },
 {
  "id": "C039",
  "name": "追い越し",
  "cat": "相対移動",
  "effect": "画面上の追い付き・追い越し・交差で、二つの運動の関係を見せる。",
  "use": "隊列・競走・人物のすれ違い",
  "prompt": "Track from the rear quarter past the flank and gain the front while looking back at the subject.",
  "flags": [
   "follow"
  ],
  "path": [
   [
    2,
    1.6,
    -4
   ],
   [
    2,
    1.6,
    3
   ]
  ],
  "duration": 4.8,
  "note": "後ろ斜めから横へ並び、そのまま人物より先へ出る。"
 },
 {
  "id": "C040",
  "name": "追い付かれる",
  "cat": "相対移動",
  "effect": "画面上の追い付き・追い越し・交差で、二つの運動の関係を見せる。",
  "use": "隊列・競走・人物のすれ違い",
  "prompt": "Begin ahead of the subject and let it draw level and pass the camera.",
  "flags": [
   "follow"
  ],
  "path": [
   [
    2,
    1.8,
    4
   ],
   [
    2,
    1.8,
    -2
   ]
  ],
  "duration": 4.8,
  "note": "前方にあったカメラを人物が追い抜く相対速度にする。"
 },
 {
  "id": "C041",
  "name": "対向すれ違い",
  "cat": "相対移動",
  "effect": "画面上の追い付き・追い越し・交差で、二つの運動の関係を見せる。",
  "use": "隊列・競走・人物のすれ違い",
  "prompt": "Travel against the line of movement and pass close on one side.",
  "flags": [
   "forward"
  ],
  "path": [
   [
    1.4,
    1.5,
    5,
    0,
    1,
    -3
   ],
   [
    1.4,
    1.5,
    -4,
    0,
    1,
    -8
   ]
  ],
  "duration": 4.8,
  "note": "反対向きの二本の進路が一瞬だけ並ぶ。"
 },
 {
  "id": "C042",
  "name": "先回り待ち受け",
  "cat": "相対移動",
  "effect": "画面上の追い付き・追い越し・交差で、二つの運動の関係を見せる。",
  "use": "隊列・競走・人物のすれ違い",
  "prompt": "Gain a position up the route, stop there and wait for the subject to approach.",
  "flags": [
   "watch"
  ],
  "path": [
   [
    2,
    1.6,
    -3
   ],
   [
    2,
    1.6,
    3
   ],
   [
    1,
    1.6,
    5
   ],
   [
    1,
    1.6,
    5
   ]
  ],
  "duration": 7,
  "note": "先に到着してカメラを止め、人物が近づく間も注視を続ける。"
 },
 {
  "id": "C043",
  "name": "交差トラック",
  "cat": "相対移動",
  "effect": "画面上の追い付き・追い越し・交差で、二つの運動の関係を見せる。",
  "use": "隊列・競走・人物のすれ違い",
  "prompt": "Cross the moving route at right angles while the two paths briefly intersect in the image.",
  "flags": [
   "forward"
  ],
  "path": [
   [
    -5,
    1.8,
    1,
    -3
   ],
   [
    5,
    1.8,
    1,
    3
   ]
  ],
  "duration": 4.8,
  "note": "カメラと人物の進路が直角に交差する。"
 },
 {
  "id": "C044",
  "name": "引き離される",
  "cat": "相対移動",
  "effect": "画面上の追い付き・追い越し・交差で、二つの運動の関係を見せる。",
  "use": "隊列・競走・人物のすれ違い",
  "prompt": "Match the subject at first, then fall behind and allow the gap to widen.",
  "flags": [
   "follow"
  ],
  "path": [
   [
    2,
    1.8,
    -2
   ],
   [
    2,
    1.8,
    -2
   ],
   [
    2,
    1.8,
    -6
   ]
  ],
  "duration": 4.8,
  "note": "初めは並んで進み、後半に間隔を広げる。"
 },
 {
  "id": "C045",
  "name": "並走から離脱",
  "cat": "相対移動",
  "effect": "画面上の追い付き・追い越し・交差で、二つの運動の関係を見せる。",
  "use": "隊列・競走・人物のすれ違い",
  "prompt": "Match the subject laterally before peeling away on a rising diagonal.",
  "flags": [
   "follow"
  ],
  "path": [
   [
    2,
    1.5,
    0
   ],
   [
    2,
    1.5,
    0
   ],
   [
    6,
    3,
    -2
   ]
  ],
  "duration": 4.8,
  "note": "横に付いたまま進んでから、斜め上へ離れていく。"
 },
 {
  "id": "C046",
  "name": "一人称前進",
  "cat": "特殊視点",
  "effect": "視点の高さや向きで、同じ空間の大きさと身体感覚を変える。",
  "use": "主観ショット・ゲーム・空撮",
  "prompt": "Advance at eye height with subtle footfall oscillation, looking along the route.",
  "flags": [
   "bob",
   "empty"
  ],
  "path": [
   [
    0,
    1.65,
    -4,
    0,
    1.65,
    1
   ],
   [
    0,
    1.65,
    3,
    0,
    1.65,
    8
   ]
  ],
  "duration": 4.8,
  "note": "目の高さで通路を進み、微小な歩行振動を加える。"
 },
 {
  "id": "C047",
  "name": "床面主観",
  "cat": "特殊視点",
  "effect": "視点の高さや向きで、同じ空間の大きさと身体感覚を変える。",
  "use": "主観ショット・ゲーム・空撮",
  "prompt": "Travel just off the ground with a nearly horizontal sightline.",
  "flags": [],
  "path": [
   [
    0,
    0.12,
    5,
    0,
    0.3,
    -2
   ],
   [
    0,
    0.12,
    -1,
    0,
    0.3,
    -8
   ]
  ],
  "duration": 4.8,
  "note": "床すれすれを水平に滑り、遠方まで低い視線を通す。"
 },
 {
  "id": "C048",
  "name": "天頂定点",
  "cat": "特殊視点",
  "effect": "視点の高さや向きで、同じ空間の大きさと身体感覚を変える。",
  "use": "主観ショット・ゲーム・空撮",
  "prompt": "Hold a vertical overhead view while motion crosses the ground plane.",
  "flags": [
   "cross"
  ],
  "path": [
   [
    0,
    8,
    0.03,
    0,
    0
   ]
  ],
  "duration": 4.8,
  "note": "真上から固定し、人物が床の目盛りを横切る様子を写す。"
 },
 {
  "id": "C049",
  "name": "空撮斜め進入",
  "cat": "特殊視点",
  "effect": "視点の高さや向きで、同じ空間の大きさと身体感覚を変える。",
  "use": "主観ショット・ゲーム・空撮",
  "prompt": "Fly diagonally over the roofline and descend toward the open space.",
  "flags": [],
  "path": [
   [
    -4,
    8,
    8
   ],
   [
    2,
    5,
    2
   ]
  ],
  "duration": 4.8,
  "note": "屋根より高い斜め位置から中庭へ降下する。"
 },
 {
  "id": "C050",
  "name": "見上げ通過",
  "cat": "特殊視点",
  "effect": "視点の高さや向きで、同じ空間の大きさと身体感覚を変える。",
  "use": "主観ショット・ゲーム・空撮",
  "prompt": "Pass beneath the structure with the lens angled toward the overhead beams.",
  "flags": [],
  "path": [
   [
    -3,
    0.3,
    1,
    -3,
    4
   ],
   [
    3,
    0.3,
    1,
    3,
    4
   ]
  ],
  "duration": 4.8,
  "note": "梁の裏を見上げたまま、その下を横切る。"
 },
 {
  "id": "C051",
  "name": "肩載せ主観",
  "cat": "特殊視点",
  "effect": "視点の高さや向きで、同じ空間の大きさと身体感覚を変える。",
  "use": "主観ショット・ゲーム・空撮",
  "prompt": "Move just behind one shoulder, looking beyond the subject along its route.",
  "flags": [
   "follow",
   "bob"
  ],
  "path": [
   [
    0.42,
    1.8,
    -1,
    0,
    1.5,
    4
   ]
  ],
  "duration": 4.8,
  "note": "肩のすぐ後ろで小さく揺れ、人物の進路を見る。"
 },
 {
  "id": "C052",
  "name": "横倒し視点",
  "cat": "特殊視点",
  "effect": "視点の高さや向きで、同じ空間の大きさと身体感覚を変える。",
  "use": "主観ショット・ゲーム・空撮",
  "prompt": "Observe from floor level with the horizon on its side and pivot slightly.",
  "flags": [],
  "path": [
   [
    2,
    0.25,
    4,
    0,
    1,
    0,
    88
   ],
   [
    2,
    0.25,
    4,
    1,
    1,
    0,
    88
   ]
  ],
  "duration": 4.8,
  "note": "視点を床近くで横倒しにし、そこからわずかに向きを変える。"
 },
 {
  "id": "C053",
  "name": "光学ズームイン",
  "cat": "レンズ操作",
  "effect": "画角や合焦位置で注目面を変え、実移動との違いを比較する。",
  "use": "心理描写・商品カット・視線誘導",
  "prompt": "Narrow the lens angle while the camera position stays fixed.",
  "flags": [],
  "path": [
   [
    0,
    1.7,
    6,
    0,
    1,
    0,
    0,
    65
   ],
   [
    0,
    1.7,
    6,
    0,
    1,
    0,
    0,
    24
   ]
  ],
  "duration": 4.8,
  "note": "同じ場所から画角を狭め、遠近関係を保ったまま拡大する。"
 },
 {
  "id": "C054",
  "name": "ズームアウト開示",
  "cat": "レンズ操作",
  "effect": "画角や合焦位置で注目面を変え、実移動との違いを比較する。",
  "use": "心理描写・商品カット・視線誘導",
  "prompt": "Widen the field of view from an isolated detail to the surrounding set.",
  "flags": [],
  "path": [
   [
    0,
    1.7,
    6,
    0,
    1,
    0,
    0,
    22
   ],
   [
    0,
    1.7,
    6,
    0,
    1,
    0,
    0,
    72
   ]
  ],
  "duration": 4.8,
  "note": "狭い画角から広角へ開き、場所の情報を追加する。"
 },
 {
  "id": "C055",
  "name": "ドリーズーム接近",
  "cat": "レンズ操作",
  "effect": "画角や合焦位置で注目面を変え、実移動との違いを比較する。",
  "use": "心理描写・商品カット・視線誘導",
  "prompt": "Dolly forward and widen the lens in compensation, keeping subject scale stable as the background recedes.",
  "flags": [
   "dzoom"
  ],
  "path": [
   [
    0,
    1.6,
    8
   ],
   [
    0,
    1.6,
    3
   ]
  ],
  "duration": 4.8,
  "note": "前進と広角化を釣り合わせ、人物の大きさをほぼ一定にする。"
 },
 {
  "id": "C056",
  "name": "ドリーズーム後退",
  "cat": "レンズ操作",
  "effect": "画角や合焦位置で注目面を変え、実移動との違いを比較する。",
  "use": "心理描写・商品カット・視線誘導",
  "prompt": "Dolly backward and tighten the lens to hold the center at a constant scale while the background enlarges.",
  "flags": [
   "dzoom"
  ],
  "path": [
   [
    0,
    1.6,
    3
   ],
   [
    0,
    1.6,
    8
   ]
  ],
  "duration": 4.8,
  "note": "後退と望遠化を釣り合わせ、遠景が手前へ迫るように見せる。"
 },
 {
  "id": "C057",
  "name": "前景から中景へ合焦",
  "cat": "レンズ操作",
  "effect": "画角や合焦位置で注目面を変え、実移動との違いを比較する。",
  "use": "心理描写・商品カット・視線誘導",
  "prompt": "Rack focus from the near marker to the central subject while the frame stays still.",
  "flags": [
   "focusNear"
  ],
  "path": [
   [
    0,
    1.6,
    5
   ]
  ],
  "duration": 4.8,
  "note": "手前の標識から中央に向けて鮮明な面を送る。"
 },
 {
  "id": "C058",
  "name": "中景から遠景へ合焦",
  "cat": "レンズ操作",
  "effect": "画角や合焦位置で注目面を変え、実移動との違いを比較する。",
  "use": "心理描写・商品カット・視線誘導",
  "prompt": "Shift sharpness from the central figure to the far architectural lines.",
  "flags": [
   "focusFar"
  ],
  "path": [
   [
    0,
    1.6,
    5
   ]
  ],
  "duration": 4.8,
  "note": "人物がいる中景から遠くの建築へ鮮明な面を移す。"
 },
 {
  "id": "C059",
  "name": "ズーム中の横移動",
  "cat": "レンズ操作",
  "effect": "画角や合焦位置で注目面を変え、実移動との違いを比較する。",
  "use": "心理描写・商品カット・視線誘導",
  "prompt": "Move laterally while tightening the lens, combining parallax with magnification.",
  "flags": [],
  "path": [
   [
    -3,
    1.6,
    5,
    0,
    1,
    0,
    0,
    60
   ],
   [
    2,
    1.6,
    5,
    0,
    1,
    0,
    0,
    30
   ]
  ],
  "duration": 4.8,
  "note": "横移動の視差とズームの拡大を重ねる。"
 },
 {
  "id": "C060",
  "name": "ウィップパン",
  "cat": "高速演出",
  "effect": "切り返しと急な視軸変化で、拍頭や場面の転換点を強調する。",
  "use": "MVのアクセント・登場カット",
  "prompt": "Hold to one side, whip the view across and settle abruptly on the opposite mark.",
  "flags": [
   "whip"
  ],
  "path": [
   [
    0,
    1.7,
    5,
    -4
   ],
   [
    0,
    1.7,
    5,
    4
   ]
  ],
  "duration": 3,
  "note": "端で構えた後、短い区間だけ一気に横へ振り切る。"
 },
 {
  "id": "C061",
  "name": "ウィップチルト",
  "cat": "高速演出",
  "effect": "切り返しと急な視軸変化で、拍頭や場面の転換点を強調する。",
  "use": "MVのアクセント・登場カット",
  "prompt": "Snap the sightline upward between two held vertical framings.",
  "flags": [
   "whip"
  ],
  "path": [
   [
    0,
    1.5,
    4,
    0,
    -1
   ],
   [
    0,
    1.5,
    4,
    0,
    5
   ]
  ],
  "duration": 3,
  "note": "低い位置で構え、縦の急な振りで高所へ切り返す。"
 },
 {
  "id": "C062",
  "name": "バレルロール",
  "cat": "高速演出",
  "effect": "切り返しと急な視軸変化で、拍頭や場面の転換点を強調する。",
  "use": "MVのアクセント・登場カット",
  "prompt": "Surge forward while rolling a full turn around the optical axis.",
  "flags": [],
  "path": [
   [
    0,
    1.7,
    6,
    0,
    1,
    0,
    0
   ],
   [
    0,
    1.7,
    3,
    0,
    1,
    0,
    360
   ]
  ],
  "duration": 4.8,
  "note": "前進と同時に光軸の周囲を一回転する。"
 },
 {
  "id": "C063",
  "name": "クラッシュズーム",
  "cat": "高速演出",
  "effect": "切り返しと急な視軸変化で、拍頭や場面の転換点を強調する。",
  "use": "MVのアクセント・登場カット",
  "prompt": "Snap from a broad angle to a tight optical crop, then hold the close framing.",
  "flags": [
   "whip"
  ],
  "path": [
   [
    0,
    1.5,
    6,
    0,
    1,
    0,
    0,
    72
   ],
   [
    0,
    1.5,
    6,
    0,
    1,
    0,
    0,
    18
   ]
  ],
  "duration": 3,
  "note": "静止した広角から、一拍で望遠へ切り替える。"
 },
 {
  "id": "C064",
  "name": "スナップアーク",
  "cat": "高速演出",
  "effect": "切り返しと急な視軸変化で、拍頭や場面の転換点を強調する。",
  "use": "MVのアクセント・登場カット",
  "prompt": "Swing rapidly around the center between two held angles.",
  "flags": [
   "orbit",
   "whip"
  ],
  "path": [
   [
    -70,
    1.6,
    4
   ],
   [
    70,
    1.6,
    4
   ]
  ],
  "duration": 3,
  "note": "両端の角度で止まり、間の円弧だけ一気に走る。"
 },
 {
  "id": "C065",
  "name": "反動パン",
  "cat": "高速演出",
  "effect": "切り返しと急な視軸変化で、拍頭や場面の転換点を強調する。",
  "use": "MVのアクセント・登場カット",
  "prompt": "Swing past the intended mark and spring back to lock the framing.",
  "flags": [
   "snap"
  ],
  "path": [
   [
    0,
    1.5,
    5,
    -3
   ],
   [
    0,
    1.5,
    5,
    3.8
   ],
   [
    0,
    1.5,
    5,
    2.5
   ]
  ],
  "duration": 4.8,
  "note": "狙いを一度通り過ぎ、逆方向へ戻して止める。"
 },
 {
  "id": "C066",
  "name": "急降下ブーム",
  "cat": "高速演出",
  "effect": "切り返しと急な視軸変化で、拍頭や場面の転換点を強調する。",
  "use": "MVのアクセント・登場カット",
  "prompt": "Drop sharply from the overhead angle and catch the frame close to the floor.",
  "flags": [
   "whip"
  ],
  "path": [
   [
    1,
    7,
    4
   ],
   [
    1,
    0.65,
    3
   ]
  ],
  "duration": 3,
  "note": "上から急速に落とし、地面近くで止める。"
 },
 {
  "id": "C067",
  "name": "柱ワイプ",
  "cat": "空間通過",
  "effect": "重なりと遮蔽を手掛かりに、観客へ前景・中景・遠景を意識させる。",
  "use": "場所紹介・ワンカットの導入",
  "prompt": "Track sideways behind the near posts so their silhouettes briefly wipe across the view.",
  "flags": [],
  "path": [
   [
    -4,
    1.4,
    5
   ],
   [
    0,
    1.4,
    5
   ],
   [
    4,
    1.4,
    5
   ]
  ],
  "duration": 4.8,
  "note": "横へ移動しながら、手前の柱で人物を一時的に覆う。"
 },
 {
  "id": "C068",
  "name": "門をくぐる",
  "cat": "空間通過",
  "effect": "重なりと遮蔽を手掛かりに、観客へ前景・中景・遠景を意識させる。",
  "use": "場所紹介・ワンカットの導入",
  "prompt": "Move beneath the entrance beam and continue into the courtyard.",
  "flags": [],
  "path": [
   [
    0,
    1.5,
    9,
    0,
    1,
    -4
   ],
   [
    0,
    1.5,
    -1,
    0,
    1,
    -6
   ]
  ],
  "duration": 4.8,
  "note": "入口の梁の下から中庭へ続けて前進する。"
 },
 {
  "id": "C069",
  "name": "柱間スラローム",
  "cat": "空間通過",
  "effect": "重なりと遮蔽を手掛かりに、観客へ前景・中景・遠景を意識させる。",
  "use": "場所紹介・ワンカットの導入",
  "prompt": "Thread between alternating foreground markers along a serpentine path.",
  "flags": [],
  "path": [
   [
    -2,
    1.3,
    8
   ],
   [
    1,
    1.3,
    5
   ],
   [
    -1,
    1.3,
    2
   ],
   [
    1,
    1.3,
    -1,
    0,
    1,
    -5
   ]
  ],
  "duration": 7,
  "note": "手前の目印を左右交互に避けながら進む。"
 },
 {
  "id": "C070",
  "name": "遮蔽からのぞく",
  "cat": "空間通過",
  "effect": "重なりと遮蔽を手掛かりに、観客へ前景・中景・遠景を意識させる。",
  "use": "場所紹介・ワンカットの導入",
  "prompt": "Slide out from behind the near post until the center becomes visible.",
  "flags": [],
  "path": [
   [
    -3,
    1.5,
    3.8
   ],
   [
    -1.1,
    1.5,
    3.8
   ]
  ],
  "duration": 4.8,
  "note": "柱に重なった位置からわずかに滑り出て中央を開く。"
 },
 {
  "id": "C071",
  "name": "門手前で浮上",
  "cat": "空間通過",
  "effect": "重なりと遮蔽を手掛かりに、観客へ前景・中景・遠景を意識させる。",
  "use": "場所紹介・ワンカットの導入",
  "prompt": "Approach the threshold, climb above the beam and clear it from overhead.",
  "flags": [],
  "path": [
   [
    0,
    1.4,
    8
   ],
   [
    0,
    1.6,
    5
   ],
   [
    0,
    4.8,
    3
   ],
   [
    0,
    5,
    1
   ]
  ],
  "duration": 7,
  "note": "門前までは低く進み、直前で上昇して梁を越える。"
 },
 {
  "id": "C072",
  "name": "前景をかすめる",
  "cat": "空間通過",
  "effect": "重なりと遮蔽を手掛かりに、観客へ前景・中景・遠景を意識させる。",
  "use": "場所紹介・ワンカットの導入",
  "prompt": "Pass close to the right-hand post and angle inward after clearing it.",
  "flags": [],
  "path": [
   [
    3.7,
    0.9,
    6
   ],
   [
    2.7,
    0.9,
    3.4
   ],
   [
    2,
    1.4,
    1
   ]
  ],
  "duration": 4.8,
  "note": "右側の柱の近くを通り、抜けた後に中央へ寄る。"
 },
 {
  "id": "C073",
  "name": "遠景へ抜ける",
  "cat": "空間通過",
  "effect": "重なりと遮蔽を手掛かりに、観客へ前景・中景・遠景を意識させる。",
  "use": "場所紹介・ワンカットの導入",
  "prompt": "Continue past the middle plane toward the distant colonnade, keeping the sightline forward.",
  "flags": [],
  "path": [
   [
    -1,
    1.6,
    3,
    -1,
    1,
    -4
   ],
   [
    -1,
    1.6,
    -6,
    -1,
    1,
    -12
   ]
  ],
  "duration": 4.8,
  "note": "中景を通り抜けても視線を前に保ち、奥の列柱へ進む。"
 },
 {
  "id": "C074",
  "name": "上昇接近",
  "cat": "複合軌道",
  "effect": "高度・距離・方位を連動させ、一続きの動きで新しい情報を見せる。",
  "use": "MV・ゲームの導入・長回し",
  "prompt": "Approach along a diagonal while lifting from below the eye line to a high view.",
  "flags": [
   "orbit"
  ],
  "path": [
   [
    35,
    0.5,
    7
   ],
   [
    35,
    4,
    3
   ]
  ],
  "duration": 4.8,
  "note": "同じ方位で低い遠景から高い寄りへ上昇する。"
 },
 {
  "id": "C075",
  "name": "下降旋回",
  "cat": "複合軌道",
  "effect": "高度・距離・方位を連動させ、一続きの動きで新しい情報を見せる。",
  "use": "MV・ゲームの導入・長回し",
  "prompt": "Circle around the center while descending toward eye level.",
  "flags": [
   "orbit"
  ],
  "path": [
   [
    -80,
    5,
    5
   ],
   [
    95,
    1,
    3.5
   ]
  ],
  "duration": 4.8,
  "note": "高い位置から旋回し、人物の目線まで降りる。"
 },
 {
  "id": "C076",
  "name": "追従旋回",
  "cat": "複合軌道",
  "effect": "高度・距離・方位を連動させ、一続きの動きで新しい情報を見せる。",
  "use": "MV・ゲームの導入・長回し",
  "prompt": "Orbit from one flank to the other while translating with the moving subject.",
  "flags": [
   "orbit",
   "follow"
  ],
  "path": [
   [
    -90,
    1.8,
    3
   ],
   [
    90,
    1.8,
    3
   ]
  ],
  "duration": 4.8,
  "note": "動く人物を中心に横から横へ回り込む。"
 },
 {
  "id": "C077",
  "name": "八の字ドリー",
  "cat": "複合軌道",
  "effect": "高度・距離・方位を連動させ、一続きの動きで新しい情報を見せる。",
  "use": "MV・ゲームの導入・長回し",
  "prompt": "Weave across the center line, looping outward and returning through the crossover.",
  "flags": [],
  "path": [
   [
    -3,
    1.7,
    4
   ],
   [
    0,
    2,
    3
   ],
   [
    3,
    1.7,
    5
   ],
   [
    0,
    2,
    7
   ],
   [
    -3,
    1.7,
    4
   ],
   [
    0,
    2,
    3
   ]
  ],
  "duration": 7,
  "note": "中央線を繰り返し横切り、近側と遠側のループをつなぐ。"
 },
 {
  "id": "C078",
  "name": "斜上から背面へ",
  "cat": "複合軌道",
  "effect": "高度・距離・方位を連動させ、一続きの動きで新しい情報を見せる。",
  "use": "MV・ゲームの導入・長回し",
  "prompt": "Descend from a high frontal quarter and finish directly behind the center.",
  "flags": [
   "orbit"
  ],
  "path": [
   [
    40,
    5,
    6
   ],
   [
    130,
    3,
    4
   ],
   [
    185,
    1.6,
    3
   ]
  ],
  "duration": 4.8,
  "note": "高い正面斜めから下降しつつ背面へ抜ける。"
 },
 {
  "id": "C079",
  "name": "リフトからパン",
  "cat": "複合軌道",
  "effect": "高度・距離・方位を連動させ、一続きの動きで新しい情報を見せる。",
  "use": "MV・ゲームの導入・長回し",
  "prompt": "Lift vertically with a level gaze, then pivot toward the central action.",
  "flags": [],
  "path": [
   [
    -3,
    0.4,
    5,
    -3,
    0.4
   ],
   [
    -3,
    3,
    5,
    -3,
    3
   ],
   [
    -3,
    3,
    5,
    2,
    1
   ]
  ],
  "duration": 4.8,
  "note": "先に高さを変え、続けて横へ首を振る。"
 },
 {
  "id": "C080",
  "name": "レールからブーム",
  "cat": "複合軌道",
  "effect": "高度・距離・方位を連動させ、一続きの動きで新しい情報を見せる。",
  "use": "MV・ゲームの導入・長回し",
  "prompt": "Start with a straight lateral run and blend into an upward boom.",
  "flags": [],
  "path": [
   [
    -4,
    1.5,
    5
   ],
   [
    1,
    1.5,
    5
   ],
   [
    3,
    4,
    4
   ]
  ],
  "duration": 4.8,
  "note": "横レールの直線を斜め上に向くブームの動きにつなぐ。"
 },
 {
  "id": "C081",
  "name": "沈み込みから旋回",
  "cat": "複合軌道",
  "effect": "高度・距離・方位を連動させ、一続きの動きで新しい情報を見せる。",
  "use": "MV・ゲームの導入・長回し",
  "prompt": "Descend toward a low eye line, then carry the framing into a low quarter orbit.",
  "flags": [
   "orbit"
  ],
  "path": [
   [
    0,
    3,
    5
   ],
   [
    0,
    0.7,
    4
   ],
   [
    90,
    0.7,
    4
   ]
  ],
  "duration": 4.8,
  "note": "まず低い位置へ沈み、同じ低さで人物の横へ回り込む。"
 },
 {
  "id": "C082",
  "name": "溜めから加速",
  "cat": "速度制御",
  "effect": "動き出しと止まり方に時間差を付けて、緊張・解放・余韻を作る。",
  "use": "登場の溜め・音楽との同期",
  "prompt": "Linger in the wide frame and accelerate continuously toward the center.",
  "flags": [
   "accel"
  ],
  "path": [
   [
    0,
    1.6,
    8
   ],
   [
    0,
    1.6,
    2.3
   ]
  ],
  "duration": 4.8,
  "note": "遠い位置でゆっくり動き始め、終端へ向けて加速する。"
 },
 {
  "id": "C083",
  "name": "減速着座",
  "cat": "速度制御",
  "effect": "動き出しと止まり方に時間差を付けて、緊張・解放・余韻を作る。",
  "use": "登場の溜め・音楽との同期",
  "prompt": "Enter briskly along the rail and bleed off speed into a still composition.",
  "flags": [
   "brake"
  ],
  "path": [
   [
    -4,
    1.8,
    5
   ],
   [
    1,
    1.8,
    4
   ]
  ],
  "duration": 4.8,
  "note": "勢いよく横から入り、摩擦で速度を失うように着座する。"
 },
 {
  "id": "C084",
  "name": "段階的な寄り",
  "cat": "速度制御",
  "effect": "動き出しと止まり方に時間差を付けて、緊張・解放・余韻を作る。",
  "use": "登場の溜め・音楽との同期",
  "prompt": "Advance to a middle distance, pause, then make a second push to a tight frame.",
  "flags": [],
  "path": [
   [
    0,
    1.6,
    8
   ],
   [
    0,
    1.6,
    5
   ],
   [
    0,
    1.6,
    5
   ],
   [
    0,
    1.6,
    2.8
   ]
  ],
  "duration": 7,
  "note": "中距離で完全に静止してから、二段目の寄りを始める。"
 },
 {
  "id": "C085",
  "name": "慣性オーバーラン",
  "cat": "速度制御",
  "effect": "動き出しと止まり方に時間差を付けて、緊張・解放・余韻を作る。",
  "use": "登場の溜め・音楽との同期",
  "prompt": "Carry the lateral move slightly beyond the destination, then drift back into alignment.",
  "flags": [],
  "path": [
   [
    -5,
    1.5,
    4
   ],
   [
    1.4,
    1.5,
    4
   ],
   [
    0.6,
    1.5,
    4
   ]
  ],
  "duration": 4.8,
  "note": "目的位置を横に行き過ぎてから、少し戻って収束する。"
 },
 {
  "id": "C086",
  "name": "急停止ホールド",
  "cat": "速度制御",
  "effect": "動き出しと止まり方に時間差を付けて、緊張・解放・余韻を作る。",
  "use": "登場の溜め・音楽との同期",
  "prompt": "Travel straight in and arrest the motion at a fixed mark, holding there afterward.",
  "flags": [],
  "path": [
   [
    0,
    1.7,
    7
   ],
   [
    0,
    1.7,
    3
   ],
   [
    0,
    1.7,
    3
   ]
  ],
  "duration": 4.8,
  "note": "寄り切った点で運動を断ち、残りの時間を静止させる。"
 },
 {
  "id": "C087",
  "name": "呼吸ドリー",
  "cat": "速度制御",
  "effect": "動き出しと止まり方に時間差を付けて、緊張・解放・余韻を作る。",
  "use": "登場の溜め・音楽との同期",
  "prompt": "Ease repeatedly closer and farther in a breathing cadence.",
  "flags": [
   "smooth"
  ],
  "path": [
   [
    0,
    1.5,
    4
   ],
   [
    0,
    1.5,
    3.4
   ],
   [
    0,
    1.5,
    4
   ],
   [
    0,
    1.5,
    3.4
   ],
   [
    0,
    1.5,
    4
   ]
  ],
  "duration": 7,
  "note": "近づいて離れる一組を繰り返し、呼吸のような画面変化を作る。"
 },
 {
  "id": "C088",
  "name": "中間バースト",
  "cat": "速度制御",
  "effect": "動き出しと止まり方に時間差を付けて、緊張・解放・余韻を作る。",
  "use": "登場の溜め・音楽との同期",
  "prompt": "Start with a creeping slide, surge through the midpoint and return to a creeping finish.",
  "flags": [
   "burst"
  ],
  "path": [
   [
    -5,
    2,
    5
   ],
   [
    5,
    2,
    5
   ]
  ],
  "duration": 4.8,
  "note": "始点と終点は遅く、横断の中央だけを加速させる。"
 },
 {
  "id": "C089",
  "name": "ハンドヘルド",
  "cat": "特殊演出",
  "effect": "視点の安定と意図的なずれを比較し、主観性や時間感覚を調整する。",
  "use": "夢・主観映像・舞台の強調",
  "prompt": "Float around the resting frame with small irregular shifts in aim and camera position.",
  "flags": [
   "hand"
  ],
  "path": [
   [
    0.3,
    1.6,
    4
   ]
  ],
  "duration": 4.8,
  "note": "小さな位置の揺れと注視点の揺れを別周期で重ねる。"
 },
 {
  "id": "C090",
  "name": "被写体固定マウント",
  "cat": "特殊演出",
  "effect": "視点の安定と意図的なずれを比較し、主観性や時間感覚を調整する。",
  "use": "夢・主観映像・舞台の強調",
  "prompt": "Lock the camera to the moving subject so surrounding space travels behind a stable center.",
  "flags": [
   "follow"
  ],
  "path": [
   [
    0,
    1.45,
    1.7,
    0,
    1.45
   ]
  ],
  "duration": 4.8,
  "note": "移動する人物とカメラを一体化し、背景だけを動かす。"
 },
 {
  "id": "C091",
  "name": "時間停止風旋回",
  "cat": "特殊演出",
  "effect": "視点の安定と意図的なずれを比較し、主観性や時間感覚を調整する。",
  "use": "夢・主観映像・舞台の強調",
  "prompt": "Circle a suspended pose while the subject stays frozen above its ground mark.",
  "flags": [
   "orbit",
   "freeze"
  ],
  "path": [
   [
    0,
    1.4,
    4
   ],
   [
    230,
    2.6,
    4
   ]
  ],
  "duration": 4.8,
  "note": "空中に静止した人物の周囲をカメラだけが回り込む。"
 },
 {
  "id": "C092",
  "name": "水平線保持旋回",
  "cat": "特殊演出",
  "effect": "視点の安定と意図的なずれを比較し、主観性や時間感覚を調整する。",
  "use": "夢・主観映像・舞台の強調",
  "prompt": "Orbit at a high angle with the horizon held level and the gaze offset toward the distant architecture.",
  "flags": [
   "orbit",
   "offset"
  ],
  "path": [
   [
    -90,
    3,
    4
   ],
   [
    90,
    3,
    4
   ]
  ],
  "duration": 4.8,
  "note": "旋回中も水平を保ち、中心から注視点をずらして遠景を見せる。"
 },
 {
  "id": "C093",
  "name": "揺り戻しロール",
  "cat": "特殊演出",
  "effect": "視点の安定と意図的なずれを比較し、主観性や時間感覚を調整する。",
  "use": "夢・主観映像・舞台の強調",
  "prompt": "Let the horizon rock through progressively smaller angles before it comes to rest.",
  "flags": [],
  "path": [
   [
    0,
    2,
    5,
    0,
    1,
    0,
    -18
   ],
   [
    0,
    2,
    5,
    0,
    1,
    0,
    11
   ],
   [
    0,
    2,
    5,
    0,
    1,
    0,
    -5
   ],
   [
    0,
    2,
    5,
    0,
    1,
    0,
    0
   ]
  ],
  "duration": 7,
  "note": "水平線を左右交互に揺り返し、角度を小さくして静める。"
 },
 {
  "id": "C094",
  "name": "追従の遅れ",
  "cat": "特殊演出",
  "effect": "視点の安定と意図的なずれを比較し、主観性や時間感覚を調整する。",
  "use": "夢・主観映像・舞台の強調",
  "prompt": "Follow a turning subject with delayed heading so the framing briefly trails before catching up.",
  "flags": [
   "lag"
  ],
  "path": [
   [
    2,
    2,
    -3
   ]
  ],
  "duration": 4.8,
  "note": "曲がった進路にカメラの方位が遅れて反応する。"
 },
 {
  "id": "C095",
  "name": "視線の受け渡し",
  "cat": "特殊演出",
  "effect": "視点の安定と意図的なずれを比較し、主観性や時間感覚を調整する。",
  "use": "夢・主観映像・舞台の強調",
  "prompt": "Pan to the middle mark, hold briefly, then pass the gaze to the far side.",
  "flags": [],
  "path": [
   [
    2,
    1.7,
    5,
    -3
   ],
   [
    2,
    1.7,
    5,
    0
   ],
   [
    2,
    1.7,
    5,
    0
   ],
   [
    2,
    1.7,
    5,
    3
   ]
  ],
  "duration": 7,
  "note": "中継点で視線を一度止め、反対側の目印へ手渡す。"
 },
 {
  "id": "C096",
  "name": "カメラバンク旋回",
  "cat": "特殊演出",
  "effect": "視点の安定と意図的なずれを比較し、主観性や時間感覚を調整する。",
  "use": "夢・主観映像・舞台の強調",
  "prompt": "Bank into the arc and level the horizon as the circular move ends.",
  "flags": [
   "orbit"
  ],
  "path": [
   [
    -60,
    2,
    4,
    0,
    1,
    0,
    0
   ],
   [
    0,
    2,
    4,
    0,
    1,
    0,
    22
   ],
   [
    70,
    2,
    4,
    0,
    1,
    0,
    0
   ]
  ],
  "duration": 4.8,
  "note": "円弧の途中で水平線を内へ倒し、終端で水平に戻す。"
 }
];