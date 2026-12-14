# Ripple Trim

Shift flow between banks and watch its wake travel.

```sh
npm install @brajesh31-dev/foldwater-ui-ripple-trim
```

```js
import "@brajesh31-dev/foldwater-ui-ripple-trim";
```

```html
<foldwater-ripple-trim></foldwater-ripple-trim>
```

Numeric `value` property and initial attribute: −1 (left), 0 (still), or 1 (right). User selection dispatches `foldwater-change` with `detail.value`. Events bubble through the shadow boundary. Programmatic setters are silent. Read [accessibility](../ACCESSIBILITY.md) for native controls.
