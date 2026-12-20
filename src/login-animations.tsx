import React, { useId, useRef, useState } from "react";

/* Jazz UI Kit — Animated Login pack (original).
   Seven sign-in patterns where the animation carries meaning:
   fingerprint draws as the OTP fills, the button morphs through
   loading to success, a torch halo stays legible, a lamp cord flips
   the theme, glass layers parallax apart on success, labels wave up,
   and an electric border charges on focus. Every pattern keeps real
   labels, explained errors, 48px targets and a still
   prefers-reduced-motion state. Import login-animations.css last. */

export type LoginAnimState = "idle" | "busy" | "error" | "success";
export interface LoginAnimLabels {
  title?: string; email?: string; password?: string; signIn?: string;
  signingIn?: string; success?: string; error?: string; demoHint?: string;
  showPassword?: string; hidePassword?: string;
}
export interface AnimatedLoginProps {
  /** Real auth. Return true for success. Without it, demoPassword is used. */
  onAuthenticate?: (email: string, password: string) => boolean | Promise<boolean>;
  demoPassword?: string;
  labels?: LoginAnimLabels;
  className?: string;
}
const L = (labels?: LoginAnimLabels) => ({
  title: "Welcome back", email: "Email", password: "Password",
  signIn: "Sign in", signingIn: "Signing in…", success: "Signed in. Welcome!",
  error: "That password does not match. Check it and try again.",
  showPassword: "Show password", hidePassword: "Hide password", ...labels,
});
const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useAuth(props: AnimatedLoginProps, demoFallback: string) {
  const [state, setState] = useState<LoginAnimState>("idle");
  const submit = async (email: string, password: string) => {
    setState("busy");
    const wait = reduced() ? 0 : 650;
    const [ok] = await Promise.all([
      props.onAuthenticate
        ? Promise.resolve(props.onAuthenticate(email, password)).catch(() => false)
        : Promise.resolve(password === (props.demoPassword ?? demoFallback)),
      new Promise((r) => setTimeout(r, wait)),
    ]);
    setState(ok ? "success" : "error");
    return ok;
  };
  return { state, setState, submit };
}

function Fields({ id, text, state, show, setShow, onType }: {
  id: string; text: ReturnType<typeof L>; state: LoginAnimState;
  show: boolean; setShow: (v: boolean) => void; onType?: () => void;
}) {
  return (<>
    <div className="jk-field">
      <label htmlFor={`${id}-email`}>{text.email}</label>
      <input className="jk-input" id={`${id}-email`} name="email" type="email"
        autoComplete="username" required onChange={onType}
        aria-invalid={state === "error" || undefined}
        aria-describedby={state === "error" ? `${id}-error` : undefined} />
    </div>
    <div className="jk-field">
      <label htmlFor={`${id}-password`}>{text.password}</label>
      <span className="jk-la-password">
        <input className="jk-input" id={`${id}-password`} name="password"
          type={show ? "text" : "password"} autoComplete="current-password"
          required onChange={onType}
          aria-invalid={state === "error" || undefined}
          aria-describedby={state === "error" ? `${id}-error` : undefined} />
        <button type="button" className="jk-la-eye" aria-pressed={show}
          aria-label={show ? text.hidePassword : text.showPassword}
          onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
      </span>
    </div>
  </>);
}
function Status({ id, state, text }: { id: string; state: LoginAnimState; text: ReturnType<typeof L> }) {
  if (state === "error")
    return <p className="jk-error" id={`${id}-error`} role="alert">{text.error}</p>;
  if (state === "success")
    return <p className="jk-la-success" role="status">✓ {text.success}</p>;
  return null;
}
function Shell({ kind, state, className, children, label }: {
  kind: string; state: LoginAnimState; className?: string;
  children: React.ReactNode; label: string;
}) {
  return (
    <section aria-label={label}
      className={`jk-la jk-la--${kind} jk-la--${state}${className ? ` ${className}` : ""}`}>
      {children}
    </section>
  );
}
const formData = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const f = new FormData(e.currentTarget);
  return [String(f.get("email") ?? ""), String(f.get("password") ?? "")] as const;
};

