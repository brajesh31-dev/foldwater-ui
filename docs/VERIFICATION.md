# Verification

Run the checks from the repository root with Node supporting the `engines` contract in the root manifest (CI pins an exact version), npm and an installed Chromium or Chrome.

~~~sh
npm ci --ignore-scripts
npm test
npm run test:packages
npm run build
npm run test:browser
npm audit
~~~

Set `CHROME_PATH` to a known working executable when necessary. A bare Chromium system wrapper does not guarantee its binary is installed.

| Check | What a pass establishes |
| --- | --- |
| `npm test` | The top-level layout, standalone package manifests and exports, demo routes, mirrored LLM context, license files and umbrella entries satisfy the repo contract. |
| `npm run test:packages` | The umbrella and eight standalone packs have SHA-512 integrity metadata, install offline, include an MIT license, and register only their intended custom elements. It does not query any remote registry. |
| `npm run build` | The static allowlist can be copied to `dist/`. When `GITHUB_SHA` is provided, the build writes that exact commit into `dist/version.json`. |
| `npm run test:browser` | The built gallery and eight independent routes open under Chromium at desktop and 390 px reduced-motion settings. Tests exercise keyboard, pointer or touch, isolated element registration, event payloads, viewport fit and press/spindle staging. |
| Pages workflow | When successful, the deployed gallery, component routes, and public `version.json` were verified against that same build commit. |
| Packages workflow | When successful, the workflow retrieved integrity for each scoped version from the GitHub registry and matched the release tarball. This says nothing about public npm. |

A repository open issue/PR and dependency/security review is a separate release step. Audit counts change with dependency and advisory state. Do not assume a blank release page, local clean dependency report or closed PR proves the work is done.

Chromium automation is not exhaustive coverage for Safari, Firefox, assistive technologies, every input method, high zoom or all combinations of preferences. Provide a reproduction through an isolated control when reporting a gap.


## Additional maintenance evidence

CI verifies the built gallery plus standalone demos and real registration tray. The fixture checks native adjustment and true radio change, then a silent restore at desktop and reduced-motion mobile width. Pages validation compares source marker and representative visual, guide, module and demo bytes. CodeQL, redacted history scan and tracked-file malware checks supplement native GitHub alerts. Stable release evidence is the original v1.0.0 tag, digest-matched assets and authenticated scoped installs from the tagged workflow, not a new publish.
