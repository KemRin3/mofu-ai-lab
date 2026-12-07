# 画像生成用・構図図鑑

[図鑑を開く](https://kemrin3.github.io/mofu-ai-lab/experiments/composition-atlas/)

一覧で構図の形を選び、カードを開くと解説と参照PNGを並べて確認できます。英語プロンプトは衣装や画風の指定に追加してください。参照画像を使う場合は詳細画面の「参照PNGを保存」から取得できます。矢印や補助線を含むSVGは解説用です。

13分類・205構図を収録し、うち26件はフック構図です。名前・英名・カテゴリ・タグ・IDで検索できます。一覧の画像は模式図、参照PNG、テキスト生成例、参照あり生成例に切り替えられます。詳細で「比較に追加」を選ぶと、最大4件を並べて比較できます。左右キーで現在の検索結果を移動します。個別の構図へのリンクはURL末尾の `#構図ID` で共有できます。フォルダをまとめてダウンロードすれば `index.html` を直接開けます。

## データと素材

|ファイル|用途|
|---|---|
|[catalog.json](catalog.json)|配色カタログと同じ `items[]` 形式。日英名称、カテゴリ、タグ、配置、占有率、奥行き、効果、プロンプト、素材とサンプルの所在を構図IDで取得|
|[プロンプト集](prompts/compositions.tsv)|UTF-8 BOM付きTSV。ID・日本語名・Positive・Negative|
|`thumbs/<id>.svg`|補助線を重ねた解説図|
|`references/<id>.png`|説明要素を含まない、960×600の参照画像|
|`images/`|実際に生成できたサンプルの公開用画像|
|[生成条件](samples/manifest.json)|画像別の使用モデル、入力プロンプト、参照PNG、シード、ステップ数、反映評価|
|`data/`|構図本文、参照画像の描画要素、解説用の補助線|
|`scripts/build.py`|CPUでSVG・PNG・JSON・TSV・データ埋め込みHTMLを作成|

`items[].samples.text` と `items[].samples.guided` は独立しています。`status: pending` は未生成、`image` は公開ファイルへの相対パスまたは `null` です。生成と構図の反映評価を別に記録します。占有率は作画時の目安です。関連構図・組み合わせの値は同じカタログ内のIDです。

## サンプルの生成と更新

配色カタログの同梱PNGには MOFU Image Engine の生成メタデータがあり、調査した画像では MiniMax-H3-Image W4A8、Euler / Simple、6ステップ、CFG 1 を使用していました。同じエンジンで構図比較を行うためのバッチを生成できます。テキストのみと参照ありでシード、画風、衣装、基本プロンプトを揃え、参照ありの条件にのみガイドPNGとその用途を追加します。人物を必要とする題材には黄土色のジャケットの旅人を使います。生成結果に構図の食い違いがある場合は `samples/manifest.json` の当該モードの `review` に記録します。

```powershell
python scripts/build.py
python scripts/prepare_samples.py <作業ディレクトリ>
# GPUとエンジンのキューが空いていることを確認して実行
<エンジンのrun.bat> batch --yaml <作業ディレクトリ>/cuts.yaml
python scripts/prepare_samples.py <作業ディレクトリ> --import-results
python scripts/build.py
```

ビルドには PySide6、ローカル生成バッチの準備・取込には Pillow と PyYAML を使用します。ビューアの閲覧にはいずれも不要です。エンジンのコード変更は必要ありません。

H3の生成ではモデル仕様に合わせてNegative欄を空にしています。図鑑に収録したNegativeは対応モデル向けにコピーできます。横長版に加え、吹き抜け断面には縦長、円卓と半水面には正方形の参照PNGを収録しました。

## 構図技法の資料

- 視線を導く線、収束線、人物の視線による暗示を、配置と誘導の項目に反映しました。[Adobe Lightroom Academy — Leading Lines](https://lightroom.adobe.com/academy/principles/composition/leading-lines)
- 画角、焦点、カメラの位置、フレーミングの区別を参照しました。[Yale Film Analysis — Cinematography](https://filmanalysis.yale.edu/cinematography/)
- 前景と遠景の人物関係、正面配置、セットと人体の尺度を参照しました。[Yale Film Analysis — Mise-en-scène](https://filmanalysis.yale.edu/mise-en-scene/)
- 焦点距離・画角と撮影距離の関係を参照しました。[Nikon — Understanding Focal Length](https://www.nikonusa.com/learn-and-explore/c/products-and-innovation/understanding-focal-length)
- 複数人物のフレーミングと二つの距離に焦点を置くショットを参照しました。[StudioBinder — Three Shot](https://www.studiobinder.com/camera-shots/framing/three-shot/)・[Split Diopter](https://www.studiobinder.com/camera-shots/focus/split-diopter-shot/)
- フック構図には、画面外の存在や重力の錯覚など、複数の技法を組み合わせた演出例も収録します。こうした項目名は画像を探すための記述名です。

