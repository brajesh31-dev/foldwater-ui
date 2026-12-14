# Security

Use GitHub private vulnerability reporting when enabled in the [Security tab](https://github.com/brajesh31-dev/foldwater-ui/security). If private reporting is unavailable, ask the maintainer for a disclosure channel without publishing sensitive technical details. Do not include secrets, credentials, private package authorization, personal data, or exploit material in a public issue. As much as safely possible, include the affected release or SHA, the component and environment, observable impact and a defensive reproduction summary.

Published components run client-side and request no permissions, credentials, application networking, or external visual assets. Their labels and motion model local UI state only. The individual package manifests declare no production dependencies. Test/build plumbing is verified separately and covered by dependency maintenance.

Before release, check Dependabot, open PRs, registry integrity and the exact deployment commit as described in [the release checklist](RELEASE.md). Never rotate published bytes by changing an existing tag.
