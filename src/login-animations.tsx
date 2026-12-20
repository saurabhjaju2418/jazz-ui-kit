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
      <svg className="jk-la-fingerprint" viewBox="0 0 100 120" aria-hidden="true">
        {/* Original whorl fingerprint: vertical oval, concentric ridges
            around a core loop, ridge endings staggered at the base.
            Ridges draw segment by segment as digits are entered. */}
        {[
          "M53 63 C48 64 44 60 45 54 C46 48 52 45 56 49 C59 52 58 58 54 60",
          "M44.2 67.8 C43.9 67.3 42.7 66.0 42.1 64.9 C41.5 63.9 41.0 62.7 40.6 61.5 C40.3 60.3 40.0 59.0 40.0 57.8 C40.0 56.5 40.2 55.2 40.5 54.0 C40.8 52.8 41.2 51.7 41.8 50.6 C42.3 49.6 43.0 48.6 43.7 47.9 C44.5 47.1 45.4 46.4 46.2 46.0 C47.1 45.5 48.1 45.2 49.1 45.1 C50.0 44.9 51.0 45.0 52.0 45.3 C52.9 45.5 53.8 45.9 54.7 46.5 C55.5 47.1 56.4 47.9 57.0 48.8 C57.7 49.6 58.3 50.7 58.8 51.8 C59.2 52.9 59.6 54.1 59.8 55.3 C60.0 56.5 60.1 57.8 59.9 59.1 C59.8 60.3 59.4 61.6 58.9 62.8 C58.5 63.9 57.8 65.1 57.2 66.0 C56.5 67.0 55.7 67.9 55.0 68.6 C54.2 69.4 53.4 69.9 52.6 70.3 C51.8 70.7 51.0 71.0 50.2 71.0 C49.4 71.0 48.3 70.6 47.9 70.6",
          "M50.2 76.7 C49.7 76.6 48.0 76.5 46.9 76.0 C45.9 75.6 44.7 74.9 43.7 74.0 C42.6 73.1 41.6 71.9 40.6 70.6 C39.6 69.4 38.7 67.9 38.0 66.3 C37.3 64.8 36.6 63.0 36.3 61.4 C36.0 59.7 36.0 57.9 36.1 56.2 C36.3 54.5 36.7 52.8 37.3 51.2 C37.8 49.7 38.6 48.2 39.4 46.9 C40.3 45.6 41.4 44.4 42.5 43.5 C43.6 42.6 44.9 41.9 46.1 41.4 C47.4 40.9 48.8 40.7 50.1 40.7 C51.4 40.7 52.8 41.0 54.1 41.5 C55.4 42.0 56.6 42.7 57.7 43.7 C58.8 44.6 59.9 45.8 60.7 47.1 C61.6 48.4 62.3 50.0 62.8 51.5 C63.4 53.1 63.8 54.8 63.9 56.5 C64.0 58.2 64.0 60.0 63.6 61.7 C63.3 63.4 62.6 65.1 61.9 66.6 C61.1 68.1 60.2 69.6 59.2 70.9 C58.3 72.1 56.6 73.6 56.1 74.1",
          "M37.4 73.9 C36.9 72.9 35.1 70.3 34.2 68.3 C33.3 66.3 32.6 64.1 32.2 62.0 C31.9 59.8 32.0 57.6 32.3 55.4 C32.5 53.3 33.1 51.2 33.8 49.2 C34.6 47.3 35.6 45.4 36.7 43.9 C37.9 42.3 39.2 40.8 40.7 39.7 C42.1 38.6 43.7 37.7 45.4 37.2 C47.0 36.6 48.8 36.4 50.4 36.4 C52.1 36.5 53.9 36.8 55.5 37.5 C57.1 38.1 58.7 39.1 60.1 40.3 C61.5 41.5 62.8 43.1 63.8 44.7 C64.9 46.4 65.9 48.3 66.5 50.3 C67.2 52.2 67.7 54.4 67.9 56.6 C68.0 58.7 68.0 61.0 67.5 63.1 C67.1 65.2 66.2 67.4 65.3 69.3 C64.4 71.2 63.1 73.1 61.9 74.7 C60.7 76.3 59.3 77.8 58.0 78.9 C56.7 80.1 55.3 81.0 53.9 81.6 C52.5 82.1 51.2 82.4 49.8 82.4 C48.5 82.4 46.4 81.6 45.7 81.4",
          "M45.5 87.1 C44.7 86.6 42.2 85.4 40.6 84.1 C39.0 82.7 37.3 81.0 35.8 79.1 C34.3 77.2 32.8 75.0 31.6 72.7 C30.4 70.4 29.3 67.8 28.7 65.3 C28.2 62.7 28.0 60.0 28.1 57.4 C28.2 54.8 28.8 52.2 29.5 49.8 C30.3 47.4 31.3 45.0 32.6 43.0 C33.8 40.9 35.4 39.0 37.0 37.5 C38.6 36.0 40.5 34.7 42.4 33.8 C44.3 32.9 46.4 32.3 48.5 32.2 C50.5 32.0 52.6 32.2 54.6 32.7 C56.6 33.3 58.6 34.2 60.4 35.4 C62.2 36.6 63.9 38.3 65.4 40.1 C66.8 41.9 68.1 44.0 69.1 46.3 C70.1 48.5 70.9 51.0 71.4 53.6 C71.9 56.1 72.2 58.8 71.9 61.4 C71.7 64.0 70.9 66.6 70.0 69.1 C69.1 71.5 67.7 74.0 66.4 76.1 C65.0 78.2 63.4 80.2 61.8 81.8 C60.3 83.5 57.8 85.2 57.0 85.9",
          "M29.0 76.8 C28.4 75.4 26.1 71.2 25.3 68.3 C24.5 65.3 24.0 62.2 24.0 59.2 C24.0 56.2 24.6 53.1 25.4 50.2 C26.1 47.4 27.3 44.5 28.6 42.1 C29.9 39.6 31.6 37.3 33.5 35.3 C35.3 33.4 37.4 31.8 39.6 30.6 C41.8 29.4 44.2 28.5 46.5 28.1 C48.9 27.7 51.4 27.7 53.7 28.1 C56.1 28.6 58.4 29.4 60.6 30.7 C62.8 31.9 64.9 33.6 66.7 35.5 C68.5 37.5 70.2 39.8 71.5 42.3 C72.9 44.8 74.0 47.6 74.7 50.5 C75.4 53.4 76.0 56.5 76.0 59.5 C76.0 62.5 75.5 65.6 74.6 68.6 C73.8 71.5 72.3 74.4 70.8 77.0 C69.4 79.7 67.5 82.2 65.8 84.3 C64.0 86.4 62.0 88.3 60.1 89.7 C58.3 91.2 56.4 92.3 54.5 93.0 C52.6 93.6 50.8 93.9 48.9 93.8 C47.0 93.6 44.2 92.3 43.3 92.0",
          "M39.9 95.9 C38.9 95.0 35.6 92.5 33.5 90.3 C31.5 88.1 29.3 85.4 27.5 82.5 C25.7 79.7 23.9 76.4 22.6 73.2 C21.4 69.9 20.4 66.4 20.1 63.0 C19.8 59.5 20.2 56.0 20.8 52.6 C21.5 49.3 22.5 46.0 23.8 43.0 C25.1 40.0 26.8 37.1 28.7 34.7 C30.7 32.2 32.9 30.1 35.3 28.4 C37.6 26.7 40.3 25.4 42.9 24.6 C45.5 23.8 48.3 23.4 51.0 23.5 C53.8 23.6 56.5 24.3 59.1 25.3 C61.7 26.3 64.3 27.9 66.5 29.8 C68.8 31.7 70.9 34.0 72.7 36.6 C74.4 39.2 76.0 42.2 77.1 45.3 C78.3 48.4 79.2 51.8 79.6 55.2 C80.0 58.6 80.1 62.2 79.6 65.6 C79.0 69.0 77.7 72.5 76.3 75.7 C74.9 78.9 73.0 82.0 71.0 84.7 C69.1 87.4 66.9 89.9 64.8 92.0 C62.7 94.0 59.5 96.1 58.4 97.0",
          "M29.1 92.1 C28.1 90.6 24.7 86.4 22.9 83.2 C21.0 80.0 19.2 76.4 18.1 72.9 C17.0 69.3 16.2 65.6 16.0 61.9 C15.8 58.2 16.4 54.5 17.2 50.9 C17.9 47.4 19.1 43.9 20.6 40.7 C22.0 37.5 23.8 34.5 25.9 31.9 C27.9 29.3 30.3 27.0 32.8 25.1 C35.3 23.3 38.1 21.8 40.9 20.8 C43.6 19.8 46.6 19.3 49.5 19.2 C52.4 19.2 55.4 19.6 58.2 20.5 C61.0 21.4 63.8 22.8 66.4 24.5 C68.9 26.3 71.4 28.5 73.4 31.1 C75.5 33.6 77.4 36.6 79.0 39.7 C80.5 42.8 81.7 46.3 82.5 49.8 C83.4 53.3 84.0 57.0 84.0 60.7 C83.9 64.4 83.3 68.2 82.3 71.7 C81.2 75.3 79.5 78.9 77.7 82.1 C76.0 85.4 73.8 88.5 71.6 91.2 C69.5 93.9 67.1 96.4 64.8 98.3 C62.6 100.3 59.2 102.3 58.1 103.1",
          "M31.2 100.3 C30.0 98.9 26.3 95.0 24.0 91.9 C21.8 88.8 19.5 85.2 17.8 81.6 C16.0 78.0 14.4 74.1 13.5 70.2 C12.7 66.3 12.5 62.2 12.7 58.3 C12.9 54.3 13.7 50.4 14.8 46.7 C15.8 43.0 17.3 39.3 19.1 36.1 C20.8 32.8 23.0 29.8 25.3 27.2 C27.6 24.6 30.3 22.3 33.1 20.5 C35.9 18.7 38.9 17.4 41.9 16.5 C45.0 15.7 48.2 15.3 51.3 15.4 C54.4 15.6 57.6 16.2 60.6 17.3 C63.6 18.4 66.5 20.1 69.2 22.1 C71.9 24.1 74.4 26.6 76.6 29.4 C78.8 32.2 80.8 35.5 82.3 38.9 C83.9 42.3 85.2 46.0 86.0 49.8 C86.9 53.6 87.6 57.6 87.5 61.6 C87.4 65.5 86.7 69.6 85.6 73.4 C84.4 77.3 82.6 81.1 80.6 84.6 C78.7 88.1 76.3 91.5 74.0 94.4 C71.7 97.4 68.0 101.0 66.8 102.3",
        ].map((d, i, all) => {
          const local = Math.max(0, Math.min(1, filled - (i * length) / all.length));
          return (
            <path key={d} d={d} fill="none" strokeWidth="2.3"
              strokeLinecap="round" pathLength={100}
              style={{ strokeDashoffset: 100 - local * 100,
                opacity: local > 0 ? 1 : 0.18 }} />
          );
        })}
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