/* 1 — OTP boxes fill a fingerprint, stroke by stroke. */
export interface OtpFingerprintLoginProps {
  onVerify?: (code: string) => boolean | Promise<boolean>;
  demoCode?: string; length?: number; labels?: LoginAnimLabels; className?: string;
}
export function OtpFingerprintLogin(props: OtpFingerprintLoginProps) {
  const text = L({ title: "Verify it's you", signIn: "Verify",
    error: "That code does not match. Enter the 6-digit code again.", ...props.labels });
  const length = props.length ?? 6;
  const [digits, setDigits] = useState<string[]>(Array(length).fill(""));
  const [state, setState] = useState<LoginAnimState>("idle");
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const filled = digits.filter(Boolean).length;
  const setDigit = (i: number, v: string) => {
    const clean = v.replace(/\D/g, "");
    setState("idle");
    if (clean.length > 1) { // paste
      const next = Array.from({ length }, (_, k) => clean[k] ?? "");
      setDigits(next); refs.current[Math.min(clean.length, length - 1)]?.focus(); return;
    }
    const next = [...digits]; next[i] = clean; setDigits(next);
    if (clean && i < length - 1) refs.current[i + 1]?.focus();
  };
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setState("busy");
    const code = digits.join("");
    const ok = props.onVerify
      ? await Promise.resolve(props.onVerify(code)).catch(() => false)
      : code === (props.demoCode ?? "123456");
    setState(ok ? "success" : "error");
  };
  return (
    <Shell kind="otp" state={state} className={props.className} label={text.title}>
      <svg className="jk-la-fingerprint" viewBox="0 0 100 100" aria-hidden="true"
        style={{ "--jk-la-draw": filled / length } as React.CSSProperties}>
        {/* Whorl fingerprint: offset core, ridge endings and gaps —
            not concentric arches. */}
        {[
          "M24 84 C17 66 19 42 31 28 C43 14 63 12 75 24",
          "M79 32 C85 48 84 67 76 82",
          "M30 89 C24 70 27 47 38 34 C49 22 66 22 75 34",
          "M78 46 C79 61 75 76 67 88",
          "M37 91 C32 74 35 53 45 42 C55 32 69 36 72 49",
          "M71 61 C69 73 63 84 56 91",
          "M44 89 C41 76 43 60 50 52 C57 45 66 50 65 60 C64 69 58 76 52 80",
          "M50 58 C54 55 59 59 58 65 C57 71 51 72 48 68",
          "M18 58 C18 68 20 77 24 85",
          "M83 55 C83 65 81 74 77 82",
          "M33 93 C38 90 44 90 48 93",
        ].map((d) => (
          <path key={d} d={d} fill="none" strokeWidth="3.4"
            strokeLinecap="round" pathLength={100} />
        ))}
      </svg>
      <h2>{text.title}</h2>
      <p className="jk-muted">Enter the {length}-digit code. The fingerprint draws as you type.</p>
      <form onSubmit={submit} noValidate>
        <div className="jk-la-otp" role="group" aria-label={`${length}-digit code`}>
          {digits.map((d, i) => (
            <input key={i} ref={(el) => { refs.current[i] = el; }} value={d}
              inputMode="numeric" autoComplete={i === 0 ? "one-time-code" : "off"}
              aria-label={`Digit ${i + 1} of ${length}`}
              aria-invalid={state === "error" || undefined}
              onChange={(e) => setDigit(i, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Backspace" && !digits[i] && i > 0) refs.current[i - 1]?.focus();
              }} />
          ))}
        </div>
        {!props.onVerify && <p className="jk-hint">{text.demoHint ?? "Demo only — code is “123456”."}</p>}
        <Status id="otp" state={state} text={text} />
        <button className="jk-button jk-button--primary jk-la-submit" type="submit"
          disabled={filled < length || state === "busy"}>
          {state === "busy" ? text.signingIn : state === "success" ? "✓ Verified" : text.signIn}
        </button>
      </form>
    </Shell>
  );
}

/* 2 — Password strength meter + button morphs to loader, then check. */
export function passwordStrength(pw: string): { score: 0 | 1 | 2 | 3 | 4; label: string } {
  let s = 0;
  if (pw.length >= 8) s++; if (pw.length >= 12) s++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) s++;
  const score = Math.min(4, s) as 0 | 1 | 2 | 3 | 4;
  const labels = ["Too weak", "Weak", "Okay", "Strong", "Excellent"];
  return { score, label: labels[score] ?? "Too weak" };
}
export function PasswordMorphLogin(props: AnimatedLoginProps) {
  const text = L(props.labels); const id = useId();
  const { state, setState, submit } = useAuth(props, "Jazz@2026");
  const [show, setShow] = useState(false); const [pw, setPw] = useState("");
  const strength = passwordStrength(pw);
  return (
    <Shell kind="morph" state={state} className={props.className} label={text.title}>
      <h2>{text.title}</h2>
      <form onSubmit={async (e) => { const [em, p] = formData(e); await submit(em, p); }} noValidate>
        <Fields id={id} text={text} state={state} show={show} setShow={setShow}
          onType={() => { if (state === "error") setState("idle"); }} />
        <div className="jk-la-strength" aria-live="polite">
          <span className="jk-la-strength__bars" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} data-on={strength.score > i || undefined} />))}
          </span>
          <span>{pw ? `Password strength: ${strength.label}` :
            "Use 12+ characters with upper, lower, number and symbol."}</span>
        </div>
        {!props.onAuthenticate && <p className="jk-hint">{text.demoHint ?? "Demo only — password is “Jazz@2026”."}</p>}
        <Status id={id} state={state} text={text} />
        <button type="submit" disabled={state === "busy" || state === "success"}
          className="jk-button jk-button--primary jk-la-morph-button"
          aria-label={state === "busy" ? text.signingIn : state === "success" ? text.success : text.signIn}>
          <span className="jk-la-morph-button__label">
            {state === "busy" ? "" : state === "success" ? "✓" : text.signIn}
          </span>
          {state === "busy" && <span className="jk-la-spinner" aria-hidden="true" />}
        </button>
      </form>
      {/* meter follows the real password field */}
      <MeterSync rootId={id} onPassword={setPw} />
    </Shell>
  );
}
function MeterSync({ rootId, onPassword }: { rootId: string; onPassword: (v: string) => void }) {
  React.useEffect(() => {
    const el = document.getElementById(`${rootId}-password`) as HTMLInputElement | null;
    if (!el) return;
    const fn = () => onPassword(el.value);
    el.addEventListener("input", fn); return () => el.removeEventListener("input", fn);
  }, [rootId, onPassword]);
  return null;
}

