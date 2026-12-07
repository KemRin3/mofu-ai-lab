const lightingCatalog=[
 {
  "id": "LT001",
  "name": "単灯キー",
  "cat": "基本照明",
  "scene": "face",
  "use": "人物紹介・照明の比較基準",
  "flags": {},
  "note": "片側から一灯を向け、鼻と頬にできる陰を基準にする。",
  "positive": "single off-axis key, one consistent family of cast shadows",
  "lights": [
   {
    "source": "key",
    "shape": "area",
    "position": [
     -1,
     0.95,
     1.6
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.7,
    "color": "#ffe7d3",
    "size": 0.23,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain single off-axis key, one consistent family of cast shadows throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT002",
  "name": "キーとフィル",
  "cat": "基本照明",
  "scene": "face",
  "use": "人物紹介・照明の比較基準",
  "flags": {},
  "note": "反対側から弱く補い、鼻の陰を残しながら両目を読ませる。",
  "positive": "directional key and low opposing fill preserving facial relief",
  "lights": [
   {
    "source": "key",
    "shape": "area",
    "position": [
     -1,
     0.95,
     1.6
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.7,
    "color": "#ffe7d3",
    "size": 0.23,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "fill",
    "shape": "area",
    "position": [
     1,
     0.23,
     1.75
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.55,
    "color": "#d9e8ff",
    "size": 0.6,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain directional key and low opposing fill preserving facial relief throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT003",
  "name": "三点照明",
  "cat": "基本照明",
  "scene": "face",
  "use": "人物紹介・照明の比較基準",
  "flags": {},
  "note": "顔の立体感を保ち、奥側の光で髪と肩を背景から離す。",
  "positive": "three-point key, fill and back edge separation",
  "lights": [
   {
    "source": "key",
    "shape": "area",
    "position": [
     -1,
     0.95,
     1.6
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.7,
    "color": "#ffe7d3",
    "size": 0.23,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "fill",
    "shape": "area",
    "position": [
     1,
     0.23,
     1.75
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.55,
    "color": "#d9e8ff",
    "size": 0.6,
    "cone": 1.2,
    "role": "補助光"
   },
   {
    "source": "rim",
    "shape": "strip",
    "position": [
     1,
     0.65,
     -0.44
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.7,
    "color": "#ffe4bd",
    "size": 0.2,
    "cone": 1.2,
    "role": "逆光"
   }
  ],
  "temporal": "",
  "movie": "Maintain three-point key, fill and back edge separation throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT004",
  "name": "背景灯を加えた四点",
  "cat": "基本照明",
  "scene": "face",
  "use": "人物紹介・照明の比較基準",
  "flags": {},
  "note": "顔の露出とは独立に背景の明るさを持ち上げる。",
  "positive": "independent background pool behind a three-point portrait",
  "lights": [
   {
    "source": "key",
    "shape": "area",
    "position": [
     -1,
     0.95,
     1.6
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.7,
    "color": "#ffe7d3",
    "size": 0.23,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "fill",
    "shape": "area",
    "position": [
     1,
     0.23,
     1.75
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.55,
    "color": "#d9e8ff",
    "size": 0.6,
    "cone": 1.2,
    "role": "補助光"
   },
   {
    "source": "rim",
    "shape": "strip",
    "position": [
     1,
     0.65,
     -0.44
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.7,
    "color": "#ffe4bd",
    "size": 0.2,
    "cone": 1.2,
    "role": "逆光"
   },
   {
    "source": "wall",
    "shape": "spot",
    "position": [
     0.45,
     0.44,
     0.52
    ],
    "target": [
     0,
     0.2,
     -1.94
    ],
    "power": 2.1,
    "color": "#ffe7d1",
    "size": 0.28,
    "cone": 0.9,
    "role": "背景灯"
   }
  ],
  "temporal": "",
  "movie": "Maintain independent background pool behind a three-point portrait throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT005",
  "name": "クロスキー",
  "cat": "基本照明",
  "scene": "face",
  "use": "人物紹介・照明の比較基準",
  "flags": {},
  "note": "前方の斜光と逆側の後光を交差させ、二方向の縁を作る。",
  "positive": "crossed diagonal key and rear light defining opposite planes",
  "lights": [
   {
    "source": "cross",
    "shape": "point",
    "position": [
     1.3,
     0.45,
     1.15
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.55,
    "color": "#ffdec7",
    "size": 0.09,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "rimleft",
    "shape": "strip",
    "position": [
     -0.88,
     0.34,
     -0.65
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.2,
    "color": "#ddeaff",
    "size": 0.3,
    "cone": 1.2,
    "role": "逆光"
   }
  ],
  "temporal": "",
  "movie": "Maintain crossed diagonal key and rear light defining opposite planes throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT006",
  "name": "トップと床返し",
  "cat": "基本照明",
  "scene": "face",
  "use": "人物紹介・照明の比較基準",
  "flags": {},
  "note": "頭頂から落ちた陰を床からの返りで薄く起こす。",
  "positive": "overhead source with bounced light under the chin",
  "lights": [
   {
    "source": "top",
    "shape": "disk",
    "position": [
     0.04,
     1.58,
     0.05
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2,
    "color": "#fff0d6",
    "size": 0.25,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "floor",
    "shape": "area",
    "position": [
     0.1,
     -0.96,
     0.64
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.56,
    "color": "#e5bd97",
    "size": 0.83,
    "cone": 1.2,
    "role": "反射面"
   }
  ],
  "temporal": "",
  "movie": "Maintain overhead source with bounced light under the chin throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT007",
  "name": "大面積の片側包囲",
  "cat": "基本照明",
  "scene": "face",
  "use": "人物紹介・照明の比較基準",
  "flags": {
   "ambient": 0.025
  },
  "note": "面光源を寄せ、反対側の補助を切って丸みを残す。",
  "positive": "close wrapping softbox with negative fill on the far side",
  "lights": [
   {
    "source": "wrap",
    "shape": "area",
    "position": [
     -0.6,
     0.54,
     0.95
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.85,
    "color": "#ffeada",
    "size": 0.84,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "neg",
    "shape": "flag",
    "position": [
     0.78,
     0.12,
     0.24
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.57,
    "color": "#30384b",
    "size": 0.51,
    "cone": 1.2,
    "role": "遮光板"
   }
  ],
  "temporal": "",
  "movie": "Maintain close wrapping softbox with negative fill on the far side throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT008",
  "name": "カメラ軸上の正面光",
  "cat": "光源方向",
  "scene": "figure",
  "use": "登場・動作のシルエット確認",
  "flags": {},
  "note": "衣装の模様を読みやすくし、投影される影を身体の背後へ隠す。",
  "positive": "frontal axis light, low visible side shadow",
  "lights": [
   {
    "source": "front",
    "shape": "disk",
    "position": [
     0.02,
     0.1,
     1.85
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.65,
    "color": "#fff0e0",
    "size": 0.24,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain frontal axis light, low visible side shadow throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT009",
  "name": "真横の側光",
  "cat": "光源方向",
  "scene": "figure",
  "use": "登場・動作のシルエット確認",
  "flags": {},
  "note": "片側の袖と頬骨を拾い、反対半身を陰へ沈める。",
  "positive": "lateral key dividing the body into lit and shaded planes",
  "lights": [
   {
    "source": "side",
    "shape": "area",
    "position": [
     -1.35,
     0.23,
     0.12
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2,
    "color": "#ffe3c4",
    "size": 0.25,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain lateral key dividing the body into lit and shaded planes throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT010",
  "name": "水平逆光",
  "cat": "光源方向",
  "scene": "figure",
  "use": "登場・動作のシルエット確認",
  "flags": {
   "ambient": 0.035
  },
  "note": "正面の情報を抑えて肩と髪の外周へ光を集める。",
  "positive": "horizontal backlight outlining hair and shoulders",
  "lights": [
   {
    "source": "back",
    "shape": "disk",
    "position": [
     0.05,
     0.43,
     -0.88
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 4,
    "color": "#ffe2b9",
    "size": 0.36,
    "cone": 1.2,
    "role": "逆光"
   }
  ],
  "temporal": "",
  "movie": "Maintain horizontal backlight outlining hair and shoulders throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT011",
  "name": "天井直下",
  "cat": "光源方向",
  "scene": "figure",
  "use": "登場・動作のシルエット確認",
  "flags": {},
  "note": "頭や肩の上面が明るく、眼窩と襟の下が沈む。",
  "positive": "vertical overhead light, dark eye sockets and undercuts",
  "lights": [
   {
    "source": "top",
    "shape": "disk",
    "position": [
     0.04,
     1.58,
     0.05
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2,
    "color": "#fff0d6",
    "size": 0.25,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain vertical overhead light, dark eye sockets and undercuts throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT012",
  "name": "足元のアップライト",
  "cat": "光源方向",
  "scene": "figure",
  "use": "登場・動作のシルエット確認",
  "flags": {},
  "note": "顎下を照らし、通常とは逆に鼻の上へ影を押し上げる。",
  "positive": "uplight from foot level reversing the usual facial shadows",
  "lights": [
   {
    "source": "under",
    "shape": "point",
    "position": [
     0.02,
     -1.25,
     0.52
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.91,
    "color": "#ffe3c4",
    "size": 0.12,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain uplight from foot level reversing the usual facial shadows throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT013",
  "name": "斜め後方の高所光",
  "cat": "光源方向",
  "scene": "figure",
  "use": "登場・動作のシルエット確認",
  "flags": {},
  "note": "片方の肩と頭頂をつないで背面の厚みを見せる。",
  "positive": "elevated rear-quarter light across crown and shoulder",
  "lights": [
   {
    "source": "highback",
    "shape": "disk",
    "position": [
     -0.61,
     1.25,
     -0.67
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 3.27,
    "color": "#fff0c9",
    "size": 0.28,
    "cone": 1.2,
    "role": "逆光"
   },
   {
    "source": "fill",
    "shape": "area",
    "position": [
     1,
     0.23,
     1.75
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.55,
    "color": "#d9e8ff",
    "size": 0.6,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain elevated rear-quarter light across crown and shoulder throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT014",
  "name": "床面すれすれの横光",
  "cat": "光源方向",
  "scene": "figure",
  "use": "登場・動作のシルエット確認",
  "flags": {},
  "note": "足元の凹凸が長い影を引き、胴より床に視線を誘う。",
  "positive": "low grazing light raking across the floor",
  "lights": [
   {
    "source": "rake",
    "shape": "point",
    "position": [
     -1.55,
     -0.48,
     0.32
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.64,
    "color": "#ffdaa3",
    "size": 0.05,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain low grazing light raking across the floor throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT015",
  "name": "レンブラント",
  "cat": "ポートレート照明",
  "scene": "face",
  "use": "顔の骨格・表情・瞳の見せ方",
  "flags": {
   "ambient": 0.045
  },
  "note": "鼻の影を頬の影につなげ、暗い側の目の下に光を残す。",
  "positive": "high oblique key, nose shadow meeting cheek shadow, a small triangle of cheek light",
  "lights": [
   {
    "source": "rembrandt",
    "shape": "area",
    "position": [
     -1.28,
     1.12,
     0.93
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.15,
    "color": "#ffe6cf",
    "size": 0.15,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain high oblique key, nose shadow meeting cheek shadow, a small triangle of cheek light throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT016",
  "name": "ループ",
  "cat": "ポートレート照明",
  "scene": "face",
  "use": "顔の骨格・表情・瞳の見せ方",
  "flags": {},
  "note": "鼻の小さな影を斜め下へ落とし、頬の影から離す。",
  "positive": "loop lighting with a short detached nose shadow",
  "lights": [
   {
    "source": "loop",
    "shape": "area",
    "position": [
     -0.72,
     0.74,
     1.62
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.82,
    "color": "#ffead8",
    "size": 0.22,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "fill",
    "shape": "area",
    "position": [
     1,
     0.23,
     1.75
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.55,
    "color": "#d9e8ff",
    "size": 0.6,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain loop lighting with a short detached nose shadow throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT017",
  "name": "バタフライ",
  "cat": "ポートレート照明",
  "scene": "face",
  "use": "顔の骨格・表情・瞳の見せ方",
  "flags": {},
  "note": "正面上方から両頬をそろえ、鼻の真下に影を置く。",
  "positive": "centered high beauty key, butterfly shadow directly beneath the nose",
  "lights": [
   {
    "source": "beauty",
    "shape": "disk",
    "position": [
     0.01,
     1.15,
     1.27
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.03,
    "color": "#fff0d8",
    "size": 0.43,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain centered high beauty key, butterfly shadow directly beneath the nose throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT018",
  "name": "スプリット",
  "cat": "ポートレート照明",
  "scene": "face",
  "use": "顔の骨格・表情・瞳の見せ方",
  "flags": {
   "ambient": 0.025
  },
  "note": "光を顔の横に置き、鼻筋を境に明暗を二分する。",
  "positive": "split lighting across the facial midline",
  "lights": [
   {
    "source": "split",
    "shape": "point",
    "position": [
     -1.65,
     0.12,
     0.065
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.45,
    "color": "#ffdfc5",
    "size": 0.06,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain split lighting across the facial midline throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT019",
  "name": "クラムシェル",
  "cat": "ポートレート照明",
  "scene": "face",
  "use": "顔の骨格・表情・瞳の見せ方",
  "flags": {},
  "note": "上のキーで頬を立て、下の反射面で眼窩と顎の影を開く。",
  "positive": "clamshell lighting with an upper beauty source and lower reflector",
  "lights": [
   {
    "source": "beauty",
    "shape": "disk",
    "position": [
     0.01,
     1.15,
     1.27
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.03,
    "color": "#fff0d8",
    "size": 0.43,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "shell",
    "shape": "disk",
    "position": [
     0.01,
     -0.72,
     1.12
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.68,
    "color": "#fff0d4",
    "size": 0.53,
    "cone": 1.2,
    "role": "反射面"
   }
  ],
  "temporal": "",
  "movie": "Maintain clamshell lighting with an upper beauty source and lower reflector throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT020",
  "name": "アイライト",
  "cat": "ポートレート照明",
  "scene": "face",
  "use": "顔の骨格・表情・瞳の見せ方",
  "flags": {},
  "note": "広い顔光に小さな軸上灯を加え、眼球の反射点を強める。",
  "positive": "soft facial key with a focused on-axis eye light",
  "lights": [
   {
    "source": "soft",
    "shape": "area",
    "position": [
     -0.48,
     0.58,
     1.48
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.65,
    "color": "#fff1e4",
    "size": 0.55,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "eye",
    "shape": "spot",
    "position": [
     0.14,
     0.23,
     0.88
    ],
    "target": [
     -0.02,
     0.18,
     0.25
    ],
    "power": 0.59,
    "color": "#f5fcff",
    "size": 0.055,
    "cone": 0.28,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain soft facial key with a focused on-axis eye light throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT021",
  "name": "ヘアライト分離",
  "cat": "ポートレート照明",
  "scene": "face",
  "use": "顔の骨格・表情・瞳の見せ方",
  "flags": {},
  "note": "顔の明暗とは別に、頭頂から後ろ髪だけを拾う。",
  "positive": "localized overhead hair light separated from the facial key",
  "lights": [
   {
    "source": "loop",
    "shape": "area",
    "position": [
     -0.72,
     0.74,
     1.62
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.82,
    "color": "#ffead8",
    "size": 0.22,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "hair",
    "shape": "spot",
    "position": [
     0.14,
     0.98,
     -0.18
    ],
    "target": [
     0,
     0.45,
     0.02
    ],
    "power": 2.6,
    "color": "#ffe6c3",
    "size": 0.14,
    "cone": 0.62,
    "role": "逆光"
   }
  ],
  "temporal": "",
  "movie": "Maintain localized overhead hair light separated from the facial key throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT022",
  "name": "フェイススリット",
  "cat": "ポートレート照明",
  "scene": "face",
  "use": "顔の骨格・表情・瞳の見せ方",
  "flags": {
   "pattern": "slit",
   "ambient": 0.025
  },
  "note": "細い水平帯を両目の高さに通し、額と頬下を暗く残す。",
  "positive": "narrow horizontal light slit exposing the eyes",
  "lights": [
   {
    "source": "slit",
    "shape": "spot",
    "position": [
     0.02,
     0.21,
     1.35
    ],
    "target": [
     0,
     0.19,
     0.23
    ],
    "power": 2.45,
    "color": "#ffe5b7",
    "size": 0.08,
    "cone": 0.58,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain narrow horizontal light slit exposing the eyes throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT023",
  "name": "片側ストリップリム",
  "cat": "リムライト",
  "scene": "figure",
  "use": "黒背景・舞台の登場・輪郭分離",
  "flags": {
   "ambient": 0.021
  },
  "note": "後方の縦長灯で片側の肩から腕までをつなぐ。",
  "positive": "one-sided strip rim running down the shoulder and sleeve",
  "lights": [
   {
    "source": "rim",
    "shape": "strip",
    "position": [
     1,
     0.65,
     -0.44
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.7,
    "color": "#ffe4bd",
    "size": 0.2,
    "cone": 1.2,
    "role": "逆光"
   }
  ],
  "temporal": "",
  "movie": "Maintain one-sided strip rim running down the shoulder and sleeve throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT024",
  "name": "両側エッジ",
  "cat": "リムライト",
  "scene": "figure",
  "use": "黒背景・舞台の登場・輪郭分離",
  "flags": {
   "ambient": 0.02
  },
  "note": "左右の後方灯で正面を起こさず二本の縁を作る。",
  "positive": "paired opposing edge lights with a dark front",
  "lights": [
   {
    "source": "rim",
    "shape": "strip",
    "position": [
     1,
     0.65,
     -0.44
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.7,
    "color": "#ffe4bd",
    "size": 0.2,
    "cone": 1.2,
    "role": "逆光"
   },
   {
    "source": "rimleft",
    "shape": "strip",
    "position": [
     -0.88,
     0.34,
     -0.65
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.2,
    "color": "#ddeaff",
    "size": 0.3,
    "cone": 1.2,
    "role": "逆光"
   }
  ],
  "temporal": "",
  "movie": "Maintain paired opposing edge lights with a dark front throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT025",
  "name": "上下分離リム",
  "cat": "リムライト",
  "scene": "figure",
  "use": "黒背景・舞台の登場・輪郭分離",
  "flags": {
   "ambient": 0.028
  },
  "note": "頭頂と脚の後ろへ別々の光を置き、床から全身を分ける。",
  "positive": "separate crown and low leg rims",
  "lights": [
   {
    "source": "highback",
    "shape": "disk",
    "position": [
     -0.61,
     1.25,
     -0.67
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 3.27,
    "color": "#fff0c9",
    "size": 0.28,
    "cone": 1.2,
    "role": "逆光"
   },
   {
    "source": "lowback",
    "shape": "strip",
    "position": [
     -0.48,
     -0.67,
     -0.42
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.93,
    "color": "#bbdfff",
    "size": 0.18,
    "cone": 1.2,
    "role": "逆光"
   }
  ],
  "temporal": "",
  "movie": "Maintain separate crown and low leg rims throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT026",
  "name": "異色クロスリム",
  "cat": "リムライト",
  "scene": "figure",
  "use": "黒背景・舞台の登場・輪郭分離",
  "flags": {
   "ambient": 0.023
  },
  "note": "左右後方の異なる色が肩の左右で交わる。",
  "positive": "opposing cyan and crimson rear edges converging at the shoulders",
  "lights": [
   {
    "source": "cyanrim",
    "shape": "strip",
    "position": [
     1.08,
     0.41,
     -0.52
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 3.28,
    "color": "#43e6f3",
    "size": 0.29,
    "cone": 1.2,
    "role": "逆光"
   },
   {
    "source": "redrim",
    "shape": "strip",
    "position": [
     -0.94,
     0.68,
     -0.48
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 3.62,
    "color": "#ff365b",
    "size": 0.26,
    "cone": 1.2,
    "role": "逆光"
   }
  ],
  "temporal": "",
  "movie": "Maintain opposing cyan and crimson rear edges converging at the shoulders throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT027",
  "name": "髪限定の縁光",
  "cat": "リムライト",
  "scene": "figure",
  "use": "黒背景・舞台の登場・輪郭分離",
  "flags": {
   "ambient": 0.045
  },
  "note": "後方高所の狭い光で髪の外周にだけ山を作る。",
  "positive": "restricted crown rim with unlit lower body",
  "lights": [
   {
    "source": "hair",
    "shape": "spot",
    "position": [
     0.14,
     0.98,
     -0.18
    ],
    "target": [
     0,
     0.45,
     0.02
    ],
    "power": 2.6,
    "color": "#ffe6c3",
    "size": 0.14,
    "cone": 0.62,
    "role": "逆光"
   }
  ],
  "temporal": "",
  "movie": "Maintain restricted crown rim with unlit lower body throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT028",
  "name": "輪郭だけの抽出",
  "cat": "リムライト",
  "scene": "figure",
  "use": "黒背景・舞台の登場・輪郭分離",
  "flags": {
   "style": "edge",
   "bg": "black"
  },
  "note": "外周を視線角で抽出し、面の内部を黒く保つ。",
  "positive": "graphic contour-only rim around a black interior",
  "lights": [
   {
    "source": "back",
    "shape": "disk",
    "position": [
     0.05,
     0.43,
     -0.88
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 4,
    "color": "#ffe2b9",
    "size": 0.36,
    "cone": 1.2,
    "role": "逆光"
   }
  ],
  "temporal": "",
  "movie": "Maintain graphic contour-only rim around a black interior throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "作画上の照明表現",
  "duration": 0
 },
 {
  "id": "LT029",
  "name": "逆光ハレーション",
  "cat": "リムライト",
  "scene": "figure",
  "use": "黒背景・舞台の登場・輪郭分離",
  "flags": {
   "halo": 1
  },
  "note": "強い背後灯の周囲ににじみを重ね、縁を白く溶かす。",
  "positive": "halation from an intense back source bleeding across the silhouette",
  "lights": [
   {
    "source": "back",
    "shape": "disk",
    "position": [
     0.05,
     0.43,
     -0.88
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 4,
    "color": "#ffe2b9",
    "size": 0.36,
    "cone": 1.2,
    "role": "逆光"
   },
   {
    "source": "rim",
    "shape": "strip",
    "position": [
     1,
     0.65,
     -0.44
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.7,
    "color": "#ffe4bd",
    "size": 0.2,
    "cone": 1.2,
    "role": "逆光"
   }
  ],
  "temporal": "",
  "movie": "Maintain halation from an intense back source bleeding across the silhouette throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT030",
  "name": "裸電球",
  "cat": "光源形状",
  "scene": "material",
  "use": "商品・金属の反射像",
  "flags": {},
  "note": "小さい光源の反射を点で読み、投影影を締める。",
  "positive": "bare point source with compact glints",
  "lights": [
   {
    "source": "point",
    "shape": "point",
    "position": [
     -0.69,
     0.7,
     1.07
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.8,
    "color": "#ffe4bb",
    "size": 0.025,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain bare point source with compact glints throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT031",
  "name": "大窓面光源",
  "cat": "光源形状",
  "scene": "material",
  "use": "商品・金属の反射像",
  "flags": {},
  "note": "広い面からの入射で金属に面の映り込みを作る。",
  "positive": "broad rectangular window reflections on polished surfaces",
  "lights": [
   {
    "source": "window",
    "shape": "area",
    "position": [
     -0.94,
     0.64,
     0.78
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.9,
    "color": "#cde6ff",
    "size": 0.72,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain broad rectangular window reflections on polished surfaces throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT032",
  "name": "縦ストリップ",
  "cat": "光源形状",
  "scene": "material",
  "use": "商品・金属の反射像",
  "flags": {},
  "note": "縦に伸びる反射で円筒や球の曲率を読む。",
  "positive": "tall strip reflections describing surface curvature",
  "lights": [
   {
    "source": "strip",
    "shape": "strip",
    "position": [
     -0.74,
     0.25,
     1.04
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.61,
    "color": "#eef7ff",
    "size": 0.64,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain tall strip reflections describing surface curvature throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT033",
  "name": "水平バー",
  "cat": "光源形状",
  "scene": "material",
  "use": "商品・金属の反射像",
  "flags": {},
  "note": "横長の反射が稜線をまたぎ、面の傾きを示す。",
  "positive": "horizontal bar highlights crossing adjacent facets",
  "lights": [
   {
    "source": "bar",
    "shape": "bar",
    "position": [
     -0.38,
     0.72,
     0.97
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.73,
    "color": "#fff3cb",
    "size": 0.62,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain horizontal bar highlights crossing adjacent facets throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT034",
  "name": "リング光",
  "cat": "光源形状",
  "scene": "material",
  "use": "商品・金属の反射像",
  "flags": {},
  "note": "光源を環状に分布させ、反射面に環の形を残す。",
  "positive": "annular catchlights and circular reflections",
  "lights": [
   {
    "source": "ring",
    "shape": "ring",
    "position": [
     0.02,
     0.18,
     1.43
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.85,
    "color": "#fbecd8",
    "size": 0.38,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain annular catchlights and circular reflections throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT035",
  "name": "二本の平行チューブ",
  "cat": "光源形状",
  "scene": "material",
  "use": "商品・金属の反射像",
  "flags": {},
  "note": "間隔の空いた平行な反射帯で表面のゆがみを見せる。",
  "positive": "two separated parallel tube reflections",
  "lights": [
   {
    "source": "strip",
    "shape": "strip",
    "position": [
     -0.74,
     0.25,
     1.04
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.61,
    "color": "#eef7ff",
    "size": 0.64,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "strip2",
    "shape": "strip",
    "position": [
     0.66,
     0.24,
     0.84
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.18,
    "color": "#c0e9fd",
    "size": 0.54,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain two separated parallel tube reflections throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT036",
  "name": "天窓ディスク",
  "cat": "光源形状",
  "scene": "material",
  "use": "商品・金属の反射像",
  "flags": {},
  "note": "上面に円盤形の反射を置き、下側を柔らかく減衰させる。",
  "positive": "overhead disk emitter reflected on upward-facing surfaces",
  "lights": [
   {
    "source": "disk",
    "shape": "disk",
    "position": [
     0.06,
     1.02,
     0.69
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.84,
    "color": "#fff1d7",
    "size": 0.55,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain overhead disk emitter reflected on upward-facing surfaces throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT037",
  "name": "硬い直射",
  "cat": "光の性質",
  "scene": "object",
  "use": "立体・製品の表面検査",
  "flags": {},
  "note": "小さな発光面で影縁と鏡面の境界を鋭くする。",
  "positive": "hard direct light with sharply bounded shadows",
  "lights": [
   {
    "source": "hard",
    "shape": "point",
    "position": [
     -0.98,
     0.86,
     1.17
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.1,
    "color": "#ffe4c2",
    "size": 0.018,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain hard direct light with sharply bounded shadows throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT038",
  "name": "拡散シート越し",
  "cat": "光の性質",
  "scene": "object",
  "use": "立体・製品の表面検査",
  "flags": {},
  "note": "広い発光面で明暗の境界と投影影をなだらかにする。",
  "positive": "diffusion panel producing broad penumbrae",
  "lights": [
   {
    "source": "wrap",
    "shape": "area",
    "position": [
     -0.6,
     0.54,
     0.95
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.85,
    "color": "#ffeada",
    "size": 0.84,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain diffusion panel producing broad penumbrae throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT039",
  "name": "遠方の平行光",
  "cat": "光の性質",
  "scene": "object",
  "use": "立体・製品の表面検査",
  "flags": {},
  "note": "物体間で照度差が小さく、同方向に影が伸びる。",
  "positive": "collimated distant illumination with parallel shadows",
  "lights": [
   {
    "source": "sun",
    "shape": "sun",
    "position": [
     -2.7,
     2.8,
     2.3
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.35,
    "color": "#fff0cf",
    "size": 0.04,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain collimated distant illumination with parallel shadows throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT040",
  "name": "近接光の減衰",
  "cat": "光の性質",
  "scene": "object",
  "use": "立体・製品の表面検査",
  "flags": {},
  "note": "手前だけを強く起こし、奥の物体への光を急速に落とす。",
  "positive": "close point source with rapid distance falloff",
  "lights": [
   {
    "source": "near",
    "shape": "point",
    "position": [
     -0.64,
     0.26,
     0.52
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.18,
    "color": "#ffdbad",
    "size": 0.055,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain close point source with rapid distance falloff throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT041",
  "name": "フェザリング",
  "cat": "光の性質",
  "scene": "object",
  "use": "立体・製品の表面検査",
  "flags": {},
  "note": "光束の軸を外し、ビームの端で物体を照らす。",
  "positive": "feathered beam edge with its bright axis directed off subject",
  "lights": [
   {
    "source": "feather",
    "shape": "spot",
    "position": [
     -0.84,
     0.83,
     0.99
    ],
    "target": [
     0.71,
     0.16,
     0.06
    ],
    "power": 2.34,
    "color": "#fff1d1",
    "size": 0.42,
    "cone": 0.68,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain feathered beam edge with its bright axis directed off subject throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT042",
  "name": "硬軟の混合",
  "cat": "光の性質",
  "scene": "object",
  "use": "立体・製品の表面検査",
  "flags": {},
  "note": "鋭いキー影に広い反射面の淡い階調を重ねる。",
  "positive": "hard key shadow overlaid with soft reflected fill",
  "lights": [
   {
    "source": "hard",
    "shape": "point",
    "position": [
     -0.98,
     0.86,
     1.17
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.1,
    "color": "#ffe4c2",
    "size": 0.018,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "bounce",
    "shape": "area",
    "position": [
     -1.1,
     0.24,
     0.65
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.51,
    "color": "#e7e1d3",
    "size": 0.91,
    "cone": 1.2,
    "role": "反射面"
   }
  ],
  "temporal": "",
  "movie": "Maintain hard key shadow overlaid with soft reflected fill throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT043",
  "name": "ハイキー",
  "cat": "明暗設計",
  "scene": "face",
  "use": "感情の強調・画面内の視線制御",
  "flags": {
   "ambient": 0.27
  },
  "note": "暗部と背景を持ち上げ、明るい面を連続させる。",
  "positive": "high-key exposure with open shadows and a luminous backdrop",
  "lights": [
   {
    "source": "wrap",
    "shape": "area",
    "position": [
     -0.6,
     0.54,
     0.95
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.85,
    "color": "#ffeada",
    "size": 0.84,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "fill",
    "shape": "area",
    "position": [
     1,
     0.23,
     1.75
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.55,
    "color": "#d9e8ff",
    "size": 0.6,
    "cone": 1.2,
    "role": "補助光"
   },
   {
    "source": "wall",
    "shape": "spot",
    "position": [
     0.45,
     0.44,
     0.52
    ],
    "target": [
     0,
     0.2,
     -1.94
    ],
    "power": 2.1,
    "color": "#ffe7d1",
    "size": 0.28,
    "cone": 0.9,
    "role": "背景灯"
   }
  ],
  "temporal": "",
  "movie": "Maintain high-key exposure with open shadows and a luminous backdrop throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT044",
  "name": "ローキー",
  "cat": "明暗設計",
  "scene": "face",
  "use": "感情の強調・画面内の視線制御",
  "flags": {
   "bg": "black",
   "ambient": 0.015
  },
  "note": "背景と影側を沈め、光の当たる頬だけを残す。",
  "positive": "low-key portrait with a small illuminated facial plane",
  "lights": [
   {
    "source": "rembrandt",
    "shape": "area",
    "position": [
     -1.28,
     1.12,
     0.93
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.15,
    "color": "#ffe6cf",
    "size": 0.15,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain low-key portrait with a small illuminated facial plane throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT045",
  "name": "キアロスクーロ",
  "cat": "明暗設計",
  "scene": "face",
  "use": "感情の強調・画面内の視線制御",
  "flags": {
   "pattern": "diagonal",
   "ambient": 0.012
  },
  "note": "斜めの明暗境界で顔と背後を一つの構図にまとめる。",
  "positive": "chiaroscuro with a strong diagonal division of light",
  "lights": [
   {
    "source": "hard",
    "shape": "point",
    "position": [
     -0.98,
     0.86,
     1.17
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.1,
    "color": "#ffe4c2",
    "size": 0.018,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain chiaroscuro with a strong diagonal division of light throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT046",
  "name": "顔だけの光溜まり",
  "cat": "明暗設計",
  "scene": "face",
  "use": "感情の強調・画面内の視線制御",
  "flags": {
   "ambient": 0.02
  },
  "note": "小さな照射範囲を顔に合わせ、衣装を暗部へ逃がす。",
  "positive": "isolated facial pool against a subdued costume and set",
  "lights": [
   {
    "source": "facepin",
    "shape": "spot",
    "position": [
     -0.61,
     0.58,
     1.6
    ],
    "target": [
     -0.09,
     0.18,
     0.25
    ],
    "power": 2.13,
    "color": "#ffdfbe",
    "size": 0.09,
    "cone": 0.24,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain isolated facial pool against a subdued costume and set throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT047",
  "name": "明背景・暗前景",
  "cat": "明暗設計",
  "scene": "face",
  "use": "感情の強調・画面内の視線制御",
  "flags": {
   "ambient": 0.03
  },
  "note": "背景面を独立して明るくし、手前を低い明度に留める。",
  "positive": "bright background separation behind a low-value foreground",
  "lights": [
   {
    "source": "wall",
    "shape": "spot",
    "position": [
     0.45,
     0.44,
     0.52
    ],
    "target": [
     0,
     0.2,
     -1.94
    ],
    "power": 2.1,
    "color": "#ffe7d1",
    "size": 0.28,
    "cone": 0.9,
    "role": "背景灯"
   },
   {
    "source": "floor",
    "shape": "area",
    "position": [
     0.1,
     -0.96,
     0.64
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.56,
    "color": "#e5bd97",
    "size": 0.83,
    "cone": 1.2,
    "role": "反射面"
   }
  ],
  "temporal": "",
  "movie": "Maintain bright background separation behind a low-value foreground throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT048",
  "name": "暗背景・明前景",
  "cat": "明暗設計",
  "scene": "face",
  "use": "感情の強調・画面内の視線制御",
  "flags": {
   "bg": "black"
  },
  "note": "顔の露出を保ったまま背景の反射を落とす。",
  "positive": "bright subject separated from a light-absorbing background",
  "lights": [
   {
    "source": "loop",
    "shape": "area",
    "position": [
     -0.72,
     0.74,
     1.62
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.82,
    "color": "#ffead8",
    "size": 0.22,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "fill",
    "shape": "area",
    "position": [
     1,
     0.23,
     1.75
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.55,
    "color": "#d9e8ff",
    "size": 0.6,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain bright subject separated from a light-absorbing background throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT049",
  "name": "ネガティブフィル",
  "cat": "明暗設計",
  "scene": "face",
  "use": "感情の強調・画面内の視線制御",
  "flags": {
   "ambient": 0.012
  },
  "note": "反対側を黒い面で吸収し、柔らかい光でも頬に芯を残す。",
  "positive": "soft window key with a negative-fill flag deepening the far cheek",
  "lights": [
   {
    "source": "window",
    "shape": "area",
    "position": [
     -0.94,
     0.64,
     0.78
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.9,
    "color": "#cde6ff",
    "size": 0.72,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "neg",
    "shape": "flag",
    "position": [
     0.78,
     0.12,
     0.24
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.57,
    "color": "#30384b",
    "size": 0.51,
    "cone": 1.2,
    "role": "遮光板"
   }
  ],
  "temporal": "",
  "movie": "Maintain soft window key with a negative-fill flag deepening the far cheek throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT050",
  "name": "赤と青緑の二分光",
  "cat": "色光",
  "scene": "face",
  "use": "MV・ゲーム・心理描写",
  "flags": {},
  "note": "左右から補色を当て、鼻の両側で色が切り替わる。",
  "positive": "split crimson and teal side lighting across opposing facial planes",
  "lights": [
   {
    "source": "redside",
    "shape": "strip",
    "position": [
     -1.03,
     0.27,
     0.59
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.32,
    "color": "#ff3956",
    "size": 0.24,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "cyanside",
    "shape": "strip",
    "position": [
     1.09,
     0.11,
     0.47
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.15,
    "color": "#40e4d8",
    "size": 0.33,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain split crimson and teal side lighting across opposing facial planes throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT051",
  "name": "暖キーと寒色の影",
  "cat": "色光",
  "scene": "face",
  "use": "MV・ゲーム・心理描写",
  "flags": {},
  "note": "主光の当たらない面に寒色フィルを残す。",
  "positive": "warm key against cool open shadow planes",
  "lights": [
   {
    "source": "warm",
    "shape": "area",
    "position": [
     -0.86,
     0.77,
     1.4
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.85,
    "color": "#ffad6c",
    "size": 0.29,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "coolfill",
    "shape": "area",
    "position": [
     1.23,
     0.31,
     1
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.85,
    "color": "#79aeff",
    "size": 0.67,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain warm key against cool open shadow planes throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT052",
  "name": "上暖・下冷",
  "cat": "色光",
  "scene": "face",
  "use": "MV・ゲーム・心理描写",
  "flags": {},
  "note": "上面と下面が異なる色を受け、立体の高さを読ませる。",
  "positive": "warm overhead illumination over cool underfill",
  "lights": [
   {
    "source": "goldtop",
    "shape": "disk",
    "position": [
     -0.16,
     1.3,
     0.36
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.95,
    "color": "#ffc879",
    "size": 0.36,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "bluefloor",
    "shape": "area",
    "position": [
     0.12,
     -0.9,
     0.54
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.23,
    "color": "#588eff",
    "size": 0.7,
    "cone": 1.2,
    "role": "反射面"
   }
  ],
  "temporal": "",
  "movie": "Maintain warm overhead illumination over cool underfill throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT053",
  "name": "顔の局所色分け",
  "cat": "色光",
  "scene": "face",
  "use": "MV・ゲーム・心理描写",
  "flags": {},
  "note": "目元と顎に別々の小さな照射範囲を置く。",
  "positive": "separate colored pools on the eyes and lower face",
  "lights": [
   {
    "source": "pinkeye",
    "shape": "spot",
    "position": [
     -0.5,
     0.55,
     1.13
    ],
    "target": [
     -0.08,
     0.22,
     0.25
    ],
    "power": 2.2,
    "color": "#f978b5",
    "size": 0.11,
    "cone": 0.23,
    "role": "主光"
   },
   {
    "source": "chinblue",
    "shape": "spot",
    "position": [
     0.66,
     -0.62,
     0.93
    ],
    "target": [
     0.02,
     -0.22,
     0.22
    ],
    "power": 1.5,
    "color": "#6bcaff",
    "size": 0.12,
    "cone": 0.33,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain separate colored pools on the eyes and lower face throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT054",
  "name": "三色の交差",
  "cat": "色光",
  "scene": "face",
  "use": "MV・ゲーム・心理描写",
  "flags": {},
  "note": "方向の異なる三灯で顔・髪・下顎を分担する。",
  "positive": "three separated color directions across face hair and jaw",
  "lights": [
   {
    "source": "redside",
    "shape": "strip",
    "position": [
     -1.03,
     0.27,
     0.59
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.32,
    "color": "#ff3956",
    "size": 0.24,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "greenback",
    "shape": "strip",
    "position": [
     0.22,
     0.96,
     -0.61
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.6,
    "color": "#6ef5ad",
    "size": 0.32,
    "cone": 1.2,
    "role": "逆光"
   },
   {
    "source": "bluefloor",
    "shape": "area",
    "position": [
     0.12,
     -0.9,
     0.54
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.23,
    "color": "#588eff",
    "size": 0.7,
    "cone": 1.2,
    "role": "反射面"
   }
  ],
  "temporal": "",
  "movie": "Maintain three separated color directions across face hair and jaw throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT055",
  "name": "無彩色キーと彩色リム",
  "cat": "色光",
  "scene": "face",
  "use": "MV・ゲーム・心理描写",
  "flags": {},
  "note": "肌を中性に保ちながら髪の縁だけを染める。",
  "positive": "neutral skin key with a saturated rear edge",
  "lights": [
   {
    "source": "soft",
    "shape": "area",
    "position": [
     -0.48,
     0.58,
     1.48
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.65,
    "color": "#fff1e4",
    "size": 0.55,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "redrim",
    "shape": "strip",
    "position": [
     -0.94,
     0.68,
     -0.48
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 3.62,
    "color": "#ff365b",
    "size": 0.26,
    "cone": 1.2,
    "role": "逆光"
   }
  ],
  "temporal": "",
  "movie": "Maintain neutral skin key with a saturated rear edge throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT056",
  "name": "色影の重なり",
  "cat": "色光",
  "scene": "face",
  "use": "MV・ゲーム・心理描写",
  "flags": {
   "pattern": "lattice"
  },
  "note": "異色の光の一方だけを遮り、格子の暗部に別色を残す。",
  "positive": "complementary cast shadows beneath a projected lattice",
  "lights": [
   {
    "source": "redside",
    "shape": "strip",
    "position": [
     -1.03,
     0.27,
     0.59
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.32,
    "color": "#ff3956",
    "size": 0.24,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "cyanside",
    "shape": "strip",
    "position": [
     1.09,
     0.11,
     0.47
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.15,
    "color": "#40e4d8",
    "size": 0.33,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain complementary cast shadows beneath a projected lattice throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT057",
  "name": "長い接地影",
  "cat": "影表現",
  "scene": "object",
  "use": "物体の接地・高さ・影の読解",
  "flags": {},
  "note": "低い平行光で床面に物体の長い投影を残す。",
  "positive": "long projected ground shadows from low sun",
  "lights": [
   {
    "source": "lowSun",
    "shape": "sun",
    "position": [
     -3.1,
     0.55,
     1.27
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.7,
    "color": "#ffd397",
    "size": 0.025,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain long projected ground shadows from low sun throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT058",
  "name": "直下の短い影",
  "cat": "影表現",
  "scene": "object",
  "use": "物体の接地・高さ・影の読解",
  "flags": {},
  "note": "高い位置からの光で影を足元に集める。",
  "positive": "compact noon shadows directly beneath the form",
  "lights": [
   {
    "source": "top",
    "shape": "disk",
    "position": [
     0.04,
     1.58,
     0.05
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2,
    "color": "#fff0d6",
    "size": 0.25,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain compact noon shadows directly beneath the form throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT059",
  "name": "二重投影影",
  "cat": "影表現",
  "scene": "object",
  "use": "物体の接地・高さ・影の読解",
  "flags": {},
  "note": "離れた小光源で方向の違う二つの影を作る。",
  "positive": "two distinct cast shadows from separated sources",
  "lights": [
   {
    "source": "hard",
    "shape": "point",
    "position": [
     -0.98,
     0.86,
     1.17
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.1,
    "color": "#ffe4c2",
    "size": 0.018,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "cross",
    "shape": "point",
    "position": [
     1.3,
     0.45,
     1.15
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.55,
    "color": "#ffdec7",
    "size": 0.09,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain two distinct cast shadows from separated sources throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT060",
  "name": "半影の重なり",
  "cat": "影表現",
  "scene": "object",
  "use": "物体の接地・高さ・影の読解",
  "flags": {},
  "note": "幅の異なる光源の半影が床で重なる。",
  "positive": "overlapping penumbrae of unequal width",
  "lights": [
   {
    "source": "window",
    "shape": "area",
    "position": [
     -0.94,
     0.64,
     0.78
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.9,
    "color": "#cde6ff",
    "size": 0.72,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "strip2",
    "shape": "strip",
    "position": [
     0.66,
     0.24,
     0.84
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.18,
    "color": "#c0e9fd",
    "size": 0.54,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain overlapping penumbrae of unequal width throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT061",
  "name": "色付きの落ち影",
  "cat": "影表現",
  "scene": "object",
  "use": "物体の接地・高さ・影の読解",
  "flags": {},
  "note": "片方の灯が隠れる領域に、もう一方の色が残る。",
  "positive": "directionally separated colored cast shadows",
  "lights": [
   {
    "source": "redside",
    "shape": "strip",
    "position": [
     -1.03,
     0.27,
     0.59
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.32,
    "color": "#ff3956",
    "size": 0.24,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "cyanside",
    "shape": "strip",
    "position": [
     1.09,
     0.11,
     0.47
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.15,
    "color": "#40e4d8",
    "size": 0.33,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain directionally separated colored cast shadows throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT062",
  "name": "シルエット投影壁",
  "cat": "影表現",
  "scene": "object",
  "use": "物体の接地・高さ・影の読解",
  "flags": {
   "pattern": "frame",
   "bg": "wall"
  },
  "note": "手前の遮蔽物の形を固定した後壁に映す。",
  "positive": "a projected flag silhouette on the rear wall",
  "lights": [
   {
    "source": "point",
    "shape": "point",
    "position": [
     -0.69,
     0.7,
     1.07
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.8,
    "color": "#ffe4bb",
    "size": 0.025,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain a projected flag silhouette on the rear wall throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT063",
  "name": "ブラインド",
  "cat": "遮蔽照明",
  "scene": "face",
  "use": "窓辺・尋問シーン・異変の予兆",
  "flags": {
   "pattern": "blinds"
  },
  "note": "細い平行帯が額から肩まで交互に現れる。",
  "positive": "horizontal venetian-blind shadow bands",
  "lights": [
   {
    "source": "hard",
    "shape": "point",
    "position": [
     -0.98,
     0.86,
     1.17
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.1,
    "color": "#ffe4c2",
    "size": 0.018,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain horizontal venetian-blind shadow bands throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT064",
  "name": "窓の桟",
  "cat": "遮蔽照明",
  "scene": "face",
  "use": "窓辺・尋問シーン・異変の予兆",
  "flags": {
   "pattern": "window"
  },
  "note": "十字の桟と四つの窓面の区切りを肌と壁に投影する。",
  "positive": "cross-mullion window light cast across skin and wall",
  "lights": [
   {
    "source": "window",
    "shape": "area",
    "position": [
     -0.94,
     0.64,
     0.78
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.9,
    "color": "#cde6ff",
    "size": 0.72,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain cross-mullion window light cast across skin and wall throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT065",
  "name": "木漏れ日",
  "cat": "遮蔽照明",
  "scene": "face",
  "use": "窓辺・尋問シーン・異変の予兆",
  "flags": {
   "pattern": "leaves"
  },
  "note": "大小の葉の隙間を通った不規則な斑点を作る。",
  "positive": "irregular overlapping pools of dappled foliage light",
  "lights": [
   {
    "source": "sun",
    "shape": "sun",
    "position": [
     -2.7,
     2.8,
     2.3
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.35,
    "color": "#fff0cf",
    "size": 0.04,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain irregular overlapping pools of dappled foliage light throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT066",
  "name": "格子ゴボ",
  "cat": "遮蔽照明",
  "scene": "face",
  "use": "窓辺・尋問シーン・異変の予兆",
  "flags": {
   "pattern": "lattice"
  },
  "note": "斜交する二組の影が頬の曲面で折れる。",
  "positive": "crosshatched gobo shadows wrapping facial relief",
  "lights": [
   {
    "source": "hard",
    "shape": "point",
    "position": [
     -0.98,
     0.86,
     1.17
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.1,
    "color": "#ffe4c2",
    "size": 0.018,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain crosshatched gobo shadows wrapping facial relief throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT067",
  "name": "ピンホール群",
  "cat": "遮蔽照明",
  "scene": "face",
  "use": "窓辺・尋問シーン・異変の予兆",
  "flags": {
   "pattern": "holes"
  },
  "note": "小穴を通った光だけが離れた点として当たる。",
  "positive": "perforated screen projecting separated light dots",
  "lights": [
   {
    "source": "hard",
    "shape": "point",
    "position": [
     -0.98,
     0.86,
     1.17
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.1,
    "color": "#ffe4c2",
    "size": 0.018,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain perforated screen projecting separated light dots throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT068",
  "name": "ドアの隙間光",
  "cat": "遮蔽照明",
  "scene": "face",
  "use": "窓辺・尋問シーン・異変の予兆",
  "flags": {
   "pattern": "door"
  },
  "note": "縦に細い開口から片目と襟を拾う。",
  "positive": "narrow vertical doorway spill across one eye",
  "lights": [
   {
    "source": "slit",
    "shape": "spot",
    "position": [
     0.02,
     0.21,
     1.35
    ],
    "target": [
     0,
     0.19,
     0.23
    ],
    "power": 2.45,
    "color": "#ffe5b7",
    "size": 0.08,
    "cone": 0.58,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain narrow vertical doorway spill across one eye throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT069",
  "name": "枝の影",
  "cat": "遮蔽照明",
  "scene": "face",
  "use": "窓辺・尋問シーン・異変の予兆",
  "flags": {
   "pattern": "branches"
  },
  "note": "太い幹から分岐する細い影が顔を横切る。",
  "positive": "branching shadows across a softly lit face",
  "lights": [
   {
    "source": "sun",
    "shape": "sun",
    "position": [
     -2.7,
     2.8,
     2.3
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.35,
    "color": "#fff0cf",
    "size": 0.04,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain branching shadows across a softly lit face throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT070",
  "name": "朝の低い斜光",
  "cat": "自然光",
  "scene": "exterior",
  "use": "時刻・天候・屋外の雰囲気",
  "flags": {},
  "note": "冷えた環境に、地平線近くの暖かい斜光が差す。",
  "positive": "low dawn rays over cool skylight",
  "lights": [
   {
    "source": "dawn",
    "shape": "sun",
    "position": [
     -3.7,
     0.68,
     0.89
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.48,
    "color": "#ffba82",
    "size": 0.12,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "sky",
    "shape": "area",
    "position": [
     0.04,
     1.92,
     0.82
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.76,
    "color": "#9abcff",
    "size": 1.18,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain low dawn rays over cool skylight throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT071",
  "name": "正午の直射",
  "cat": "自然光",
  "scene": "exterior",
  "use": "時刻・天候・屋外の雰囲気",
  "flags": {},
  "note": "上からの平行光と空の補助で柱の直下に短い影を置く。",
  "positive": "high midday sun and short grounded shadows",
  "lights": [
   {
    "source": "noon",
    "shape": "sun",
    "position": [
     -0.35,
     3.65,
     0.62
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.85,
    "color": "#ffedc5",
    "size": 0.03,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "sky",
    "shape": "area",
    "position": [
     0.04,
     1.92,
     0.82
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.76,
    "color": "#9abcff",
    "size": 1.18,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain high midday sun and short grounded shadows throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT072",
  "name": "夕刻の逆光",
  "cat": "自然光",
  "scene": "exterior",
  "use": "時刻・天候・屋外の雰囲気",
  "flags": {},
  "note": "低い背後光で建物の縁と長く伸びる影を対にする。",
  "positive": "low sunset backlight with long architectural shadows",
  "lights": [
   {
    "source": "sunset",
    "shape": "sun",
    "position": [
     2.92,
     0.65,
     -1.32
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.13,
    "color": "#ff985f",
    "size": 0.09,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "sky",
    "shape": "area",
    "position": [
     0.04,
     1.92,
     0.82
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.76,
    "color": "#9abcff",
    "size": 1.18,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain low sunset backlight with long architectural shadows throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT073",
  "name": "曇天ドーム",
  "cat": "自然光",
  "scene": "exterior",
  "use": "時刻・天候・屋外の雰囲気",
  "flags": {
   "ambient": 0.22
  },
  "note": "広い空からの光で影の方向性を弱める。",
  "positive": "broad overcast sky illumination with soft ground contact",
  "lights": [
   {
    "source": "overcast",
    "shape": "disk",
    "position": [
     -0.13,
     1.4,
     1.12
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.23,
    "color": "#e2ebf3",
    "size": 1.34,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain broad overcast sky illumination with soft ground contact throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT074",
  "name": "月光",
  "cat": "自然光",
  "scene": "exterior",
  "use": "時刻・天候・屋外の雰囲気",
  "flags": {
   "ambient": 0.035
  },
  "note": "高い遠方光で屋根と柱の外側を冷たく起こす。",
  "positive": "cool directional moonlight with deep unlit recesses",
  "lights": [
   {
    "source": "moon",
    "shape": "sun",
    "position": [
     -2,
     2.55,
     -0.32
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.35,
    "color": "#a4c8ff",
    "size": 0.035,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain cool directional moonlight with deep unlit recesses throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT075",
  "name": "薄暮の残照",
  "cat": "自然光",
  "scene": "exterior",
  "use": "時刻・天候・屋外の雰囲気",
  "flags": {
   "bg": "horizon"
  },
  "note": "水平線からの弱い暖光に青い天頂光を重ねる。",
  "positive": "warm horizon afterglow beneath a cool twilight dome",
  "lights": [
   {
    "source": "horizon",
    "shape": "bar",
    "position": [
     1.57,
     -0.05,
     -0.3
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.12,
    "color": "#fb946f",
    "size": 0.98,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "sky",
    "shape": "area",
    "position": [
     0.04,
     1.92,
     0.82
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.76,
    "color": "#9abcff",
    "size": 1.18,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain warm horizon afterglow beneath a cool twilight dome throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT076",
  "name": "雲間の光",
  "cat": "自然光",
  "scene": "exterior",
  "use": "時刻・天候・屋外の雰囲気",
  "flags": {
   "pattern": "cloud"
  },
  "note": "遠方光を広い雲影で分割し、地面に明部を散らす。",
  "positive": "sun breaking through cloud gaps across the ground",
  "lights": [
   {
    "source": "sun",
    "shape": "sun",
    "position": [
     -2.7,
     2.8,
     2.3
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.35,
    "color": "#fff0cf",
    "size": 0.04,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "sky",
    "shape": "area",
    "position": [
     0.04,
     1.92,
     0.82
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.76,
    "color": "#9abcff",
    "size": 1.18,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain sun breaking through cloud gaps across the ground throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT077",
  "name": "洞窟の入口光",
  "cat": "環境光",
  "scene": "hall",
  "use": "ロケーションの光と空気感",
  "flags": {
   "ambient": 0.016
  },
  "note": "入口側だけが開けた光となり、奥の面は暗さを保つ。",
  "positive": "single cave-mouth spill fading into deep recesses",
  "lights": [
   {
    "source": "mouth",
    "shape": "area",
    "position": [
     -0.32,
     0.28,
     1.89
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.1,
    "color": "#d3ebff",
    "size": 0.67,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain single cave-mouth spill fading into deep recesses throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT078",
  "name": "森林の反射環境",
  "cat": "環境光",
  "scene": "hall",
  "use": "ロケーションの光と空気感",
  "flags": {
   "pattern": "leaves"
  },
  "note": "樹冠からの斑と下方からの緑の返りを組み合わせる。",
  "positive": "canopy-filtered skylight with green ground bounce",
  "lights": [
   {
    "source": "sky",
    "shape": "area",
    "position": [
     0.04,
     1.92,
     0.82
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.76,
    "color": "#9abcff",
    "size": 1.18,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "moss",
    "shape": "area",
    "position": [
     -0.61,
     -0.65,
     0.3
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.86,
    "color": "#91ba6e",
    "size": 0.82,
    "cone": 1.2,
    "role": "反射面"
   }
  ],
  "temporal": "",
  "movie": "Maintain canopy-filtered skylight with green ground bounce throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT079",
  "name": "水中環境",
  "cat": "環境光",
  "scene": "hall",
  "use": "ロケーションの光と空気感",
  "flags": {
   "pattern": "water",
   "fog": 0.2
  },
  "note": "上からのゆらぐ集光と水色の散乱で奥行きを薄める。",
  "positive": "submerged overhead caustics in a cyan scattering medium",
  "lights": [
   {
    "source": "aquaTop",
    "shape": "area",
    "position": [
     -0.44,
     1.56,
     0.56
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2,
    "color": "#8aebdb",
    "size": 0.55,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "aquaFloor",
    "shape": "disk",
    "position": [
     0.43,
     -0.88,
     0.36
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.2,
    "color": "#48bcd6",
    "size": 0.63,
    "cone": 1.2,
    "role": "反射面"
   }
  ],
  "temporal": "",
  "movie": "Maintain submerged overhead caustics in a cyan scattering medium throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "投影による屈折・集光の近似",
  "duration": 0
 },
 {
  "id": "LT080",
  "name": "雪原の回り込み",
  "cat": "環境光",
  "scene": "hall",
  "use": "ロケーションの光と空気感",
  "flags": {},
  "note": "地面からの強い拡散反射で柱の下側まで明るくする。",
  "positive": "strong snow bounce lifting the underside of forms",
  "lights": [
   {
    "source": "sun",
    "shape": "sun",
    "position": [
     -2.7,
     2.8,
     2.3
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.35,
    "color": "#fff0cf",
    "size": 0.04,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "snow",
    "shape": "area",
    "position": [
     0.02,
     -0.88,
     0.77
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.37,
    "color": "#e3f5ff",
    "size": 1.14,
    "cone": 1.2,
    "role": "反射面"
   }
  ],
  "temporal": "",
  "movie": "Maintain strong snow bounce lifting the underside of forms throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT081",
  "name": "都市夜景の反射",
  "cat": "環境光",
  "scene": "hall",
  "use": "ロケーションの光と空気感",
  "flags": {
   "ambient": 0.025
  },
  "note": "近い看板と遠い空を分け、柱の両側で違う色を受ける。",
  "positive": "urban sign spill and distant sky fill at different depths",
  "lights": [
   {
    "source": "neon",
    "shape": "strip",
    "position": [
     -1.18,
     0.32,
     0.38
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.22,
    "color": "#ff538e",
    "size": 0.63,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "tube",
    "shape": "bar",
    "position": [
     -0.55,
     1.18,
     0.41
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.58,
    "color": "#c8f4e9",
    "size": 0.65,
    "cone": 1.2,
    "role": "補助光"
   },
   {
    "source": "sky",
    "shape": "area",
    "position": [
     0.04,
     1.92,
     0.82
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.76,
    "color": "#9abcff",
    "size": 1.18,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain urban sign spill and distant sky fill at different depths throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT082",
  "name": "地下通路の出口",
  "cat": "環境光",
  "scene": "hall",
  "use": "ロケーションの光と空気感",
  "flags": {
   "bg": "pool",
   "fog": 0.09
  },
  "note": "奥の光溜まりを頼りに手前の暗い柱を読む。",
  "positive": "far exit pool silhouetting the near tunnel structure",
  "lights": [
   {
    "source": "exitlight",
    "shape": "spot",
    "position": [
     0.05,
     0.25,
     -0.4
    ],
    "target": [
     0,
     -0.16,
     -1.94
    ],
    "power": 2.74,
    "color": "#ffe0ac",
    "size": 0.35,
    "cone": 0.85,
    "role": "背景灯"
   }
  ],
  "temporal": "",
  "movie": "Maintain far exit pool silhouetting the near tunnel structure throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT083",
  "name": "街灯の円錐",
  "cat": "人工照明",
  "scene": "hall",
  "use": "室内・道路・イベント",
  "flags": {
   "ambient": 0.025
  },
  "note": "高い片側の灯から床へ円錐状に光を落とす。",
  "positive": "elevated streetlamp cone and an isolated pavement pool",
  "lights": [
   {
    "source": "street",
    "shape": "spot",
    "position": [
     -0.66,
     1.34,
     0.37
    ],
    "target": [
     0.12,
     -0.58,
     0
    ],
    "power": 3.04,
    "color": "#ffcd87",
    "size": 0.14,
    "cone": 0.67,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain elevated streetlamp cone and an isolated pavement pool throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT084",
  "name": "蛍光管の列",
  "cat": "人工照明",
  "scene": "hall",
  "use": "室内・道路・イベント",
  "flags": {},
  "note": "天井に離した線光源を置き、反射の長さを見せる。",
  "positive": "spaced ceiling tubes producing parallel linear highlights",
  "lights": [
   {
    "source": "tube",
    "shape": "bar",
    "position": [
     -0.55,
     1.18,
     0.41
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.58,
    "color": "#c8f4e9",
    "size": 0.65,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "tube2",
    "shape": "bar",
    "position": [
     0.65,
     0.94,
     -0.63
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.42,
    "color": "#c8e4f5",
    "size": 0.66,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain spaced ceiling tubes producing parallel linear highlights throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT085",
  "name": "舞台ピンスポット",
  "cat": "人工照明",
  "scene": "hall",
  "use": "室内・道路・イベント",
  "flags": {
   "ambient": 0.022
  },
  "note": "狭い強い光で中央の人物だけを切り取る。",
  "positive": "single hard stage spot isolating the performer",
  "lights": [
   {
    "source": "spot",
    "shape": "spot",
    "position": [
     0.68,
     1.37,
     0.92
    ],
    "target": [
     0,
     -0.16,
     0.03
    ],
    "power": 3.12,
    "color": "#fff0c9",
    "size": 0.09,
    "cone": 0.38,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain single hard stage spot isolating the performer throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT086",
  "name": "ネオンサインの回り込み",
  "cat": "人工照明",
  "scene": "hall",
  "use": "室内・道路・イベント",
  "flags": {},
  "note": "側方の長い発光面が柱を二色に染める。",
  "positive": "crossed neon strips spilling onto nearby architecture",
  "lights": [
   {
    "source": "neon",
    "shape": "strip",
    "position": [
     -1.18,
     0.32,
     0.38
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.22,
    "color": "#ff538e",
    "size": 0.63,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "cyanbar",
    "shape": "bar",
    "position": [
     1.12,
     -0.13,
     0.21
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.65,
    "color": "#5bebe6",
    "size": 0.57,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain crossed neon strips spilling onto nearby architecture throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT087",
  "name": "非常口の足元灯",
  "cat": "人工照明",
  "scene": "hall",
  "use": "室内・道路・イベント",
  "flags": {},
  "note": "低い位置で床の道筋を描き、上部は暗く残す。",
  "positive": "low emergency path lighting close to the floor",
  "lights": [
   {
    "source": "exitlow",
    "shape": "bar",
    "position": [
     -0.78,
     -0.63,
     0.18
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.27,
    "color": "#a2ffc5",
    "size": 0.43,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "floor",
    "shape": "area",
    "position": [
     0.1,
     -0.96,
     0.64
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.56,
    "color": "#e5bd97",
    "size": 0.83,
    "cone": 1.2,
    "role": "反射面"
   }
  ],
  "temporal": "",
  "movie": "Maintain low emergency path lighting close to the floor throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT088",
  "name": "シーリングパネル",
  "cat": "人工照明",
  "scene": "hall",
  "use": "室内・道路・イベント",
  "flags": {
   "ambient": 0.12
  },
  "note": "頭上の大きな面を複数の柱上面に映す。",
  "positive": "wide overhead luminous ceiling panel",
  "lights": [
   {
    "source": "panel",
    "shape": "area",
    "position": [
     0.03,
     1.12,
     0.13
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.31,
    "color": "#f2f2e2",
    "size": 0.87,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain wide overhead luminous ceiling panel throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT089",
  "name": "壁面ウォッシュ",
  "cat": "人工照明",
  "scene": "hall",
  "use": "室内・道路・イベント",
  "flags": {},
  "note": "壁に沿う浅い角度で縦の光の勾配を作る。",
  "positive": "grazing architectural wall wash",
  "lights": [
   {
    "source": "wallwash",
    "shape": "spot",
    "position": [
     -1.22,
     0.71,
     -0.74
    ],
    "target": [
     0.62,
     -0.11,
     -1.92
    ],
    "power": 3.05,
    "color": "#ffdcab",
    "size": 0.26,
    "cone": 0.75,
    "role": "背景灯"
   }
  ],
  "temporal": "",
  "movie": "Maintain grazing architectural wall wash throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT090",
  "name": "焚き火の照り返し",
  "cat": "発光体照明",
  "scene": "face",
  "use": "光源が画面内にある人物芝居",
  "flags": {
   "anim": "fire",
   "visible": 1
  },
  "note": "下からの炎が不規則に強弱し、顎の下を暖める。",
  "positive": "irregular amber firelight under the chin",
  "lights": [
   {
    "source": "fire",
    "shape": "point",
    "position": [
     -0.3,
     -0.64,
     0.59
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.38,
    "color": "#ff8b43",
    "size": 0.13,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "The low amber emitter flickers irregularly while the surrounding fill stays steady.",
  "movie": "Establish irregular amber firelight under the chin. The low amber emitter flickers irregularly while the surrounding fill stays steady.",
  "classification": "光源配置による照明",
  "duration": 6
 },
 {
  "id": "LT091",
  "name": "モニター光",
  "cat": "発光体照明",
  "scene": "face",
  "use": "光源が画面内にある人物芝居",
  "flags": {
   "visible": 1
  },
  "note": "近い矩形面の光を眼球と頬の正面に映す。",
  "positive": "cool monitor spill with rectangular eye reflections",
  "lights": [
   {
    "source": "screen",
    "shape": "area",
    "position": [
     0.09,
     -0.11,
     1
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.39,
    "color": "#91c5ff",
    "size": 0.44,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain cool monitor spill with rectangular eye reflections throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT092",
  "name": "発光する瞳",
  "cat": "発光体照明",
  "scene": "face",
  "use": "光源が画面内にある人物芝居",
  "flags": {
   "visible": 1,
   "ambient": 0.025
  },
  "note": "両目の近くの小さな光が眼窩周辺を局所的に染める。",
  "positive": "luminous eyes casting localized spill onto the sockets",
  "lights": [
   {
    "source": "eyes",
    "shape": "point",
    "position": [
     -0.2,
     0.2,
     0.338
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.3,
    "color": "#4bffee",
    "size": 0.028,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "eyes2",
    "shape": "point",
    "position": [
     0.14,
     0.2,
     0.34
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.3,
    "color": "#4bffee",
    "size": 0.028,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain luminous eyes casting localized spill onto the sockets throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT093",
  "name": "掌の魔法光",
  "cat": "発光体照明",
  "scene": "face",
  "use": "光源が画面内にある人物芝居",
  "flags": {
   "visible": 1
  },
  "note": "顔の斜め下の発光球を近づけ、近い頬へ急な勾配を作る。",
  "positive": "floating palm light illuminating the near cheek",
  "lights": [
   {
    "source": "orb",
    "shape": "disk",
    "position": [
     0.46,
     -0.43,
     0.42
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.03,
    "color": "#bc87ff",
    "size": 0.13,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain floating palm light illuminating the near cheek throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT094",
  "name": "発光する刃の反射",
  "cat": "発光体照明",
  "scene": "face",
  "use": "光源が画面内にある人物芝居",
  "flags": {
   "visible": 1
  },
  "note": "顔の脇の細長い光が髪と頬に線反射を作る。",
  "positive": "luminous blade-shaped emitter reflected along cheek and hair",
  "lights": [
   {
    "source": "blade",
    "shape": "strip",
    "position": [
     -0.53,
     0.02,
     0.39
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.32,
    "color": "#69eaff",
    "size": 0.48,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain luminous blade-shaped emitter reflected along cheek and hair throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT095",
  "name": "溶岩亀裂の下照り",
  "cat": "発光体照明",
  "scene": "face",
  "use": "光源が画面内にある人物芝居",
  "flags": {
   "visible": 1
  },
  "note": "低い線光源の赤い光を体の下側に集中させる。",
  "positive": "low fissure emission with hot red undersurface reflections",
  "lights": [
   {
    "source": "lava",
    "shape": "bar",
    "position": [
     0.18,
     -0.85,
     0.17
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.53,
    "color": "#ff5932",
    "size": 0.62,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "lowback",
    "shape": "strip",
    "position": [
     -0.48,
     -0.67,
     -0.42
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.93,
    "color": "#bbdfff",
    "size": 0.18,
    "cone": 1.2,
    "role": "逆光"
   }
  ],
  "temporal": "",
  "movie": "Maintain low fissure emission with hot red undersurface reflections throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT096",
  "name": "ろうそくと壁返し",
  "cat": "発光体照明",
  "scene": "face",
  "use": "光源が画面内にある人物芝居",
  "flags": {
   "visible": 1
  },
  "note": "小さな炎の局所光を壁から柔らかく補う。",
  "positive": "near candle glow with a faint warm wall return",
  "lights": [
   {
    "source": "candle",
    "shape": "point",
    "position": [
     -0.48,
     -0.28,
     0.65
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.91,
    "color": "#ffa55b",
    "size": 0.046,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "warmwall",
    "shape": "area",
    "position": [
     1.21,
     0.07,
     0.15
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.57,
    "color": "#c39070",
    "size": 0.75,
    "cone": 1.2,
    "role": "反射面"
   }
  ],
  "temporal": "",
  "movie": "Maintain near candle glow with a faint warm wall return throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT097",
  "name": "窓からのゴッドレイ",
  "cat": "体積光",
  "scene": "fog",
  "use": "空気の層・光路の可視化",
  "flags": {
   "fog": 0.55,
   "pattern": "window"
  },
  "note": "窓枠で分かれた光の束が霧の中を斜めに横切る。",
  "positive": "window-divided shafts through suspended haze",
  "lights": [
   {
    "source": "beam",
    "shape": "spot",
    "position": [
     -1.05,
     1.05,
     0.38
    ],
    "target": [
     0.43,
     -0.65,
     -0.58
    ],
    "power": 3.05,
    "color": "#ffdda3",
    "size": 0.15,
    "cone": 0.48,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain window-divided shafts through suspended haze throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT098",
  "name": "舞台の光柱",
  "cat": "体積光",
  "scene": "fog",
  "use": "空気の層・光路の可視化",
  "flags": {
   "fog": 0.65
  },
  "note": "スポットが床へ届くまでの円錐を霧で見せる。",
  "positive": "visible conical stage beam in haze",
  "lights": [
   {
    "source": "spot",
    "shape": "spot",
    "position": [
     0.68,
     1.37,
     0.92
    ],
    "target": [
     0,
     -0.16,
     0.03
    ],
    "power": 3.12,
    "color": "#fff0c9",
    "size": 0.09,
    "cone": 0.38,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain visible conical stage beam in haze throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT099",
  "name": "逆光の霧縁",
  "cat": "体積光",
  "scene": "fog",
  "use": "空気の層・光路の可視化",
  "flags": {
   "fog": 0.45,
   "halo": 1
  },
  "note": "人物の背後で散乱した光が輪郭の周囲に広がる。",
  "positive": "backlit mist halo at the silhouette boundary",
  "lights": [
   {
    "source": "highback",
    "shape": "disk",
    "position": [
     -0.61,
     1.25,
     -0.67
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 3.27,
    "color": "#fff0c9",
    "size": 0.28,
    "cone": 1.2,
    "role": "逆光"
   }
  ],
  "temporal": "",
  "movie": "Maintain backlit mist halo at the silhouette boundary throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT100",
  "name": "扇状の光芒",
  "cat": "体積光",
  "scene": "fog",
  "use": "空気の層・光路の可視化",
  "flags": {
   "fog": 0.6,
   "pattern": "fan"
  },
  "note": "小さい開口から扇に開く光路を並べる。",
  "positive": "fan-shaped rays diverging through an aperture",
  "lights": [
   {
    "source": "fan",
    "shape": "spot",
    "position": [
     -0.76,
     1.15,
     0.05
    ],
    "target": [
     0.32,
     -0.63,
     -0.43
    ],
    "power": 3,
    "color": "#ffe6b5",
    "size": 0.07,
    "cone": 0.85,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain fan-shaped rays diverging through an aperture throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT101",
  "name": "低層霧の横光",
  "cat": "体積光",
  "scene": "fog",
  "use": "空気の層・光路の可視化",
  "flags": {
   "fog": 0.55,
   "mist": "low"
  },
  "note": "床に近い薄い霧だけを横から拾う。",
  "positive": "side-lit low fog hugging the ground",
  "lights": [
   {
    "source": "rake",
    "shape": "point",
    "position": [
     -1.55,
     -0.48,
     0.32
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.64,
    "color": "#ffdaa3",
    "size": 0.05,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain side-lit low fog hugging the ground throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT102",
  "name": "交差する光束",
  "cat": "体積光",
  "scene": "fog",
  "use": "空気の層・光路の可視化",
  "flags": {
   "fog": 0.45
  },
  "note": "左右の照射円錐が交差する体積だけが明るくなる。",
  "positive": "intersecting volumetric shafts from opposing sides",
  "lights": [
   {
    "source": "beam",
    "shape": "spot",
    "position": [
     -1.05,
     1.05,
     0.38
    ],
    "target": [
     0.43,
     -0.65,
     -0.58
    ],
    "power": 3.05,
    "color": "#ffdda3",
    "size": 0.15,
    "cone": 0.48,
    "role": "主光"
   },
   {
    "source": "beam2",
    "shape": "spot",
    "position": [
     1.13,
     0.87,
     -0.04
    ],
    "target": [
     -0.32,
     -0.62,
     -0.41
    ],
    "power": 2.78,
    "color": "#90d4ff",
    "size": 0.12,
    "cone": 0.47,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain intersecting volumetric shafts from opposing sides throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT103",
  "name": "柱間の切れ光",
  "cat": "体積光",
  "scene": "fog",
  "use": "空気の層・光路の可視化",
  "flags": {
   "fog": 0.48,
   "pattern": "bars"
  },
  "note": "柱間に見立てた縦の遮蔽で、光路を帯に分割する。",
  "positive": "alternating bands of illuminated haze behind upright occluders",
  "lights": [
   {
    "source": "beam",
    "shape": "spot",
    "position": [
     -1.05,
     1.05,
     0.38
    ],
    "target": [
     0.43,
     -0.65,
     -0.58
    ],
    "power": 3.05,
    "color": "#ffdda3",
    "size": 0.15,
    "cone": 0.48,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain alternating bands of illuminated haze behind upright occluders throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT104",
  "name": "白壁バウンス",
  "cat": "反射光",
  "scene": "material",
  "use": "肌・布・鏡面の間接光比較",
  "flags": {},
  "note": "大きな白壁の位置から柔らかい光を戻す。",
  "positive": "broad soft illumination redirected from a white wall",
  "lights": [
   {
    "source": "bounce",
    "shape": "area",
    "position": [
     -1.1,
     0.24,
     0.65
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.51,
    "color": "#e7e1d3",
    "size": 0.91,
    "cone": 1.2,
    "role": "反射面"
   }
  ],
  "temporal": "",
  "movie": "Maintain broad soft illumination redirected from a white wall throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT105",
  "name": "床バウンス",
  "cat": "反射光",
  "scene": "material",
  "use": "肌・布・鏡面の間接光比較",
  "flags": {},
  "note": "主光が届きにくい下面に床色の淡い返りを入れる。",
  "positive": "warm floor bounce under a directional key",
  "lights": [
   {
    "source": "key",
    "shape": "area",
    "position": [
     -1,
     0.95,
     1.6
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.7,
    "color": "#ffe7d3",
    "size": 0.23,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "floor",
    "shape": "area",
    "position": [
     0.1,
     -0.96,
     0.64
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.56,
    "color": "#e5bd97",
    "size": 0.83,
    "cone": 1.2,
    "role": "反射面"
   }
  ],
  "temporal": "",
  "movie": "Maintain warm floor bounce under a directional key throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT106",
  "name": "天井バウンス",
  "cat": "反射光",
  "scene": "material",
  "use": "肌・布・鏡面の間接光比較",
  "flags": {},
  "note": "天井を二次光源と見立て、上面から包む。",
  "positive": "diffuse ceiling bounce wrapping downward",
  "lights": [
   {
    "source": "ceiling",
    "shape": "area",
    "position": [
     -0.24,
     1.37,
     0.41
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.86,
    "color": "#e3ded2",
    "size": 0.99,
    "cone": 1.2,
    "role": "反射面"
   }
  ],
  "temporal": "",
  "movie": "Maintain diffuse ceiling bounce wrapping downward throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT107",
  "name": "彩色レフ板",
  "cat": "反射光",
  "scene": "material",
  "use": "肌・布・鏡面の間接光比較",
  "flags": {},
  "note": "中性のキーに緑の反射面からの局所色を足す。",
  "positive": "localized green reflector fill beneath a neutral key",
  "lights": [
   {
    "source": "key",
    "shape": "area",
    "position": [
     -1,
     0.95,
     1.6
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.7,
    "color": "#ffe7d3",
    "size": 0.23,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "moss",
    "shape": "area",
    "position": [
     -0.61,
     -0.65,
     0.3
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.86,
    "color": "#91ba6e",
    "size": 0.82,
    "cone": 1.2,
    "role": "反射面"
   }
  ],
  "temporal": "",
  "movie": "Maintain localized green reflector fill beneath a neutral key throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT108",
  "name": "銀レフのアクセント",
  "cat": "反射光",
  "scene": "material",
  "use": "肌・布・鏡面の間接光比較",
  "flags": {},
  "note": "狭い角度の銀レフで鏡面と輪郭に強い点を足す。",
  "positive": "concentrated silver reflector accent over soft key",
  "lights": [
   {
    "source": "soft",
    "shape": "area",
    "position": [
     -0.48,
     0.58,
     1.48
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.65,
    "color": "#fff1e4",
    "size": 0.55,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "silver",
    "shape": "disk",
    "position": [
     1.09,
     0.13,
     0.68
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.38,
    "color": "#c7e2fc",
    "size": 0.24,
    "cone": 1.2,
    "role": "反射面"
   }
  ],
  "temporal": "",
  "movie": "Maintain concentrated silver reflector accent over soft key throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT109",
  "name": "水面からの返り",
  "cat": "反射光",
  "scene": "material",
  "use": "肌・布・鏡面の間接光比較",
  "flags": {
   "pattern": "water"
  },
  "note": "下面だけに水面の集光が映り込む。",
  "positive": "rippled water reflections dancing beneath solid forms",
  "lights": [
   {
    "source": "sky",
    "shape": "area",
    "position": [
     0.04,
     1.92,
     0.82
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.76,
    "color": "#9abcff",
    "size": 1.18,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "aquaFloor",
    "shape": "disk",
    "position": [
     0.43,
     -0.88,
     0.36
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.2,
    "color": "#48bcd6",
    "size": 0.63,
    "cone": 1.2,
    "role": "反射面"
   }
  ],
  "temporal": "",
  "movie": "Maintain rippled water reflections dancing beneath solid forms throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "投影による屈折・集光の近似",
  "duration": 0
 },
 {
  "id": "LT110",
  "name": "濡れ床の鏡面",
  "cat": "反射光",
  "scene": "material",
  "use": "肌・布・鏡面の間接光比較",
  "flags": {
   "wet": 1
  },
  "note": "乾いた拡散面に細く強い反射の筋を追加する。",
  "positive": "sharp reflected practical lights on wet pavement",
  "lights": [
   {
    "source": "neon",
    "shape": "strip",
    "position": [
     -1.18,
     0.32,
     0.38
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.22,
    "color": "#ff538e",
    "size": 0.63,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "street",
    "shape": "spot",
    "position": [
     -0.66,
     1.34,
     0.37
    ],
    "target": [
     0.12,
     -0.58,
     0
    ],
    "power": 3.04,
    "color": "#ffcd87",
    "size": 0.14,
    "cone": 0.67,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain sharp reflected practical lights on wet pavement throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT111",
  "name": "水面コースティクス",
  "cat": "屈折光",
  "scene": "object",
  "use": "透明素材を通った光の投影",
  "flags": {
   "pattern": "water"
  },
  "note": "網のような集光線を上面と床に投影する。",
  "positive": "interconnected water caustic highlights on a receiving surface",
  "lights": [
   {
    "source": "sun",
    "shape": "sun",
    "position": [
     -2.7,
     2.8,
     2.3
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.35,
    "color": "#fff0cf",
    "size": 0.04,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain interconnected water caustic highlights on a receiving surface throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "投影による屈折・集光の近似",
  "duration": 0
 },
 {
  "id": "LT112",
  "name": "プリズムの色帯",
  "cat": "屈折光",
  "scene": "object",
  "use": "透明素材を通った光の投影",
  "flags": {
   "pattern": "prism"
  },
  "note": "入射した光を位置ごとに異なる色帯へ分ける。",
  "positive": "ordered spectral bands projected by a prism",
  "lights": [
   {
    "source": "hard",
    "shape": "point",
    "position": [
     -0.98,
     0.86,
     1.17
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.1,
    "color": "#ffe4c2",
    "size": 0.018,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain ordered spectral bands projected by a prism throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "投影による屈折・集光の近似",
  "duration": 0
 },
 {
  "id": "LT113",
  "name": "ガラス縁の集光",
  "cat": "屈折光",
  "scene": "object",
  "use": "透明素材を通った光の投影",
  "flags": {
   "pattern": "caustic"
  },
  "note": "細い曲線に光を集め、内側の暗部と対比させる。",
  "positive": "curving bright caustic seams from a glass edge",
  "lights": [
   {
    "source": "strip",
    "shape": "strip",
    "position": [
     -0.74,
     0.25,
     1.04
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.61,
    "color": "#eef7ff",
    "size": 0.64,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain curving bright caustic seams from a glass edge throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "投影による屈折・集光の近似",
  "duration": 0
 },
 {
  "id": "LT114",
  "name": "波板ガラスの縞",
  "cat": "屈折光",
  "scene": "object",
  "use": "透明素材を通った光の投影",
  "flags": {
   "pattern": "flutes"
  },
  "note": "縦長の集光線を規則的に繰り返す。",
  "positive": "parallel refractive streaks from fluted glass",
  "lights": [
   {
    "source": "window",
    "shape": "area",
    "position": [
     -0.94,
     0.64,
     0.78
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.9,
    "color": "#cde6ff",
    "size": 0.72,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain parallel refractive streaks from fluted glass throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "投影による屈折・集光の近似",
  "duration": 0
 },
 {
  "id": "LT115",
  "name": "宝石の多面投影",
  "cat": "屈折光",
  "scene": "object",
  "use": "透明素材を通った光の投影",
  "flags": {
   "pattern": "facet"
  },
  "note": "多面の角度差を想定し、離れた多角形の光斑を作る。",
  "positive": "fragmented faceted projections cast by cut crystal",
  "lights": [
   {
    "source": "point",
    "shape": "point",
    "position": [
     -0.69,
     0.7,
     1.07
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.8,
    "color": "#ffe4bb",
    "size": 0.025,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain fragmented faceted projections cast by cut crystal throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "投影による屈折・集光の近似",
  "duration": 0
 },
 {
  "id": "LT116",
  "name": "色ガラス透過",
  "cat": "屈折光",
  "scene": "object",
  "use": "透明素材を通った光の投影",
  "flags": {
   "pattern": "stained"
  },
  "note": "色の違う窓片を通した光を同じ受け面に並べる。",
  "positive": "stained-glass color pools separated by dark leading",
  "lights": [
   {
    "source": "window",
    "shape": "area",
    "position": [
     -0.94,
     0.64,
     0.78
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.9,
    "color": "#cde6ff",
    "size": 0.72,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain stained-glass color pools separated by dark leading throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "投影による屈折・集光の近似",
  "duration": 0
 },
 {
  "id": "LT117",
  "name": "完全シルエット",
  "cat": "シルエット",
  "scene": "figure",
  "use": "登場・匿名性・存在感",
  "flags": {
   "style": "sil",
   "bg": "wall",
   "ambient": 0.01
  },
  "note": "背景の明るさだけで人物の外形を読ませる。",
  "positive": "opaque black silhouette against a luminous field",
  "lights": [
   {
    "source": "wall",
    "shape": "spot",
    "position": [
     0.45,
     0.44,
     0.52
    ],
    "target": [
     0,
     0.2,
     -1.94
    ],
    "power": 2.1,
    "color": "#ffe7d1",
    "size": 0.28,
    "cone": 0.9,
    "role": "背景灯"
   }
  ],
  "temporal": "",
  "movie": "Maintain opaque black silhouette against a luminous field throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "作画上の照明表現",
  "duration": 0
 },
 {
  "id": "LT118",
  "name": "片側の顔だけ露出",
  "cat": "シルエット",
  "scene": "figure",
  "use": "登場・匿名性・存在感",
  "flags": {
   "bg": "wall"
  },
  "note": "外形を保ちながら片側の顔へ局所光を戻す。",
  "positive": "silhouette with a single exposed facial plane",
  "lights": [
   {
    "source": "wall",
    "shape": "spot",
    "position": [
     0.45,
     0.44,
     0.52
    ],
    "target": [
     0,
     0.2,
     -1.94
    ],
    "power": 2.1,
    "color": "#ffe7d1",
    "size": 0.28,
    "cone": 0.9,
    "role": "背景灯"
   },
   {
    "source": "facepin",
    "shape": "spot",
    "position": [
     -0.61,
     0.58,
     1.6
    ],
    "target": [
     -0.09,
     0.18,
     0.25
    ],
    "power": 2.13,
    "color": "#ffdfbe",
    "size": 0.09,
    "cone": 0.24,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain silhouette with a single exposed facial plane throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT119",
  "name": "霧の奥の影絵",
  "cat": "シルエット",
  "scene": "figure",
  "use": "登場・匿名性・存在感",
  "flags": {
   "fog": 0.4,
   "bg": "pool",
   "ambient": 0.015
  },
  "note": "奥の明るい霧と手前の人物の差を使う。",
  "positive": "dark figure in front of a luminous fog pocket",
  "lights": [
   {
    "source": "exitlight",
    "shape": "spot",
    "position": [
     0.05,
     0.25,
     -0.4
    ],
    "target": [
     0,
     -0.16,
     -1.94
    ],
    "power": 2.74,
    "color": "#ffe0ac",
    "size": 0.35,
    "cone": 0.85,
    "role": "背景灯"
   }
  ],
  "temporal": "",
  "movie": "Maintain dark figure in front of a luminous fog pocket throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT120",
  "name": "足元のみ接地光",
  "cat": "シルエット",
  "scene": "figure",
  "use": "登場・匿名性・存在感",
  "flags": {
   "bg": "gradient"
  },
  "note": "床面の光を残し、黒い脚が接する場所を示す。",
  "positive": "silhouette anchored by a narrow ground pool",
  "lights": [
   {
    "source": "wall",
    "shape": "spot",
    "position": [
     0.45,
     0.44,
     0.52
    ],
    "target": [
     0,
     0.2,
     -1.94
    ],
    "power": 2.1,
    "color": "#ffe7d1",
    "size": 0.28,
    "cone": 0.9,
    "role": "背景灯"
   },
   {
    "source": "exitlow",
    "shape": "bar",
    "position": [
     -0.78,
     -0.63,
     0.18
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.27,
    "color": "#a2ffc5",
    "size": 0.43,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain silhouette anchored by a narrow ground pool throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT121",
  "name": "縁の途切れる逆光",
  "cat": "シルエット",
  "scene": "figure",
  "use": "登場・匿名性・存在感",
  "flags": {
   "pattern": "bars",
   "ambient": 0.01,
   "bg": "black"
  },
  "note": "遮光で外周の数箇所を切り、全形を暗示する。",
  "positive": "broken edge light interrupting the silhouette contour",
  "lights": [
   {
    "source": "rim",
    "shape": "strip",
    "position": [
     1,
     0.65,
     -0.44
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.7,
    "color": "#ffe4bd",
    "size": 0.2,
    "cone": 1.2,
    "role": "逆光"
   }
  ],
  "temporal": "",
  "movie": "Maintain broken edge light interrupting the silhouette contour throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT122",
  "name": "透過色の影絵",
  "cat": "シルエット",
  "scene": "figure",
  "use": "登場・匿名性・存在感",
  "flags": {
   "style": "ink",
   "bg": "wall"
  },
  "note": "黒い外形の内側を一段の有彩暗部として描く。",
  "positive": "flat tinted silhouette against a bright field",
  "lights": [
   {
    "source": "wall",
    "shape": "spot",
    "position": [
     0.45,
     0.44,
     0.52
    ],
    "target": [
     0,
     0.2,
     -1.94
    ],
    "power": 2.1,
    "color": "#ffe7d1",
    "size": 0.28,
    "cone": 0.9,
    "role": "背景灯"
   }
  ],
  "temporal": "",
  "movie": "Maintain flat tinted silhouette against a bright field throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "作画上の照明表現",
  "duration": 0
 },
 {
  "id": "LT123",
  "name": "円形バックプール",
  "cat": "背景照明",
  "scene": "figure",
  "use": "人物と背景の距離を作る",
  "flags": {
   "bg": "pool"
  },
  "note": "人物の背後に丸い光溜まりを置く。",
  "positive": "circular background pool behind a dark figure",
  "lights": [
   {
    "source": "wall",
    "shape": "spot",
    "position": [
     0.45,
     0.44,
     0.52
    ],
    "target": [
     0,
     0.2,
     -1.94
    ],
    "power": 2.1,
    "color": "#ffe7d1",
    "size": 0.28,
    "cone": 0.9,
    "role": "背景灯"
   }
  ],
  "temporal": "",
  "movie": "Maintain circular background pool behind a dark figure throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT124",
  "name": "上下グラデーション",
  "cat": "背景照明",
  "scene": "figure",
  "use": "人物と背景の距離を作る",
  "flags": {
   "bg": "gradient"
  },
  "note": "上から下へ背景の明度を落として頭部を分ける。",
  "positive": "vertical background falloff separating the upper outline",
  "lights": [
   {
    "source": "sky",
    "shape": "area",
    "position": [
     0.04,
     1.92,
     0.82
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.76,
    "color": "#9abcff",
    "size": 1.18,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "soft",
    "shape": "area",
    "position": [
     -0.48,
     0.58,
     1.48
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.65,
    "color": "#fff1e4",
    "size": 0.55,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain vertical background falloff separating the upper outline throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT125",
  "name": "水平線の残光",
  "cat": "背景照明",
  "scene": "figure",
  "use": "人物と背景の距離を作る",
  "flags": {
   "bg": "horizon"
  },
  "note": "腰の後ろに細い水平の明部を通す。",
  "positive": "a thin luminous horizon behind the figure",
  "lights": [
   {
    "source": "horizon",
    "shape": "bar",
    "position": [
     1.57,
     -0.05,
     -0.3
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.12,
    "color": "#fb946f",
    "size": 0.98,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain a thin luminous horizon behind the figure throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT126",
  "name": "背景の対角スラッシュ",
  "cat": "背景照明",
  "scene": "figure",
  "use": "人物と背景の距離を作る",
  "flags": {
   "bg": "slash"
  },
  "note": "斜めの光帯を背景にだけ走らせる。",
  "positive": "diagonal slash of light restricted to the background",
  "lights": [
   {
    "source": "hard",
    "shape": "point",
    "position": [
     -0.98,
     0.86,
     1.17
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.1,
    "color": "#ffe4c2",
    "size": 0.018,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain diagonal slash of light restricted to the background throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT127",
  "name": "左右の背景分割",
  "cat": "背景照明",
  "scene": "figure",
  "use": "人物と背景の距離を作る",
  "flags": {
   "bg": "split"
  },
  "note": "左右で異なる背景明度にし、体の輪郭の読み方を変える。",
  "positive": "split-value backdrop separating opposing edges",
  "lights": [
   {
    "source": "wall",
    "shape": "spot",
    "position": [
     0.45,
     0.44,
     0.52
    ],
    "target": [
     0,
     0.2,
     -1.94
    ],
    "power": 2.1,
    "color": "#ffe7d1",
    "size": 0.28,
    "cone": 0.9,
    "role": "背景灯"
   },
   {
    "source": "coolfill",
    "shape": "area",
    "position": [
     1.23,
     0.31,
     1
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.85,
    "color": "#79aeff",
    "size": 0.67,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain split-value backdrop separating opposing edges throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT128",
  "name": "窓形バックライト",
  "cat": "背景照明",
  "scene": "figure",
  "use": "人物と背景の距離を作る",
  "flags": {
   "bg": "window"
  },
  "note": "背景のみに四角い投影を置き、手前を中性に保つ。",
  "positive": "rectangular window projection on the backdrop alone",
  "lights": [
   {
    "source": "wall",
    "shape": "spot",
    "position": [
     0.45,
     0.44,
     0.52
    ],
    "target": [
     0,
     0.2,
     -1.94
    ],
    "power": 2.1,
    "color": "#ffe7d1",
    "size": 0.28,
    "cone": 0.9,
    "role": "背景灯"
   }
  ],
  "temporal": "",
  "movie": "Maintain rectangular window projection on the backdrop alone throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT129",
  "name": "背後の巨大面光源",
  "cat": "背景照明",
  "scene": "figure",
  "use": "人物と背景の距離を作る",
  "flags": {
   "visible": 1,
   "bg": "wall"
  },
  "note": "画面の外へ続く面で背面を照らし、前面の顔を沈める。",
  "positive": "oversized off-frame luminous panel outlining the subject",
  "lights": [
   {
    "source": "giant",
    "shape": "area",
    "position": [
     -1.41,
     0.52,
     -0.38
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 3.3,
    "color": "#f6e0c9",
    "size": 1.48,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain oversized off-frame luminous panel outlining the subject throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT130",
  "name": "逆向きの局所影",
  "cat": "特殊照明",
  "scene": "face",
  "use": "異変・非現実・心理描写",
  "flags": {
   "style": "invert"
  },
  "note": "暗くなる領域を局所的に発光へ置換し、物理的な陰影を反転する。",
  "positive": "localized inverted shadow illumination",
  "lights": [
   {
    "source": "key",
    "shape": "area",
    "position": [
     -1,
     0.95,
     1.6
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.7,
    "color": "#ffe7d3",
    "size": 0.23,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain localized inverted shadow illumination throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "作画上の照明表現",
  "duration": 0
 },
 {
  "id": "LT131",
  "name": "正面を避ける二色光",
  "cat": "特殊照明",
  "scene": "face",
  "use": "異変・非現実・心理描写",
  "flags": {
   "style": "edge"
  },
  "note": "外側だけ二色の帯として強く描き、正面を黒く保つ。",
  "positive": "two-tone graphic rim with an unlit center",
  "lights": [
   {
    "source": "redrim",
    "shape": "strip",
    "position": [
     -0.94,
     0.68,
     -0.48
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 3.62,
    "color": "#ff365b",
    "size": 0.26,
    "cone": 1.2,
    "role": "逆光"
   },
   {
    "source": "cyanrim",
    "shape": "strip",
    "position": [
     1.08,
     0.41,
     -0.52
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 3.28,
    "color": "#43e6f3",
    "size": 0.29,
    "cone": 1.2,
    "role": "逆光"
   }
  ],
  "temporal": "",
  "movie": "Maintain two-tone graphic rim with an unlit center throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "作画上の照明表現",
  "duration": 0
 },
 {
  "id": "LT132",
  "name": "頬だけの幾何投影",
  "cat": "特殊照明",
  "scene": "face",
  "use": "異変・非現実・心理描写",
  "flags": {
   "pattern": "facet"
  },
  "note": "頬の狭い範囲に多角形の光を置く。",
  "positive": "angular shards of projected light localized to one cheek",
  "lights": [
   {
    "source": "facepin",
    "shape": "spot",
    "position": [
     -0.61,
     0.58,
     1.6
    ],
    "target": [
     -0.09,
     0.18,
     0.25
    ],
    "power": 2.13,
    "color": "#ffdfbe",
    "size": 0.09,
    "cone": 0.24,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain angular shards of projected light localized to one cheek throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "投影による屈折・集光の近似",
  "duration": 0
 },
 {
  "id": "LT133",
  "name": "冷たい眼窩と暖かな顎",
  "cat": "特殊照明",
  "scene": "face",
  "use": "異変・非現実・心理描写",
  "flags": {
   "pattern": "slit"
  },
  "note": "目の高さと顎下を分け、異なる発生源を感じさせる。",
  "positive": "isolated eye stripe above warm underlighting",
  "lights": [
   {
    "source": "pinkeye",
    "shape": "spot",
    "position": [
     -0.5,
     0.55,
     1.13
    ],
    "target": [
     -0.08,
     0.22,
     0.25
    ],
    "power": 2.2,
    "color": "#f978b5",
    "size": 0.11,
    "cone": 0.23,
    "role": "主光"
   },
   {
    "source": "fire",
    "shape": "point",
    "position": [
     -0.3,
     -0.64,
     0.59
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.38,
    "color": "#ff8b43",
    "size": 0.13,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain isolated eye stripe above warm underlighting throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT134",
  "name": "内部発光風の透過縁",
  "cat": "特殊照明",
  "scene": "face",
  "use": "異変・非現実・心理描写",
  "flags": {
   "style": "trans"
  },
  "note": "逆光側の薄い輪郭に温かい透過色を足す。",
  "positive": "warm translucent edge glow on backlit thin surfaces",
  "lights": [
   {
    "source": "back",
    "shape": "disk",
    "position": [
     0.05,
     0.43,
     -0.88
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 4,
    "color": "#ffe2b9",
    "size": 0.36,
    "cone": 1.2,
    "role": "逆光"
   }
  ],
  "temporal": "",
  "movie": "Maintain warm translucent edge glow on backlit thin surfaces throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "作画上の照明表現",
  "duration": 0
 },
 {
  "id": "LT135",
  "name": "光の抜けた暗円",
  "cat": "特殊照明",
  "scene": "face",
  "use": "異変・非現実・心理描写",
  "flags": {
   "pattern": "eclipse"
  },
  "note": "正面照明に丸い欠落を作り、光のある周囲で暗部を囲む。",
  "positive": "a circular shadow void inside a broad frontal field",
  "lights": [
   {
    "source": "front",
    "shape": "disk",
    "position": [
     0.02,
     0.1,
     1.85
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.65,
    "color": "#fff0e0",
    "size": 0.24,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain a circular shadow void inside a broad frontal field throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "光源配置による照明",
  "duration": 0
 },
 {
  "id": "LT136",
  "name": "二段セル影",
  "cat": "アニメ照明",
  "scene": "face",
  "use": "イラスト・アニメの色面設計",
  "flags": {
   "style": "cel"
  },
  "note": "連続した明度を二段にまとめ、頬に明確な影の縁を作る。",
  "positive": "two-step cel shadow with a decisive cheek boundary",
  "lights": [
   {
    "source": "loop",
    "shape": "area",
    "position": [
     -0.72,
     0.74,
     1.62
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.82,
    "color": "#ffead8",
    "size": 0.22,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain two-step cel shadow with a decisive cheek boundary throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "作画上の照明表現",
  "duration": 0
 },
 {
  "id": "LT137",
  "name": "三段セル影",
  "cat": "アニメ照明",
  "scene": "face",
  "use": "イラスト・アニメの色面設計",
  "flags": {
   "style": "three"
  },
  "note": "暗部・半影・明部を三つの色面として読む。",
  "positive": "three distinct cel shading bands",
  "lights": [
   {
    "source": "rembrandt",
    "shape": "area",
    "position": [
     -1.28,
     1.12,
     0.93
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.15,
    "color": "#ffe6cf",
    "size": 0.15,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "fill",
    "shape": "area",
    "position": [
     1,
     0.23,
     1.75
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.55,
    "color": "#d9e8ff",
    "size": 0.6,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain three distinct cel shading bands throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "作画上の照明表現",
  "duration": 0
 },
 {
  "id": "LT138",
  "name": "有色トレス",
  "cat": "アニメ照明",
  "scene": "face",
  "use": "イラスト・アニメの色面設計",
  "flags": {
   "style": "trace"
  },
  "note": "暗い輪郭を光源側では周囲に近い色へ置き換える。",
  "positive": "colored linework softened on the illuminated contour",
  "lights": [
   {
    "source": "side",
    "shape": "area",
    "position": [
     -1.35,
     0.23,
     0.12
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2,
    "color": "#ffe3c4",
    "size": 0.25,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "bounce",
    "shape": "area",
    "position": [
     -1.1,
     0.24,
     0.65
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.51,
    "color": "#e7e1d3",
    "size": 0.91,
    "cone": 1.2,
    "role": "反射面"
   }
  ],
  "temporal": "",
  "movie": "Maintain colored linework softened on the illuminated contour throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "作画上の照明表現",
  "duration": 0
 },
 {
  "id": "LT139",
  "name": "誇張リム",
  "cat": "アニメ照明",
  "scene": "face",
  "use": "イラスト・アニメの色面設計",
  "flags": {
   "style": "wide"
  },
  "note": "物理的な縁より広い帯を演出的に加える。",
  "positive": "broad stylized edge band around the lit contour",
  "lights": [
   {
    "source": "rim",
    "shape": "strip",
    "position": [
     1,
     0.65,
     -0.44
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.7,
    "color": "#ffe4bd",
    "size": 0.2,
    "cone": 1.2,
    "role": "逆光"
   },
   {
    "source": "soft",
    "shape": "area",
    "position": [
     -0.48,
     0.58,
     1.48
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.65,
    "color": "#fff1e4",
    "size": 0.55,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain broad stylized edge band around the lit contour throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "作画上の照明表現",
  "duration": 0
 },
 {
  "id": "LT140",
  "name": "髪の天使の輪",
  "cat": "アニメ照明",
  "scene": "face",
  "use": "イラスト・アニメの色面設計",
  "flags": {
   "style": "hairband"
  },
  "note": "髪の面の一定の高さに連続する反射帯を作る。",
  "positive": "graphic halo highlight band across the hair",
  "lights": [
   {
    "source": "beauty",
    "shape": "disk",
    "position": [
     0.01,
     1.15,
     1.27
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.03,
    "color": "#fff0d8",
    "size": 0.43,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain graphic halo highlight band across the hair throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "作画上の照明表現",
  "duration": 0
 },
 {
  "id": "LT141",
  "name": "影色の寒色化",
  "cat": "アニメ照明",
  "scene": "face",
  "use": "イラスト・アニメの色面設計",
  "flags": {
   "style": "coolshadow"
  },
  "note": "肌の暗部を黒くする代わりに寒色の面として残す。",
  "positive": "cool colored shadow shapes beneath warm cel highlights",
  "lights": [
   {
    "source": "warm",
    "shape": "area",
    "position": [
     -0.86,
     0.77,
     1.4
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.85,
    "color": "#ffad6c",
    "size": 0.29,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain cool colored shadow shapes beneath warm cel highlights throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "作画上の照明表現",
  "duration": 0
 },
 {
  "id": "LT142",
  "name": "白抜きハイライト",
  "cat": "アニメ照明",
  "scene": "face",
  "use": "イラスト・アニメの色面設計",
  "flags": {
   "style": "white"
  },
  "note": "明るい反射を白い色面に切り、素材のつやを強調する。",
  "positive": "hard white highlight cutouts on reflective planes",
  "lights": [
   {
    "source": "hard",
    "shape": "point",
    "position": [
     -0.98,
     0.86,
     1.17
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.1,
    "color": "#ffe4c2",
    "size": 0.018,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "",
  "movie": "Maintain hard white highlight cutouts on reflective planes throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "作画上の照明表現",
  "duration": 0
 },
 {
  "id": "LT143",
  "name": "旋回キー",
  "cat": "動的照明",
  "scene": "figure",
  "use": "MV・舞台の転換・時間の表現",
  "flags": {
   "anim": "orbit"
  },
  "note": "主光が人物の周囲を回り、頬の明部が逆側へ移る。",
  "positive": "an orbiting key carrying the illuminated cheek from side to side",
  "lights": [
   {
    "source": "key",
    "shape": "area",
    "position": [
     -1,
     0.95,
     1.6
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.7,
    "color": "#ffe7d3",
    "size": 0.23,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "The key circles the subject; the bright facial plane rolls into a rim and returns.",
  "movie": "Establish an orbiting key carrying the illuminated cheek from side to side. The key circles the subject; the bright facial plane rolls into a rim and returns.",
  "classification": "光源配置による照明",
  "duration": 6
 },
 {
  "id": "LT144",
  "name": "サーチライト走査",
  "cat": "動的照明",
  "scene": "figure",
  "use": "MV・舞台の転換・時間の表現",
  "flags": {
   "anim": "sweep",
   "fog": 0.3
  },
  "note": "狭い照射範囲が床から人物を横切る。",
  "positive": "a sweeping searchlight crossing the figure and the ground",
  "lights": [
   {
    "source": "spot",
    "shape": "spot",
    "position": [
     0.68,
     1.37,
     0.92
    ],
    "target": [
     0,
     -0.16,
     0.03
    ],
    "power": 3.12,
    "color": "#fff0c9",
    "size": 0.09,
    "cone": 0.38,
    "role": "主光"
   }
  ],
  "temporal": "The narrow beam sweeps across the floor, reveals the subject and clears it.",
  "movie": "Establish a sweeping searchlight crossing the figure and the ground. The narrow beam sweeps across the floor, reveals the subject and clears it.",
  "classification": "光源配置による照明",
  "duration": 6
 },
 {
  "id": "LT145",
  "name": "ネオン点火",
  "cat": "動的照明",
  "scene": "figure",
  "use": "MV・舞台の転換・時間の表現",
  "flags": {
   "anim": "ignite"
  },
  "note": "線光源が不均一に立ち上がり、脇の反射が追って現れる。",
  "positive": "a neon tube striking unevenly before reaching steady output",
  "lights": [
   {
    "source": "neon",
    "shape": "strip",
    "position": [
     -1.18,
     0.32,
     0.38
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.22,
    "color": "#ff538e",
    "size": 0.63,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "cyanbar",
    "shape": "bar",
    "position": [
     1.12,
     -0.13,
     0.21
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.65,
    "color": "#5bebe6",
    "size": 0.57,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "The tube strikes unevenly before settling into steady illumination.",
  "movie": "Establish a neon tube striking unevenly before reaching steady output. The tube strikes unevenly before settling into steady illumination.",
  "classification": "光源配置による照明",
  "duration": 6
 },
 {
  "id": "LT146",
  "name": "舞台のクロスフェード",
  "cat": "動的照明",
  "scene": "figure",
  "use": "MV・舞台の転換・時間の表現",
  "flags": {
   "anim": "cross"
  },
  "note": "片側が落ちる間に反対側が立ち、主従が入れ替わる。",
  "positive": "crossfading opposing stage lights exchanging dominance",
  "lights": [
   {
    "source": "redside",
    "shape": "strip",
    "position": [
     -1.03,
     0.27,
     0.59
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.32,
    "color": "#ff3956",
    "size": 0.24,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "cyanside",
    "shape": "strip",
    "position": [
     1.09,
     0.11,
     0.47
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.15,
    "color": "#40e4d8",
    "size": 0.33,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "One side light fades as the opposite side rises, exchanging dominance.",
  "movie": "Establish crossfading opposing stage lights exchanging dominance. One side light fades as the opposite side rises, exchanging dominance.",
  "classification": "光源配置による照明",
  "duration": 6
 },
 {
  "id": "LT147",
  "name": "木陰の風",
  "cat": "動的照明",
  "scene": "figure",
  "use": "MV・舞台の転換・時間の表現",
  "flags": {
   "pattern": "leaves",
   "anim": "drift"
  },
  "note": "葉の隙間を通った光が風に流れ、明暗の斑が移る。",
  "positive": "wind-driven dappled sunlight drifting across surfaces",
  "lights": [
   {
    "source": "sun",
    "shape": "sun",
    "position": [
     -2.7,
     2.8,
     2.3
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.35,
    "color": "#fff0cf",
    "size": 0.04,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "sky",
    "shape": "area",
    "position": [
     0.04,
     1.92,
     0.82
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.76,
    "color": "#9abcff",
    "size": 1.18,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "The gaps in the canopy drift across the surface over a stable sky fill.",
  "movie": "Establish wind-driven dappled sunlight drifting across surfaces. The gaps in the canopy drift across the surface over a stable sky fill.",
  "classification": "光源配置による照明",
  "duration": 6
 },
 {
  "id": "LT148",
  "name": "足元からの発光伝播",
  "cat": "動的照明",
  "scene": "figure",
  "use": "MV・舞台の転換・時間の表現",
  "flags": {
   "pattern": "front",
   "anim": "rise"
  },
  "note": "低い位置から順に明るい帯が上方へ通り過ぎる。",
  "positive": "a luminous wavefront propagating upward from ground level",
  "lights": [
   {
    "source": "under",
    "shape": "point",
    "position": [
     0.02,
     -1.25,
     0.52
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.91,
    "color": "#ffe3c4",
    "size": 0.12,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "A front of illumination propagates upward and fades above the subject.",
  "movie": "Establish a luminous wavefront propagating upward from ground level. A front of illumination propagates upward and fades above the subject.",
  "classification": "光源配置による照明",
  "duration": 6
 },
 {
  "id": "LT149",
  "name": "車窓の通過光",
  "cat": "動的照明",
  "scene": "figure",
  "use": "MV・舞台の転換・時間の表現",
  "flags": {
   "pattern": "bars",
   "anim": "pass"
  },
  "note": "平行な灯りの切れ目が連続して体を通る。",
  "positive": "moving bands of passing roadside light",
  "lights": [
   {
    "source": "bar",
    "shape": "bar",
    "position": [
     -0.38,
     0.72,
     0.97
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.73,
    "color": "#fff3cb",
    "size": 0.62,
    "cone": 1.2,
    "role": "主光"
   }
  ],
  "temporal": "Bright bands travel past in succession with dark intervals between them.",
  "movie": "Establish moving bands of passing roadside light. Bright bands travel past in succession with dark intervals between them.",
  "classification": "光源配置による照明",
  "duration": 6
 },
 {
  "id": "LT150",
  "name": "稲光の環境露出",
  "cat": "動的照明",
  "scene": "figure",
  "use": "MV・舞台の転換・時間の表現",
  "flags": {
   "anim": "flash"
  },
  "note": "空全体が短く明るくなり、元の夜光へなだらかに戻る。",
  "positive": "a brief sky-wide flash decaying into steady moonlight",
  "lights": [
   {
    "source": "sky",
    "shape": "area",
    "position": [
     0.04,
     1.92,
     0.82
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.76,
    "color": "#9abcff",
    "size": 1.18,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "moon",
    "shape": "sun",
    "position": [
     -2,
     2.55,
     -0.32
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.35,
    "color": "#a4c8ff",
    "size": 0.035,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "The sky flashes briefly, then exposed surfaces decay into moonlight.",
  "movie": "Establish a brief sky-wide flash decaying into steady moonlight. The sky flashes briefly, then exposed surfaces decay into moonlight.",
  "classification": "光源配置による照明",
  "duration": 6
 },
 {
  "id": "LT151",
  "name": "紅い登場の縁",
  "cat": "複合照明",
  "scene": "figure",
  "use": "映画・MVの照明設計",
  "flags": {
   "bg": "black",
   "style": "wide",
   "ambient": 0.012
  },
  "note": "黒背景から片肩に赤い光の帯を出し、顔の情報を抑える。",
  "positive": "crimson rear edge against black, concentrated shoulder separation",
  "parts": [
   "LT023",
   "LT048",
   "LT139"
  ],
  "lights": [
   {
    "source": "redrim",
    "shape": "strip",
    "position": [
     -0.94,
     0.68,
     -0.48
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 3.62,
    "color": "#ff365b",
    "size": 0.26,
    "cone": 1.2,
    "role": "逆光"
   },
   {
    "source": "hair",
    "shape": "spot",
    "position": [
     0.14,
     0.98,
     -0.18
    ],
    "target": [
     0,
     0.45,
     0.02
    ],
    "power": 2.6,
    "color": "#ffe6c3",
    "size": 0.14,
    "cone": 0.62,
    "role": "逆光"
   }
  ],
  "temporal": "",
  "movie": "Maintain crimson rear edge against black, concentrated shoulder separation throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "作画上の照明表現",
  "duration": 0
 },
 {
  "id": "LT152",
  "name": "青緑の夜と手元の火",
  "cat": "複合照明",
  "scene": "face",
  "use": "映画・MVの照明設計",
  "flags": {
   "anim": "fire",
   "visible": 1
  },
  "note": "青緑の環境を残して手元側の頬だけを暖める。",
  "positive": "teal side fill and a localized warm practical near the cheek",
  "parts": [
   "LT051",
   "LT090"
  ],
  "lights": [
   {
    "source": "fire",
    "shape": "point",
    "position": [
     -0.3,
     -0.64,
     0.59
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.38,
    "color": "#ff8b43",
    "size": 0.13,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "cyanside",
    "shape": "strip",
    "position": [
     1.09,
     0.11,
     0.47
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.15,
    "color": "#40e4d8",
    "size": 0.33,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "The low amber emitter flickers irregularly while the surrounding fill stays steady.",
  "movie": "Establish teal side fill and a localized warm practical near the cheek. The low amber emitter flickers irregularly while the surrounding fill stays steady.",
  "classification": "複合照明レシピ",
  "duration": 6
 },
 {
  "id": "LT153",
  "name": "月下の霧の門",
  "cat": "複合照明",
  "scene": "fog",
  "use": "映画・MVの照明設計",
  "flags": {
   "fog": 0.52,
   "bg": "pool",
   "ambient": 0.02
  },
  "note": "遠方の月光と斜めの光束の前に人物を沈める。",
  "positive": "moonlit gate with angled fog shafts and a dark figure",
  "parts": [
   "LT074",
   "LT097",
   "LT119"
  ],
  "lights": [
   {
    "source": "beam",
    "shape": "spot",
    "position": [
     -1.05,
     1.05,
     0.38
    ],
    "target": [
     0.43,
     -0.65,
     -0.58
    ],
    "power": 3.05,
    "color": "#ffdda3",
    "size": 0.15,
    "cone": 0.48,
    "role": "主光"
   },
   {
    "source": "moon",
    "shape": "sun",
    "position": [
     -2,
     2.55,
     -0.32
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.35,
    "color": "#a4c8ff",
    "size": 0.035,
    "cone": 1.2,
    "role": "補助光"
   },
   {
    "source": "exitlight",
    "shape": "spot",
    "position": [
     0.05,
     0.25,
     -0.4
    ],
    "target": [
     0,
     -0.16,
     -1.94
    ],
    "power": 2.74,
    "color": "#ffe0ac",
    "size": 0.35,
    "cone": 0.85,
    "role": "背景灯"
   }
  ],
  "temporal": "",
  "movie": "Maintain moonlit gate with angled fog shafts and a dark figure throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "複合照明レシピ",
  "duration": 0
 },
 {
  "id": "LT154",
  "name": "魔法陣の反照",
  "cat": "複合照明",
  "scene": "figure",
  "use": "映画・MVの照明設計",
  "flags": {
   "pattern": "sigil",
   "visible": 1,
   "anim": "pulse"
  },
  "note": "床の紋から上向きの投影と紫の返りを顎に重ねる。",
  "positive": "luminous floor sigil projecting upward with violet reflected fill",
  "parts": [
   "LT093",
   "LT012",
   "LT107"
  ],
  "lights": [
   {
    "source": "under",
    "shape": "point",
    "position": [
     0.02,
     -1.25,
     0.52
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.91,
    "color": "#ffe3c4",
    "size": 0.12,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "orb",
    "shape": "disk",
    "position": [
     0.46,
     -0.43,
     0.42
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.03,
    "color": "#bc87ff",
    "size": 0.13,
    "cone": 1.2,
    "role": "補助光"
   },
   {
    "source": "bluefloor",
    "shape": "area",
    "position": [
     0.12,
     -0.9,
     0.54
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.23,
    "color": "#588eff",
    "size": 0.7,
    "cone": 1.2,
    "role": "反射面"
   }
  ],
  "temporal": "The emission swells and subsides as light rises from the ground.",
  "movie": "Establish luminous floor sigil projecting upward with violet reflected fill. The emission swells and subsides as light rises from the ground.",
  "classification": "複合照明レシピ",
  "duration": 6
 },
 {
  "id": "LT155",
  "name": "雨上がりのネオン街",
  "cat": "複合照明",
  "scene": "hall",
  "use": "映画・MVの照明設計",
  "flags": {
   "wet": 1,
   "fog": 0.12
  },
  "note": "縦の看板の色が濡れた床へ伸び、街灯の円錐と交差する。",
  "positive": "neon spill reflected on wet pavement beneath a streetlamp",
  "parts": [
   "LT086",
   "LT110",
   "LT083"
  ],
  "lights": [
   {
    "source": "neon",
    "shape": "strip",
    "position": [
     -1.18,
     0.32,
     0.38
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.22,
    "color": "#ff538e",
    "size": 0.63,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "cyanbar",
    "shape": "bar",
    "position": [
     1.12,
     -0.13,
     0.21
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.65,
    "color": "#5bebe6",
    "size": 0.57,
    "cone": 1.2,
    "role": "補助光"
   },
   {
    "source": "street",
    "shape": "spot",
    "position": [
     -0.66,
     1.34,
     0.37
    ],
    "target": [
     0.12,
     -0.58,
     0
    ],
    "power": 3.04,
    "color": "#ffcd87",
    "size": 0.14,
    "cone": 0.67,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain neon spill reflected on wet pavement beneath a streetlamp throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "複合照明レシピ",
  "duration": 0
 },
 {
  "id": "LT156",
  "name": "格子越しのカラーキー",
  "cat": "複合照明",
  "scene": "face",
  "use": "映画・MVの照明設計",
  "flags": {
   "pattern": "lattice"
  },
  "note": "硬い格子影の中に反対色のフィルを残す。",
  "positive": "hard geometric gobo in warm key with cool fill in shadow",
  "parts": [
   "LT037",
   "LT066",
   "LT051"
  ],
  "lights": [
   {
    "source": "hard",
    "shape": "point",
    "position": [
     -0.98,
     0.86,
     1.17
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.1,
    "color": "#ffe4c2",
    "size": 0.018,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "coolfill",
    "shape": "area",
    "position": [
     1.23,
     0.31,
     1
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.85,
    "color": "#79aeff",
    "size": 0.67,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain hard geometric gobo in warm key with cool fill in shadow throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "複合照明レシピ",
  "duration": 0
 },
 {
  "id": "LT157",
  "name": "ステージの金粉",
  "cat": "複合照明",
  "scene": "fog",
  "use": "映画・MVの照明設計",
  "flags": {
   "fog": 0.31,
   "particles": 1,
   "anim": "dust"
  },
  "note": "舞台の狭い光束に塵が浮き、逆光で肩を縁取る。",
  "positive": "stage spotlight with rear edge and illuminated dust inside the beam",
  "parts": [
   "LT085",
   "LT023",
   "LT098"
  ],
  "lights": [
   {
    "source": "spot",
    "shape": "spot",
    "position": [
     0.68,
     1.37,
     0.92
    ],
    "target": [
     0,
     -0.16,
     0.03
    ],
    "power": 3.12,
    "color": "#fff0c9",
    "size": 0.09,
    "cone": 0.38,
    "role": "主光"
   },
   {
    "source": "rim",
    "shape": "strip",
    "position": [
     1,
     0.65,
     -0.44
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 2.7,
    "color": "#ffe4bd",
    "size": 0.2,
    "cone": 1.2,
    "role": "逆光"
   }
  ],
  "temporal": "Suspended motes briefly catch the beam and recede into the haze.",
  "movie": "Establish stage spotlight with rear edge and illuminated dust inside the beam. Suspended motes briefly catch the beam and recede into the haze.",
  "classification": "複合照明レシピ",
  "duration": 6
 },
 {
  "id": "LT158",
  "name": "月明かりのセル影",
  "cat": "複合照明",
  "scene": "face",
  "use": "映画・MVの照明設計",
  "flags": {
   "style": "cel",
   "ambient": 0.035
  },
  "note": "寒色の斜光を色面に切り、髪の縁に淡い光を戻す。",
  "positive": "cool moonlit cel shadows with a pale hair rim",
  "parts": [
   "LT074",
   "LT136",
   "LT021"
  ],
  "lights": [
   {
    "source": "moon",
    "shape": "sun",
    "position": [
     -2,
     2.55,
     -0.32
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.35,
    "color": "#a4c8ff",
    "size": 0.035,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "hair",
    "shape": "spot",
    "position": [
     0.14,
     0.98,
     -0.18
    ],
    "target": [
     0,
     0.45,
     0.02
    ],
    "power": 2.6,
    "color": "#ffe6c3",
    "size": 0.14,
    "cone": 0.62,
    "role": "逆光"
   },
   {
    "source": "coolfill",
    "shape": "area",
    "position": [
     1.23,
     0.31,
     1
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.85,
    "color": "#79aeff",
    "size": 0.67,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain cool moonlit cel shadows with a pale hair rim throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "作画上の照明表現",
  "duration": 0
 },
 {
  "id": "LT159",
  "name": "夜の車窓ポートレート",
  "cat": "複合照明",
  "scene": "face",
  "use": "映画・MVの照明設計",
  "flags": {
   "pattern": "bars",
   "anim": "pass"
  },
  "note": "断続的な線光源が頬を通り、合間に寒色光が残る。",
  "positive": "passing barred light across a face above steady cool window fill",
  "parts": [
   "LT149",
   "LT031",
   "LT051"
  ],
  "lights": [
   {
    "source": "bar",
    "shape": "bar",
    "position": [
     -0.38,
     0.72,
     0.97
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.73,
    "color": "#fff3cb",
    "size": 0.62,
    "cone": 1.2,
    "role": "主光"
   },
   {
    "source": "coolfill",
    "shape": "area",
    "position": [
     1.23,
     0.31,
     1
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 0.85,
    "color": "#79aeff",
    "size": 0.67,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "Bright bands travel past in succession with dark intervals between them.",
  "movie": "Establish passing barred light across a face above steady cool window fill. Bright bands travel past in succession with dark intervals between them.",
  "classification": "複合照明レシピ",
  "duration": 6
 },
 {
  "id": "LT160",
  "name": "夜明けの礼拝堂",
  "cat": "複合照明",
  "scene": "hall",
  "use": "映画・MVの照明設計",
  "flags": {
   "pattern": "window",
   "fog": 0.34
  },
  "note": "高い窓から朝の光束を通し、白壁の返りで柱の影を開く。",
  "positive": "dawn window shafts and broad wall bounce between stone columns",
  "parts": [
   "LT070",
   "LT064",
   "LT104"
  ],
  "lights": [
   {
    "source": "beam",
    "shape": "spot",
    "position": [
     -1.05,
     1.05,
     0.38
    ],
    "target": [
     0.43,
     -0.65,
     -0.58
    ],
    "power": 3.05,
    "color": "#ffdda3",
    "size": 0.15,
    "cone": 0.48,
    "role": "主光"
   },
   {
    "source": "bounce",
    "shape": "area",
    "position": [
     -1.1,
     0.24,
     0.65
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.51,
    "color": "#e7e1d3",
    "size": 0.91,
    "cone": 1.2,
    "role": "反射面"
   },
   {
    "source": "dawn",
    "shape": "sun",
    "position": [
     -3.7,
     0.68,
     0.89
    ],
    "target": [
     0,
     0,
     0.08
    ],
    "power": 1.48,
    "color": "#ffba82",
    "size": 0.12,
    "cone": 1.2,
    "role": "補助光"
   }
  ],
  "temporal": "",
  "movie": "Maintain dawn window shafts and broad wall bounce between stone columns throughout the shot, keeping the source positions and the shadow pattern steady.",
  "classification": "複合照明レシピ",
  "duration": 0
 }
];
