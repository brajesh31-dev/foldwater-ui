# Motion and material

[![Five-frame browser captures for the press and spindle](visuals/mechanical-study.png)](visuals/mechanical-study.png)

The first visible movement identifies the part carrying the user's input. The second movement shows what it changes. The end state should still read if the browser skips animation altogether.

| Control | Lead | Follow-through and resting state |
| --- | --- | --- |
| Crease Release | The hinge opens in a short eased rotation/deformation. | Separate facets catch light and the concentric reflection enlarges with staggered delays. |
| Ripple Trim | The native radio selects the target bank. | Water lines skew, the divider moves, then a pulse travels away from the new position. |
| Wick Gate | The flap moves first as the button changes its pressed state. | The wash climbs more slowly and fiber shading appears in staggered order. |
| Deckle Width | The jaw moves with the measured width. | Wet fibers draw out across the sawtooth edge; water tint follows. |
| Register Press | The handle compresses the spring before the carriage travels. | Ink plates align at contact, the shadow closes and a gold accent marks the instant. The carriage overtravels briefly on the return. The impression stays until a new adjustment. |
| Size Bath | A native select commits the concentration. | Wash height and specular sheen travel at different rates while pores appear more or less filled. |
| Ferrule Wind | The pawl frees the ratchet and thread flexes first. | The ratchet catches, the selected turn draws onto or off the shaft, and the guide rebounds. The winding and count settle to the same value. |
| Glaze Selector | The chosen finish becomes the active radio state. | Color transitions across the tile and a separate reflection travels with a different easing curve. |

The press study samples about 175 ms for lever lead, 454 ms at contact and 590 ms during recoil on a 740 ms stroke. The ferrule sequence lasts 670 ms, with ratchet engagement around 390 ms and guide recoil around 455 ms. These times are art direction, not an input latency promise.

Under reduced motion, transitions and keyframe sequences are disabled or bypassed. Values, counts and ink state still update; the motion curves do not delay data or accessibility output. See [verification](VERIFICATION.md) for how the stroke and winding phases are measured with real Chromium.
