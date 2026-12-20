# Animated Login pack

Seven original sign-in patterns where the animation carries meaning.
Import after `aurora.css`:

```css
@import "jazz-ui-kit/login-animations.css";
```

```tsx
import { TorchHaloLogin } from "jazz-ui-kit";

<TorchHaloLogin onAuthenticate={async (email, password) => {
  const res = await fetch("/api/login", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return res.ok;
}} />
```

Without `onAuthenticate`, each component accepts its labelled dummy
demo password (below) so demos work with no backend. **Demo passwords
are dummy data — real apps must authenticate server-side and never
ship a client-side password check.**

| Component | Animation | Demo password |
|---|---|---|
| `OtpFingerprintLogin` | Fingerprint strokes draw as the 6-digit code fills; paste + auto-advance | code `123456` |
| `PasswordMorphLogin` | Live strength meter; button morphs to loader, then success check | `Jazz@2026` |
| `TorchHaloLogin` | Pointer torch halo; card surface stays legible | `torch` |
| `LampPullLogin` | Pull the cord to flip lamp light/dark in the card | `lamp` |
| `GlassParallaxLogin` | Glass orbs + card parallax; success separates layers | `glass` |
| `WaveLabelLogin` | Floating labels wave up letter by letter | `wave` |
| `ElectricBorderLogin` | Embossed card, travelling electric border, faster on focus | `electric` |

Props: `onAuthenticate(email, password)`, `demoPassword`, `labels`
(title/email/password/signIn/error/success/demoHint…), `className`.
OTP uses `onVerify(code)`, `demoCode`, `length`.
`passwordStrength(password)` is exported for reuse.

## Accessibility & motion

- Real `<label>`s (wave labels keep an accessible name), show/hide
  password buttons, `aria-invalid`, explained `role="alert"` errors,
  `role="status"` success, 48px targets, visible focus.
- Lamp cord is a real button with `aria-pressed`; OTP digits are
  labelled inputs with paste and backspace navigation.
- `prefers-reduced-motion`: no shake, spin, parallax, halo tracking or
  travelling border; state changes are instant and still announced.
- `prefers-reduced-transparency`: solid card surfaces.
- Torch/parallax are decorative only — text never sits on the effect.

## Vanilla

`src/login-animations.vanilla.js` drives the same markup with
`data-jk-la` + `data-demo-password` attributes (see the demo section
`demo/index.html#login-animations`). No dependencies, no CDN.
