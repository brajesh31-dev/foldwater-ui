# Dependency and workflow policy

Foldwater modules have no production npm dependencies. Playwright is test-only and tracked through the lockfile. Prefer native platform controls to a new shared runtime when each leaf can stand alone. Review changes to CI pins, repository permissions and package manifests before accepting dependency updates.

Do not publish to verify an existing build. Run exact candidate CI, Pages, CodeQL, redacted history scan and official-signature malware scan separately. Review native Dependabot, CodeQL, Secret Scanning and Malware panels even after Actions passes. Preserve genuine required licenses and published archive integrity. See [Security](../SECURITY.md) and [Release](../RELEASE.md).
