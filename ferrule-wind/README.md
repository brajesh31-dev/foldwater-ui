# Ferrule Wind

Wind or unwind the spindle one turn at a time and see new thread wrap and travel along it.

```sh
npm install @brajesh31-dev/foldwater-ui-ferrule-wind
```

```js
import "@brajesh31-dev/foldwater-ui-ferrule-wind";
```

```html
<foldwater-ferrule-wind></foldwater-ferrule-wind>
```

Numeric `value`: 0–12 turns; accepts an initial `value` attribute. Wind and Unwind emit `foldwater-change` with `detail.value` when the count changes. Events bubble through the shadow boundary. Programmatic setters are silent. See [accessibility](../ACCESSIBILITY.md).

**Winding cycle:** A turn moves the pawl first, tensions the thread, then advances the ratchet and wraps or unwraps the selected turn before the guide settles. Another click restarts the cycle toward that new count without dropping events. Reduced motion shows the final winding immediately.
