# Architecture

| Area | Responsibility |
| --- | --- |
| `<component>/<component>.js` | One custom element, its SVG and styles, native controls, property normalization and host events |
| `<component>/index.html` | Independent browser demo; registers only its own control |
| `<component>/package.json` and license | Standalone export and allowlisted runtime files; no required sibling package |
| `foldwater-ui.js` | Optional umbrella entry; re-exports all eight implementations |
| `index.html` and `gallery.css` | Install-free collection browser; not required by packages |
| `tools/build.mjs` | Generates `dist/` for Pages from an explicit file and route allowlist |
| `tests/` and `tools/*test*.mjs` | Source-shape contracts and browser/use-path checks |
| `.github/workflows/` | Default-branch verification, exact-build Pages deployment and separately gated GitHub Packages publication |

There is deliberately no top-level `src/` indirection. The files served by a component route are the same browser modules that its package exports. Each module defines a named custom element if that name is not already registered. All drawing and styling live in a Shadow DOM tree; internal path IDs and native controls are local to that instance. The gallery can render multiple elements without sharing app state. SVG definitions, CSS custom properties and shadow selectors are implementation details, not extension points. The host is a box you can position and size with your layout; the library does not promise a theming token contract.

Within one control, native input is translated to public JavaScript state first. CSS/SVG consume the state to animate positions, occlusion and material effects independently; native focus and accessibility labels remain available. Register Press and Ferrule Wind stage mechanical sequences and clear their pending callbacks when disconnected. For a repeated action, the latest state wins; semantics do not depend on which visual frames were displayed.

Build output contains gallery and standalone demo pages plus `version.json` with package version and, when provided, a verified-format commit SHA. It does not include the full Markdown docs or QA artwork. Packages contain only selected licensed runtime bytes and README, leaving demos, tests, tools and dev dependencies behind. GitHub Pages, a local tarball, GitHub Packages and npm have independent verification boundaries.


## Follow state to its end pose and host result

```mermaid
flowchart LR
  N[Native input] --> S[Normalized local value]
  S --> O[Semantic output]
  S --> M[Original layers stage and settle]
  N --> E[Effective user event]
  E --> H[Embedding host]
  H -->|silent hydration| S
```

A native press result and animation are independent; the host receives the same value in normal or reduced motion. The [registration tray](../examples/registration-tray/index.html) uses two isolated modules, reads accepted state and applies a silent reset. The source build stages docs and examples alongside live routes, while runtime packs remain small and independently registered. Versioned browser archives and GitHub Packages are separate from that Pages build.
