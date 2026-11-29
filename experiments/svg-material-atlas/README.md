# SVG Material Atlas / SVG質感カタログ

An offline visual catalog of SVG materials, lighting, typography, ornamental frames, and motion-graphics overlays.

**[Open the catalog](dist/index.html)** — download this directory and open `index.html` or `dist/index.html` in Chrome or Edge. On GitHub, HTML files are shown as source; download them for local viewing or use an independently configured static host. No server, package installation, or network connection is needed to browse.

## Visual intent lookup / 視覚表現逆引き図鑑

[加工前後を見ながら逆引きする](dist/visual-lookup.html) · [文章版](visual-lookup.md) · [AI用JSON](visual-lookup.json)

技法名を知らなくても、文字・帯・図形・枠・光などの欲しい見た目から既存SVG技法を選べる31件の索引。既存見本と未レンダの応用案を区別します。

## Contents

- 96 implemented studies across 10 categories, including gradients, metals, glass/gems, optical materials, surface textures, dimensional shading, lights, frames, typography, and compositions.
- 50 animated studies; eight cyber UI frames; twelve production effects and transitions.
- Three selective-application examples that change only the moon in an existing vector portrait.
- Japanese/English names, stable IDs, before/after views, technical notes, complete SVG source, clipboard copy, and SVG downloads.
- Transparent overlay exports for cyber frames and production effects.

「サイバーUI」「映像素材」ボタンから追加素材へ移動できます。MOTIONラベルには反射走査・回転・明滅などの動きの種類を表示します。

## Reuse

`dist/svg/<ID>.svg` is the complete study, `<ID>-before.svg` is the unprocessed comparison, and `<ID>-overlay.svg`, where supplied, removes the backdrop and central specimen text. Copy definitions, shapes, clipping, and layer order together. Change ID prefixes and their references when combining instances.

Most material studies share a circle, ring, rounded plate, and lettering so their surfaces can be compared. Frames, typography, and compositions also have specialized layouts. Text uses locally installed Georgia/Consolas/system fonts and can vary by system.

Animations use CSS. Offscreen previews pause. The initial state respects `prefers-reduced-motion`; explicitly pressing Play enables motion within the catalog without changing operating-system settings. Exported SVGs respect reduced motion unless their root is explicitly given `data-motion-override="true"` by the embedding application.

## Scope

These are **2D approximations**, not ray tracing, wave optics, fluid simulation, or genuine volumetric rendering. SVG filters use image buffers during rendering; the presence of SVG markup does not mean every effect is evaluated as paths. No external raster images are embedded.

The spectrum border is a procedural animation, not audio analysis. Transition overlays cover and uncover the frame; the editing application must switch the underlying shots at the covered point. Some static SVG renderers ignore CSS animation.

## Build

Requires Node.js, with no npm dependencies:

```sh
node src/build.mjs
```

Keep the committed `dist/assets/EX-gold.svg` and `portrait-before.svg`: these are the source portrait examples used by the build. The build generates individual SVGs, browser data, and `checks/manifest.json`. It does not require the original local production workspace.

- `src/materials.mjs`: catalog entries and descriptions.
- `src/svg-engine.mjs`: material and composition recipes.
- `src/cyber-frames.mjs`: cyber frames.
- `src/production-fx.mjs`: production overlays and transitions.
- `dist/`: self-contained browser distribution.

## Validation

Before publication, all 96 studies were CPU-rendered and 216 SVG files were checked for XML syntax, duplicate IDs, missing fragment references, and external raster dependencies. Chrome checks covered local-file browsing, categories, search, before/after, clipboard copy, download/source equality, 390px layout, and manual playback with reduced-motion enabled and disabled.

All 50 MOTION studies were captured at 0, 1.2, and 2.4 seconds and confirmed to produce visible pixel changes. The three transitions were checked at start/cover/end: fully transparent → fully opaque → fully transparent. These results describe the tested environment, not all browser/rendering combinations.

References: [W3C SVG 2](https://www.w3.org/TR/SVG2/), [W3C Filter Effects](https://www.w3.org/TR/filter-effects-1/).

This experiment does not add a new license grant. See the repository's licensing statement.
