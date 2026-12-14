# Component API

These are native custom elements. Import the chosen module on the client, or import the umbrella once. After definition, read or write the public property. Initial attributes are read at connection; they are not reactive bindings or reflected state. For updates after mount, set the property.

| Element | Initial attributes | Public state and default | User event |
| --- | --- | --- | --- |
| `foldwater-crease-release` | `value` | integer `value`, 0–100 percent; **32** | `foldwater-input`, `{ value }` |
| `foldwater-ripple-trim` | `value` | number `value`, `-1` left, `0` still, `1` right; **0** | `foldwater-change`, `{ value }` |
| `foldwater-wick-gate` | presence of `open` | boolean `open`; **false** | `foldwater-change`, `{ open }` |
| `foldwater-deckle-width` | `value` | integer `value`, 12–90 mm; **56** | `foldwater-input`, `{ value }` |
| `foldwater-register-press` | `x`, `y` | object `value`, each axis integer −12–12 mm; **{ x: −3, y: 4 }** | `foldwater-input`, `{ x, y }` |
| `foldwater-size-bath` | `value` | string `value`, `thin`, `medium` or `rich`; **medium** | `foldwater-change`, `{ value }` |
| `foldwater-ferrule-wind` | `value` | integer `value`, 0–12 turns; **0** | `foldwater-change`, `{ value }` |
| `foldwater-glaze-selector` | `value` | string `value`, `vermilion`, `copper`, `jade` or `ink`; **jade** | `foldwater-change`, `{ value }` |

Numeric range setters clamp and round finite inputs. Register Press also accepts a partial object and retains the other axis. Mutating the object returned by the getter does not update the component; assign a new object. Radio/select setters ignore unsupported choices. For Wick Gate, set the boolean property explicitly; `open="false"` in HTML still means the boolean attribute is present.

Every documented event bubbles across the host's shadow boundary (`composed: true`). Listen on each component or delegate on an ancestor and discriminate with `event.target`. Initial values and programmatic setters are silent. The Wind and Unwind buttons do not emit when the value is already at the corresponding endpoint. Register Press emits on alignment before the visual cycle settles; no animation is needed to read the result. These events are local UI state, not backend acknowledgments.

For DOM installation and a form example see [integration](INTEGRATION.md). The stable package entry is the public API; shadow selectors, animation names and CSS variables are internal.
