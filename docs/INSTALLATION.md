# Install or preview

## Preview

[Pages gallery](https://brajesh31-dev.github.io/foldwater-ui/) follows the default branch; it is not an immutable package release. Add `<script type="module" src="https://brajesh31-dev.github.io/foldwater-ui/ripple-trim/ripple-trim.js"></script>` to evaluate Ripple Trim. For production, pick a reviewed commit or publish through a verified immutable release instead of silently tracking the development branch.

From a checkout: `python3 -m http.server 8000 --bind 127.0.0.1`. Open `http://127.0.0.1:8000/` or a component route such as `/register-press/`. These scripts register browser custom elements and cannot run during server rendering. Use [client integration](INTEGRATION.md).

## Use a local package

Pack from the project root. The command prints the tarball path. Install it in an existing browser application using an absolute or consumer-relative path.

~~~sh
npm pack ./register-press --ignore-scripts
# In the consumer folder, point to the tarball printed above:
npm install /absolute/path/brajesh31-dev-foldwater-ui-register-press-1.0.0.tgz
~~~

~~~js
import '@brajesh31-dev/foldwater-ui-register-press';
~~~

Pack `.` instead for the umbrella. Import `@brajesh31-dev/foldwater-ui` to register all eight, or `@brajesh31-dev/foldwater-ui/register-press` for just that element from the umbrella. An individual control's pack is dependency-free; it does not pull the umbrella or its siblings.

## Registry installs after publication

The components and umbrella use the `@brajesh31-dev` scope. The [root command table](../README.md#component-collection) lists every independent install. A successful pack, GitHub Release or Pages deploy alone never proves registry availability.

For GitHub Packages, point that scope at GitHub and configure an authorized local read credential. Do not save credentials in Git, logs, or committed npm config:

~~~ini
@brajesh31-dev:registry=https://npm.pkg.github.com/
~~~

Before installing, verify the exact name and version against that registry. In a shell with the appropriate GitHub-registry credentials:

~~~sh
npm view @brajesh31-dev/foldwater-ui-register-press@1.0.0 dist.integrity --registry=https://npm.pkg.github.com/
~~~

Public npm is separate. Use a consumer configuration that does not reroute the scope to GitHub when checking public npm. Confirm the package metadata from the intended registry before adding it to your lockfile.
