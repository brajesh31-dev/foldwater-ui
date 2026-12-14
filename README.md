# Foldwater UI

Eight browser-native controls combine folded lacquer, diverted water and rising color. The layered SVG artwork is original and generated locally without fonts, images, audio, runtime dependencies or third-party scripts.

[Gallery](https://brajesh31-dev.github.io/foldwater-ui/) · [Accessibility](ACCESSIBILITY.md) · [Release checklist](RELEASE.md)

| Component | Element | Individual package |
| --- | --- | --- |
| [Crease Release](crease-release/README.md) | `<foldwater-crease-release>` | `npm install @brajesh31-dev/foldwater-ui-crease-release` |
| [Ripple Trim](ripple-trim/README.md) | `<foldwater-ripple-trim>` | `npm install @brajesh31-dev/foldwater-ui-ripple-trim` |
| [Wick Gate](wick-gate/README.md) | `<foldwater-wick-gate>` | `npm install @brajesh31-dev/foldwater-ui-wick-gate` |

| [Deckle Width](deckle-width/README.md) | `<foldwater-deckle-width>` | `npm install @brajesh31-dev/foldwater-ui-deckle-width` |
| [Register Press](register-press/README.md) | `<foldwater-register-press>` | `npm install @brajesh31-dev/foldwater-ui-register-press` |
| [Size Bath](size-bath/README.md) | `<foldwater-size-bath>` | `npm install @brajesh31-dev/foldwater-ui-size-bath` |
| [Ferrule Wind](ferrule-wind/README.md) | `<foldwater-ferrule-wind>` | `npm install @brajesh31-dev/foldwater-ui-ferrule-wind` |
| [Glaze Selector](glaze-selector/README.md) | `<foldwater-glaze-selector>` | `npm install @brajesh31-dev/foldwater-ui-glaze-selector` |

The commands describe package names and resolve only after that registry publishes the version. GitHub Packages uses separate authentication and registry configuration. The optional umbrella package `@brajesh31-dev/foldwater-ui` registers all eight.

Serve the source over HTTP, for example `python3 -m http.server 8000`. Then open the gallery or any component folder. Browser imports require a browser (delay until hydration when using SSR). Run `npm ci --ignore-scripts` to install Playwright for browser checks, then `npm test`, `npm run build`, `npm run test:packages` and `npm run test:browser`. The browser check needs Chromium, supplied via `CHROME_PATH` if not discoverable. Playwright is a test-only dependency.

Original code and procedural artwork © 2026 Brajesh Kumar, MIT.
