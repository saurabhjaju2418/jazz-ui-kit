# Aurora Login

Original animated login: a living aurora behind a liquid-glass card.
Typing pulses light through the ribbons, a wrong password turns them
into a red storm with a shake and an explained error, and a correct
password floods the scene with colour while the welcome word assembles
letter by letter.

## React

```tsx
import { AuroraLogin } from "jazz-ui-kit";
import "jazz-ui-kit/aurora.css"; // after variants.css

// Demo mode (no onAuthenticate): password "aurora", labelled on screen.
<AuroraLogin />

// Real auth:
<AuroraLogin
  onAuthenticate={async ({ email, password }) => checkOnServer(email, password)}
  onSuccess={({ email }) => navigate("/dashboard")}
  labels={{ title: "Welcome back", welcome: "Welcome" }} // i18n strings
/>
```

`AuroraBackground` is the standalone scene (`state`, `pulse` props) for
heroes and empty states. Colours read the theme tokens
(`--jk-info`, `--jk-accent`), so all 44 themes tint the idle/typing
ribbons; error and success keep their semantic colours.

## Vanilla

Markup with `data-jk-aurora`, `canvas.jk-aurora__canvas`,
`form[data-jk-aurora-form]`, `[data-jk-aurora-error]` and
`[data-jk-aurora-welcome]`, then load `src/aurora.vanilla.js`.
See `demo/index.html#aurora-login` and the Aurora option in
`templates/login.html`. Demo password via `data-demo-password`
(default `aurora`, always labelled in the markup — dummy data only).

## Performance & accessibility

- Canvas ribbons, DPR capped at 1.5, pauses when the tab is hidden.
- `prefers-reduced-motion`: still CSS-gradient scene, no shake,
  welcome text appears instantly. No canvas → same fallback.
- `prefers-reduced-transparency`: solid card, no backdrop blur.
- Error uses `role="alert"` + `aria-invalid`; welcome uses `role="status"`
  with the full word as its accessible name; 48px targets; labels above
  fields; show/hide password toggle with `aria-pressed`.
- Never ship the demo password check as real auth — wire
  `onAuthenticate` to your server.
