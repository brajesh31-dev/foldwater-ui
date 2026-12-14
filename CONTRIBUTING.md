# Contributing to Foldwater

1. Start from the default branch and reproduce the change through the smallest [standalone demo](README.md#component-collection).
2. Keep each control independently installable. Do not add shared runtime requirements, assets from third parties, or a build dependency unless the tradeoff is documented and approved.
3. Preserve documented property names, bounds, event payloads, keyboard paths, focus cues and reduced-motion results. For a visual change describe the lead state, follow-through and settled state; include real screenshots or recordings when practical.
4. Commit **one file per commit**. Run the [verification sequence](docs/VERIFICATION.md), including offline package isolation and browser checks. Make sure your changed standalone module is tested in its intended route and that the umbrella still loads.
5. In the PR, explain the outcome, affected components, any compatibility risk, and check evidence. Prefer a verified equivalent fix to a blind dependency merge or a superficial close. Do not edit historical release tags or publish while checks are open.

Original artwork, code and written examples follow the repo's [MIT license](LICENSE). Keep notices intact. For issue and security routing see [support](SUPPORT.md) and [security](SECURITY.md).
