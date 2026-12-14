# Glaze Selector

Choose vermilion, copper, jade or ink; smooth pigment changes follow a traversing specular band.

```sh
npm install @brajesh31-dev/foldwater-ui-glaze-selector
```

```js
import "@brajesh31-dev/foldwater-ui-glaze-selector";
```

```html
<foldwater-glaze-selector></foldwater-glaze-selector>
```

String `value`: `vermilion`, `copper`, `jade` or `ink`. Supports an initial `value` attribute; user selection emits `foldwater-change` with `detail.value`. Events bubble through the shadow boundary. Programmatic setters are silent. See [accessibility](../ACCESSIBILITY.md).
