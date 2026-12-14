# Register Press

Move two ink plates along separate axes, then lock them into register.

```sh
npm install @brajesh31-dev/foldwater-ui-register-press
```

```js
import "@brajesh31-dev/foldwater-ui-register-press";
```

```html
<foldwater-register-press></foldwater-register-press>
```

Set the initial `x` and `y` attributes or the `value` property ({x, y}, −12 to +12 mm each). User changes emit `foldwater-input` with `detail.x` and `detail.y`. Events bubble through the shadow boundary. Programmatic setters are silent. See [accessibility](../ACCESSIBILITY.md).

**Press cycle:** Align both plates starts a 740 ms stroke. The lever leads, the plate closes after the shadow tightens, ink contacts the paper, and the ram briefly overshoots as it retracts. The registered impression remains until another adjustment. Values and events are synchronous; reduced motion skips directly to the impression.
