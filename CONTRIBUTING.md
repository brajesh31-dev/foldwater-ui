# Contributing to Foldwater UI

Start with [Architecture](docs/ARCHITECTURE.md), [Motion](docs/MOTION.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). Reproduce an issue in the original standalone route before making a change. Each leaf has a separate state model, illustrated part hierarchy and intentional native interaction. Avoid a shared runtime dependency just to imitate an effect in another component.

## Verify the right kind of change

| Area | What reviewers need |
| --- | --- |
| Mechanical response | Mid-stroke and end-state evidence, unchanged public values, and correct reduced-motion behavior |
| Native controls | Input keys, touch/pointer path, normalized value, and actual event |
| Host integration | Isolated registrations and silent setters, no false transaction acknowledgement |
| Art/docs | Authored or properly licensed source, valid relative links, staging checks |
| Packages/security | Exact browser and offline tests, unchanged previous release tag, no leaked credentials |

Use the [verification run](docs/VERIFICATION.md) on a clean checkout, then repeat relevant checks after changes. Press alignment and ferrule winding have distinct lead/contact/recoil phases; don't collapse them into simple fades. Use one file per meaningful commit but finish all documents and tests for a change. State untested paths explicitly.

For ordinary defects use [Support](SUPPORT.md). For vulnerabilities use [Security](SECURITY.md) privately. Keep attribution, package paths, and previously released versions intact. Local build success is not a license to publish; follow the [release gates](RELEASE.md).
