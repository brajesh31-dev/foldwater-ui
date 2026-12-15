# Foldwater UI

![Foldwater UI: an open vermilion lacquer fold, engraved water rings, and a two-ink print study](docs/visuals/hero.svg)

**Eight working controls from an imaginary paper workshop.**

A lacquer hinge opens before its reflection follows. An ink press gives at contact, leaves a print, then lifts. A binding spindle advances one turn after its pawl catches. These are operable Web Components, not animation-only specimens. The SVG artwork is original, the controls are browser-native, and none require a runtime dependency.

[**Open the live gallery**](https://brajesh31-dev.github.io/foldwater-ui/) · [Component collection](#component-collection) · [Quick start](#quick-start) · [Technical docs](docs/README.md) · [Distribution](#distribution)

[![Foldwater browser and package verification](https://github.com/brajesh31-dev/foldwater-ui/actions/workflows/verify.yml/badge.svg?branch=main)](https://github.com/brajesh31-dev/foldwater-ui/actions/workflows/verify.yml)

| Collection | Install targets | Interaction | Artwork |
| :---: | :---: | :---: | :---: |
| **8 live control demos** | **8 individual + 1 umbrella** | **Keyboard, pointer and touch** | **Original inline SVG** |

**Release status:** The current Pages gallery is a live preview. The original [v1.0.0 GitHub Release](https://github.com/brajesh31-dev/foldwater-ui/releases/tag/v1.0.0) carries nine tarballs, one browser ZIP, and checksums. GitHub Packages was verified with authenticated installs by the original release workflow; public npm is separate.

## Contents

- [🎛️ Component collection](#component-collection)
- [🎞️ The choreography](#the-choreography)
- [⚡ Quick start](#quick-start)
- [📦 Distribution](#distribution)
- [📚 Technical docs](#technical-docs)

## Component collection

| Component | Native element | What to try | Independent GitHub Package command |
| --- | --- | --- | --- |
| [Crease Release](https://brajesh31-dev.github.io/foldwater-ui/crease-release/) · [API](crease-release/README.md) | `<foldwater-crease-release>` | Slide from 0 to 100. The lacquer hinge opens first; ten reflected rings follow at staggered intervals. | `npm install @brajesh31-dev/foldwater-ui-crease-release` |
| [Ripple Trim](https://brajesh31-dev.github.io/foldwater-ui/ripple-trim/) · [API](ripple-trim/README.md) | `<foldwater-ripple-trim>` | Pick a bank. The flow skews, the guide slides, and a wake propagates from the new position. | `npm install @brajesh31-dev/foldwater-ui-ripple-trim` |
| [Wick Gate](https://brajesh31-dev.github.io/foldwater-ui/wick-gate/) · [API](wick-gate/README.md) | `<foldwater-wick-gate>` | Open the gate to see color climb after the flap lifts. Close it to reset the wash. | `npm install @brajesh31-dev/foldwater-ui-wick-gate` |
| [Deckle Width](https://brajesh31-dev.github.io/foldwater-ui/deckle-width/) · [API](deckle-width/README.md) | `<foldwater-deckle-width>` | Move the screen jaw; the exposed torn edge and wet fibers follow. | `npm install @brajesh31-dev/foldwater-ui-deckle-width` |
| [Register Press](https://brajesh31-dev.github.io/foldwater-ui/register-press/) · [API](register-press/README.md) | `<foldwater-register-press>` | Offset both ink plates, then press Align. Watch handle, ram, contact flash, recoil, and final print. | `npm install @brajesh31-dev/foldwater-ui-register-press` |
| [Size Bath](https://brajesh31-dev.github.io/foldwater-ui/size-bath/) · [API](size-bath/README.md) | `<foldwater-size-bath>` | Switch wash concentration and compare the reservoir height, sheen, and pore coverage. | `npm install @brajesh31-dev/foldwater-ui-size-bath` |
| [Ferrule Wind](https://brajesh31-dev.github.io/foldwater-ui/ferrule-wind/) · [API](ferrule-wind/README.md) | `<foldwater-ferrule-wind>` | Wind and unwind. The pawl moves before the ratchet; thread follows and the guide rebounds. | `npm install @brajesh31-dev/foldwater-ui-ferrule-wind` |
| [Glaze Selector](https://brajesh31-dev.github.io/foldwater-ui/glaze-selector/) · [API](glaze-selector/README.md) | `<foldwater-glaze-selector>` | Compare vermilion, copper, jade, and ink as the highlight moves across the freshly glazed tile. | `npm install @brajesh31-dev/foldwater-ui-glaze-selector` |

## The choreography

![Actual Chromium frames of Register Press and Ferrule Wind, from separated components through contact and recoil to final states](docs/visuals/mechanical-study.png)

*Trace of real browser-rendered frames from the standalone controls. Artwork above is an illustration; this study is a captured interaction sequence.*

[Try Register Press](https://brajesh31-dev.github.io/foldwater-ui/register-press/) for a clear lead/contact/rebound sequence. [Try Ferrule Wind](https://brajesh31-dev.github.io/foldwater-ui/ferrule-wind/) for a coupled reaction: each successful turn updates the thread count, winding lines, guide and ratchet. Reduced motion presents the same usable end states without animation. The [motion guide](docs/MOTION.md) explains what leads and what follows in all eight pieces.

## Quick start

Use the [workshop walkthrough](QUICKSTART.md) for a native-input tour of the eight original controls.

### Try one from Pages

This browser-only URL follows the live development site, so use it to evaluate the control, not as an immutable production dependency.

~~~html
<script type="module" src="https://brajesh31-dev.github.io/foldwater-ui/crease-release/crease-release.js"></script>
<foldwater-crease-release value="60"></foldwater-crease-release>
~~~

### Work from source

~~~sh
git clone https://github.com/brajesh31-dev/foldwater-ui.git
cd foldwater-ui
python3 -m http.server 8000 --bind 127.0.0.1
~~~

Open [the gallery](http://127.0.0.1:8000/) or an isolated component folder. Do not open these ESM demos over `file://`. To install from a checked-out source tree today, [pack a local tarball](docs/INSTALLATION.md#use-a-local-package).

### Connect a control to your app

~~~html
<script type="module">
  import './register-press/register-press.js';

  const control = document.querySelector('foldwater-register-press');
  const output = document.querySelector('#position');
  const render = ({ x, y }) => { output.value = x + ', ' + y + ' mm'; };

  render(control.value);
  control.addEventListener('foldwater-input', ({ detail }) => render(detail));
</script>

<foldwater-register-press x="-3" y="4"></foldwater-register-press>
<output id="position"></output>
~~~

Try the [interactive registration tray](examples/registration-tray/index.html) to see the two local values and a silent restore. Read [API and event details](docs/COMPONENT-API.md) and [framework/SSR integration](docs/INTEGRATION.md) before embedding. Foldwater effects visualize local component state; an ink flash or winding counter does not verify the outcome of a real transaction.

## Distribution

| Path | Status |
| --- | --- |
| [GitHub Pages](https://brajesh31-dev.github.io/foldwater-ui/) | Live gallery and standalone demos, not a pinned release |
| Reviewed source / local tarball | Supported today with `npm pack` and an offline local install |
| [GitHub Releases](https://github.com/brajesh31-dev/foldwater-ui/releases) | v1.0.0: nine library tarballs, browser ZIP and SHA-256 manifest |
| GitHub Packages | v1.0.0 authenticated installs verified in the tagged release workflow |
| Public npm registry | Not published; independent from GitHub Packages |

Each package has one entry point and one control. The optional umbrella `@brajesh31-dev/foldwater-ui` registers all eight, and it also exposes scoped subpaths when you already depend on it. See [installation](docs/INSTALLATION.md) for local packs, scope configuration, and how to check a registry separately.

## Technical docs

[Start here](docs/README.md) · [Component API](docs/COMPONENT-API.md) · [Integration](docs/INTEGRATION.md) · [Architecture](docs/ARCHITECTURE.md) · [Motion](docs/MOTION.md) · [Accessibility](ACCESSIBILITY.md) · [Contributing](CONTRIBUTING.md) · [Verification and release](RELEASE.md) · [Support](SUPPORT.md) · [Security](SECURITY.md) · [LLM context](llms.txt)

~~~sh
npm ci --ignore-scripts
npm test
npm run test:packages
npm run build
npm run test:browser
~~~

The browser check needs Chromium or Chrome. Set `CHROME_PATH` if the executable is not discoverable. Playwright is a test-only dependency. The [verification guide](docs/VERIFICATION.md) lists what each check actually proves.

Original code and procedural artwork © 2026 [Brajesh Kumar](https://github.com/brajesh31-dev), [MIT](LICENSE).


For reuse, see [Authors](AUTHORS.md), [Notice](NOTICE.md), [License](LICENSE), [Privacy](PRIVACY.md), [Compatibility](COMPATIBILITY.md), [Code of Conduct](CODE_OF_CONDUCT.md), and [Limitations](DISCLAIMER.md).
