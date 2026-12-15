# neo-bpsys-website (React)

Official website of [neo-bpsys-wpf](https://github.com/PLFJY/neo-bpsys-wpf/), migrated to a React static page powered by Vite and `@fluentui/react-components`.

## Scripts

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
```

## Homepage feature showcase

The feature sections live in `src/components/FeatureShowcase.tsx`, with scoped styles and motion logic in `src/features/`. They are inserted after `DownloadCenter`; existing homepage sections and download logic are unchanged.

- Edit Chinese, English and Japanese copy in `src/features/copy.ts`. Set author names in `showcaseWorks` in the same file.
- Production screenshots are local WebP files in `public/assets/features/{zh,en,ja}`. Community designs are shared across languages. Editor screenshots use lossless compression; broadcast and community images use quality 92 without resizing.
- The broadcast-to-designer transition transforms one persistent preview layer. Its target rectangle is normalized from the 1680 × 1002 alignment image: `x=287`, `y=248`, `width=1006`, `height=566`. The alignment image is deliberately excluded from public assets.
- Native scroll position controls the scene through a passive listener and one animation frame per scroll update. Layout is measured on resize, not on each scroll. The same implementation runs in Chromium, Firefox and Safari/WebKit.
- The animation editor unfolds into view, community designs enter together as an aligned group, and workflow screenshots move into alignment beside their descriptions. These effects track native scroll in both directions. Desktop workflow headings and descriptions briefly stick in place; mobile uses smaller movements without extra scroll tracks. Reduced motion disables these effects.
- Reduced motion, short landscape windows and small phones with limited vertical space show the chapters in normal document flow. The selected preview remains shared between both chapters.

Feature wording was checked against the [guided workflow](https://docs.bpsys.plfjy.top/user-guide/game-info-and-guidance.html), [scoring](https://docs.bpsys.plfjy.top/user-guide/score-system.html), [SmartBP](https://docs.bpsys.plfjy.top/user-guide/smart-bp.html) and [designer](https://docs.bpsys.plfjy.top/user-guide/advanced/v3-designer.html) documentation, plus the software's [score view model](https://github.com/PLFJY/neo-bpsys-wpf/blob/main/neo-bpsys-wpf/ViewModels/Pages/ScorePageViewModel.cs) and [Web Renderer documentation](https://github.com/PLFJY/neo-bpsys-wpf/blob/main/Built-inPlugins/neo-bpsys-wpf.WebRenderer/README.md). Web rendering is presented as experimental; SmartBP does not imply automatic OBS scene switching.
