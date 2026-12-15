# App integration

## Vanilla and Vite

In a browser-only entry point, import one standalone component or one umbrella subpath. When using the local source checkout (see [installation](INSTALLATION.md)), use the corresponding relative URL. Consumer npm imports require a local pack or registry publication.

~~~js
import './ripple-trim/ripple-trim.js';

const trim = document.querySelector('foldwater-ripple-trim');
const model = { bank: trim.value };
trim.addEventListener('foldwater-change', ({ detail }) => { model.bank = detail.value; });
~~~

## SSR, React, Vue, and other frameworks

Render custom tag markup as a placeholder if you need SSR. Defer the JavaScript import to the client; these modules reference browser globals. Wait for `customElements.whenDefined('foldwater-register-press')` before assigning object properties or reading state. Add a custom-event listener on the DOM element so its wiring does not depend on a framework version's JSX/event conventions. In Vue, configure your build's custom-element recognition when needed. Remove listeners when a consumer framework unmounts the view. Browser fixture coverage is for plain DOM integration; the framework approach is guidance, not a cross-framework certification.

~~~js
await import('@brajesh31-dev/foldwater-ui-register-press');
await customElements.whenDefined('foldwater-register-press');
const press = document.querySelector('foldwater-register-press');
press.value = { x: 2, y: -4 };

const lifecycle = new AbortController();
press.addEventListener('foldwater-input', ({ detail }) => {
  updatePosition(detail.x, detail.y);
}, { signal: lifecycle.signal });
// At unmount: lifecycle.abort();
~~~

## Forms and state

Foldwater is not a form-associated custom-element library. Shadow controls do not automatically contribute values to an enclosing form's `FormData`, nor do they automatically inherit a form reset from the host. If you need form serialization, mirror the documented state into a named hidden input, sync it once after upgrade and again on each user event, and model resets explicitly. Validate the resulting data on the server when appropriate. Using a real <code>&lt;label&gt;</code> for your own form fields remains your responsibility.

Do not rely on color to communicate completion or block app logic until a decorative sequence ends. The component updates its public properties first; a reduced-motion user sees the same outcome without the waiting period.


## Host fixture and silent restoration

The [registration tray](../examples/registration-tray/index.html) imports only Register Press and Glaze Selector, reads their settled values, and updates a local readout on the documented events. It restores the starting press and glaze values by assignment, not by pretending to press a button. If you plan to submit values, mirror validated settings into named fields, ensure an accessible update, and handle the host form's reset. The components are not form-associated and their local event does not imply a backend transaction. See [Privacy](../PRIVACY.md).
