# Deep Sea

A standalone, dependency-free binary-ocean interaction: a corner current of three-bit groups, pressure/displacement of the actual surface, individual ballistic 0/1 droplets, and a tapered digital tentacle with paired copper suckers.

## Install

Copy `deep-sea.css` and `deep-sea.mjs` to the same asset directory. Load the stylesheet and an external module:

```html
<link rel="stylesheet" href="/assets/deep-sea/deep-sea.css">
<script type="module" src="/assets/deep-sea-init.mjs"></script>
```

`deep-sea-init.mjs`:

```js
import { mountDeepSea } from './deep-sea/deep-sea.mjs';

const deepSea = mountDeepSea({
  targetSelector: '[data-deep-sea-target]',
  every: 3,
  cooldownMs: 9500
});
```

Opt in individual elements with `data-deep-sea-target`; normal clicks continue without delay. The corner itself triggers the effect. Set `targetSelector: ''` for corner-only interaction. `deferSelector` is optional and should only be used for local buttons where a short delay is intentional (never external navigation or submitting a form).

- `deepSea.reach(clientX, clientY)`: animate toward viewport coordinates; returns whether an animation started.
- `deepSea.active`: whether the effect is active.
- `deepSea.destroy()`: stop animation, remove the nodes and listeners; safe to mount again.
- `ariaLabel`: customize the corner button's accessible label.
- `--deep-sea-z`: CSS variable for the corner layer; canvas uses one level below it.

No framework, image asset, network request or external library. CSS is external for strict CSP. The effect uses a single viewport canvas only when triggered; the idle surface uses CSS animation. Reduced-motion preference disables the effect. Mobile layout is included.

The module is intentionally not enabled on the live portfolio pages by this commit.