/* 3 — Torch halo follows the pointer; the card itself stays legible. */
export function TorchHaloLogin(props: AnimatedLoginProps) {
  const text = L(props.labels); const id = useId();
  const { state, setState, submit } = useAuth(props, "torch");
  const [show, setShow] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current; if (!el || reduced()) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--jk-la-x", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--jk-la-y", `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} onPointerMove={move}
      className="jk-la-torch-wrap">
      <Shell kind="torch" state={state} className={props.className} label={text.title}>
        <span className="jk-la-halo" aria-hidden="true" />
        <h2>{text.title}</h2>
        <p className="jk-muted">Move your pointer — the torch follows, the form stays readable.</p>
        <form onSubmit={async (e) => { const [em, p] = formData(e); await submit(em, p); }} noValidate>
          <Fields id={id} text={text} state={state} show={show} setShow={setShow}
            onType={() => { if (state === "error") setState("idle"); }} />
          {!props.onAuthenticate && <p className="jk-hint">{text.demoHint ?? "Demo only — password is “torch”."}</p>}
          <Status id={id} state={state} text={text} />
          <button className="jk-button jk-button--primary jk-la-submit" type="submit"
            disabled={state === "busy"}>{state === "busy" ? text.signingIn : text.signIn}</button>
        </form>
      </Shell>
    </div>
  );
}

/* 4 — Pull the lamp cord to flip light/dark inside the card. */
export function LampPullLogin(props: AnimatedLoginProps & { defaultLit?: boolean }) {
  const text = L(props.labels); const id = useId();
  const { state, setState, submit } = useAuth(props, "lamp");
  const [show, setShow] = useState(false);
  const [lit, setLit] = useState(props.defaultLit ?? true);
  return (
    <Shell kind="lamp" state={state} className={props.className} label={text.title}>
      <div className="jk-la-lamp" data-lit={lit || undefined}>
        <span className="jk-la-lamp__shade" aria-hidden="true" />
        <span className="jk-la-lamp__bulb" aria-hidden="true" />
        <button type="button" className="jk-la-lamp__cord" aria-pressed={lit}
          aria-label={lit ? "Pull cord to turn the lamp off" : "Pull cord to turn the lamp on"}
          onClick={() => setLit(!lit)}><span aria-hidden="true" /></button>
      </div>
      <h2>{text.title}</h2>
      <p className="jk-muted">{lit ? "Lamp on. Pull the cord for night mode." : "Lamp off. Pull the cord for light."}</p>
      <form onSubmit={async (e) => { const [em, p] = formData(e); await submit(em, p); }} noValidate>
        <Fields id={id} text={text} state={state} show={show} setShow={setShow}
          onType={() => { if (state === "error") setState("idle"); }} />
        {!props.onAuthenticate && <p className="jk-hint">{text.demoHint ?? "Demo only — password is “lamp”."}</p>}
        <Status id={id} state={state} text={text} />
        <button className="jk-button jk-button--primary jk-la-submit" type="submit"
          disabled={state === "busy"}>{state === "busy" ? text.signingIn : text.signIn}</button>
      </form>
    </Shell>
  );
}

/* 5 — Glass layers parallax with the pointer; success separates them. */
export function GlassParallaxLogin(props: AnimatedLoginProps) {
  const text = L(props.labels); const id = useId();
  const { state, setState, submit } = useAuth(props, "glass");
  const [show, setShow] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current; if (!el || reduced()) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--jk-la-px", String(((e.clientX - r.left) / r.width - 0.5) * 2));
    el.style.setProperty("--jk-la-py", String(((e.clientY - r.top) / r.height - 0.5) * 2));
  };
  return (
    <div ref={ref} onPointerMove={move} className="jk-la-parallax-wrap">
      <span className="jk-la-orb jk-la-orb--a" aria-hidden="true" />
      <span className="jk-la-orb jk-la-orb--b" aria-hidden="true" />
      <Shell kind="parallax" state={state} className={props.className} label={text.title}>
        <h2>{text.title}</h2>
        <p className="jk-muted">Glass layers drift with your pointer.</p>
        <form onSubmit={async (e) => { const [em, p] = formData(e); await submit(em, p); }} noValidate>
          <Fields id={id} text={text} state={state} show={show} setShow={setShow}
            onType={() => { if (state === "error") setState("idle"); }} />
          {!props.onAuthenticate && <p className="jk-hint">{text.demoHint ?? "Demo only — password is “glass”."}</p>}
          <Status id={id} state={state} text={text} />
          <button className="jk-button jk-button--primary jk-la-submit" type="submit"
            disabled={state === "busy"}>{state === "busy" ? text.signingIn : text.signIn}</button>
        </form>
      </Shell>
    </div>
  );
}

/* 6 — Floating labels wave up letter by letter. */
function WaveField({ id, label, type, autoComplete, invalid, describedBy }: {
  id: string; label: string; type: string; autoComplete: string;
  invalid?: boolean; describedBy?: string;
}) {
  const [active, setActive] = useState(false);
  return (
    <div className="jk-la-wave" data-active={active || undefined}>
      <input id={id} name={type === "email" ? "email" : "password"} type={type}
        autoComplete={autoComplete} required placeholder=" "
        aria-invalid={invalid || undefined} aria-describedby={describedBy}
        onFocus={() => setActive(true)}
        onBlur={(e) => setActive(e.target.value.length > 0)} />
      <label htmlFor={id} aria-label={label}>
        {[...label].map((ch, i) => (
          <span key={i} aria-hidden="true"
            style={{ transitionDelay: `${i * 30}ms` }}>{ch === " " ? "\u00A0" : ch}</span>
        ))}
      </label>
    </div>
  );
}
export function WaveLabelLogin(props: AnimatedLoginProps) {
  const text = L(props.labels); const id = useId();
  const { state, submit } = useAuth(props, "wave");
  return (
    <Shell kind="wave" state={state} className={props.className} label={text.title}>
      <h2>{text.title}</h2>
      <form onSubmit={async (e) => { const [em, p] = formData(e); await submit(em, p); }} noValidate>
        <WaveField id={`${id}-email`} label={text.email} type="email"
          autoComplete="username" invalid={state === "error"}
          describedBy={state === "error" ? `${id}-error` : undefined} />
        <WaveField id={`${id}-password`} label={text.password} type="password"
          autoComplete="current-password" invalid={state === "error"}
          describedBy={state === "error" ? `${id}-error` : undefined} />
        {!props.onAuthenticate && <p className="jk-hint">{text.demoHint ?? "Demo only — password is “wave”."}</p>}
        <Status id={id} state={state} text={text} />
        <button className="jk-button jk-button--primary jk-la-submit" type="submit"
          disabled={state === "busy"}>{state === "busy" ? text.signingIn : text.signIn}</button>
      </form>
    </Shell>
  );
}

/* 7 — Embossed card with a travelling electric border. */
export function ElectricBorderLogin(props: AnimatedLoginProps) {
  const text = L(props.labels); const id = useId();
  const { state, setState, submit } = useAuth(props, "electric");
  const [show, setShow] = useState(false);
  return (
    <Shell kind="electric" state={state} className={props.className} label={text.title}>
      <svg className="jk-la-electric-svg" aria-hidden="true" preserveAspectRatio="none">
        <rect x="2" y="2" rx="20"
          fill="none" pathLength={100} />
      </svg>
      <h2>{text.title}</h2>
      <p className="jk-muted">The border charges while you type.</p>
      <form onSubmit={async (e) => { const [em, p] = formData(e); await submit(em, p); }} noValidate>
        <Fields id={id} text={text} state={state} show={show} setShow={setShow}
          onType={() => { if (state === "error") setState("idle"); }} />
        {!props.onAuthenticate && <p className="jk-hint">{text.demoHint ?? "Demo only — password is “electric”."}</p>}
        <Status id={id} state={state} text={text} />
        <button className="jk-button jk-button--primary jk-la-submit" type="submit"
          disabled={state === "busy"}>{state === "busy" ? text.signingIn : text.signIn}</button>
      </form>
    </Shell>
  );
}

export const LOGIN_ANIMATION_NAMES = [
  "OtpFingerprintLogin", "PasswordMorphLogin", "TorchHaloLogin",
  "LampPullLogin", "GlassParallaxLogin", "WaveLabelLogin", "ElectricBorderLogin",
] as const;
