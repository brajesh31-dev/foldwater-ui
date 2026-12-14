# Accessibility

Native labeled ranges support arrow, Home and End keys. A native radio group supports arrow navigation. The sizing bath uses a native select; the ferrule uses two native buttons with an announced count. The wick gate uses a native toggle button with `aria-pressed`. The visuals are decorative and control values work independently of color. Reduced-motion bypasses transitions and uses a static ripple marker. Focus indicators remain visible on the frame. The tests cover keyboard interactions and a 390 px gallery; no screen-reader compatibility claim beyond these semantics.

## How to operate each control

| Control | Keyboard path / state |
| --- | --- |
| Crease Release and Deckle Width | Tab to native range; Arrow keys adjust; Home and End select bounds. The range exposes units. |
| Ripple Trim and Glaze Selector | Tab into the native radio group and use Arrow keys to change selection. Labels convey the bank or pigment name without relying on its color. |
| Wick Gate | Tab to the toggle; Space or Enter operates it. `aria-pressed` conveys the gate state. |
| Register Press | Both axes are labeled native range inputs. Tab to Align both plates; Space or Enter resets coordinates. The live status reports the completed print. |
| Size Bath | Tab to the native select, then use your browser's selection keys. The wash name is the selected option. |
| Ferrule Wind | Tab to either step button; use Space or Enter. The count is announced and controls mark the unavailable direction at an endpoint. |

The component art is decorative SVG. Visible moving effects supplement native focus and state rather than replacing them. This does not certify support for every screen reader or browser combination. Provide concrete environment details when reporting a problem through [support](SUPPORT.md).
