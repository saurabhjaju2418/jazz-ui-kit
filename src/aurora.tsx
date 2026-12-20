import React, { useEffect, useId, useRef, useState } from "react";

/* Jazz UI Kit — Aurora Login (original).
   A living aurora behind a glass login card. Typing sends a pulse of
   light through the ribbons, a wrong password turns them into a red
   storm, and a correct one floods the scene with colour while the
   welcome word assembles letter by letter.
   Canvas ribbons, CSS-gradient fallback, DPR capped, pauses when the
   tab is hidden, and prefers-reduced-motion gets a still scene.
   Colours come from the theme tokens, so all 44 themes tint it.
   Import src/aurora.css after variants.css. */

export type AuroraState = "idle" | "typing" | "error" | "success";

export interface AuroraBackgroundProps {
  state?: AuroraState;
  /** Increment on each keystroke to send a light pulse. */
  pulse?: number;
  className?: string;
  children?: React.ReactNode;
}

const FALLBACK = {
  idle: ["#22d3ee", "#a78bfa", "#34d399"],
  typing: ["#38bdf8", "#c084fc", "#2dd4bf"],
  error: ["#ef4444", "#f97316", "#991b1b"],
  success: ["#34d399", "#22d3ee", "#facc15"],
} as const;

function hexRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Animated aurora ribbons. Decorative: aria-hidden, pointer-events none.
 *  Falls back to a static CSS gradient without canvas / reduced motion. */
export function AuroraBackground({ state = "idle", pulse = 0, className, children }: AuroraBackgroundProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef(state);
  const pulseRef = useRef(0);
  const [still, setStill] = useState(false);
  stateRef.current = state;

  useEffect(() => { if (pulse) pulseRef.current = 1; }, [pulse]);

  useEffect(() => {
    const wrap = wrapRef.current, canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = reduced ? null : canvas.getContext("2d");
    if (!ctx) { setStill(true); return; }

    let raf = 0, running = true, t = Math.random() * 1000;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5); // DPR cap
    const resize = () => {
      const r = wrap.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    const onVis = () => { // pause when hidden
      running = !document.hidden;
      if (running) raf = requestAnimationFrame(frame);
      else cancelAnimationFrame(raf);
    };
    document.addEventListener("visibilitychange", onVis);

    const themeColour = (name: string, fb: string) => {
      const v = getComputedStyle(wrap).getPropertyValue(name).trim();
      return /^#[0-9a-f]{3,8}$/i.test(v) ? v : fb;
    };

    const frame = () => {
      if (!running) return;
      t += 0.008;
      pulseRef.current *= 0.94;
      const st = stateRef.current;
      const w = canvas.width, h = canvas.height;
      const speed = st === "error" ? 3.2 : st === "success" ? 1.6 : 1;
      const amp = (st === "error" ? 0.16 : 0.10) + pulseRef.current * 0.08;
      const flood = st === "success" ? 0.55 : 0;
      const base = FALLBACK[st];
      const colours = st === "idle" || st === "typing"
        ? [themeColour("--jk-info", base[0]), themeColour("--jk-accent", base[1]), base[2]]
        : [...base];
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      colours.forEach((hex, i) => {
        const [r, g, b] = hexRgb(hex);
        for (let pass = 0; pass < 3; pass++) {
          ctx.beginPath();
          const yBase = h * (0.22 + i * 0.2 + pass * 0.045);
          for (let x = 0; x <= w; x += Math.max(6, w / 90)) {
            const p = x / w;
            const y = yBase
              + Math.sin(p * 5.2 + t * speed * (1 + i * 0.35) + i * 2.1) * h * amp
              + Math.sin(p * 11 + t * speed * 1.7 + pass) * h * amp * 0.35;
            x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          const grad = ctx.createLinearGradient(0, 0, w, 0);
          const a = (0.16 - pass * 0.045) * (1 + pulseRef.current * 1.6) + flood * 0.22;
          grad.addColorStop(0, `rgba(${r},${g},${b},0)`);
          grad.addColorStop(0.5, `rgba(${r},${g},${b},${Math.min(0.85, a)})`);
          grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = h * (0.16 - pass * 0.04) * (1 + flood);
          ctx.lineCap = "round";
          ctx.stroke();
        }
      });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div ref={wrapRef} className={`jk-aurora jk-aurora--${state}${still ? " jk-aurora--still" : ""}${className ? ` ${className}` : ""}`}>
      <canvas ref={canvasRef} className="jk-aurora__canvas" aria-hidden="true" />
      <span className="jk-aurora__veil" aria-hidden="true" />
      {children ? <div className="jk-aurora__content">{children}</div> : null}
    </div>
  );
}

export interface AuroraLoginLabels {
  title?: string; subtitle?: string; email?: string; password?: string;
  submit?: string; checking?: string; welcome?: string; error?: string;
  demoHint?: string; showPassword?: string; hidePassword?: string;
}
export interface AuroraLoginProps {
  brand?: React.ReactNode;
  labels?: AuroraLoginLabels;
  /** Real auth check. Return true to flood + welcome. */
  onAuthenticate?: (values: { email: string; password: string }) => boolean | Promise<boolean>;
  /** Demo mode only (no onAuthenticate): this password succeeds. Labelled on screen. */
  demoPassword?: string;
  onSuccess?: (values: { email: string }) => void;
  className?: string;
}

const L: Required<AuroraLoginLabels> = {
  title: "Welcome back", subtitle: "Sign in under the aurora.",
  email: "Email", password: "Password", submit: "Sign in",
  checking: "Checking…", welcome: "Welcome",
  error: "That password did not match. Check it and try again.",
  demoHint: "Demo only — password is “aurora”.",
  showPassword: "Show password", hidePassword: "Hide password",
};

/** Glass login over a living aurora. Typing pulses the light, a wrong
 *  password brings a red storm + shake + explained error, a correct one
 *  floods the scene and assembles the welcome word letter by letter. */
export function AuroraLogin({ brand = "Jazz", labels, onAuthenticate,
  demoPassword = "aurora", onSuccess, className }: AuroraLoginProps) {
  const text = { ...L, ...labels };
  const [state, setState] = useState<AuroraState>("idle");
  const [pulse, setPulse] = useState(0);
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [shake, setShake] = useState(0);
  const emailId = useId(), pwId = useId(), errId = useId(), hintId = useId();
  const demo = !onAuthenticate;

  const typing = () => {
    setPulse((p) => p + 1);
    if (state === "error" || state === "idle") setState("typing");
  };
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy || state === "success") return;
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "");
    const password = String(fd.get("password") ?? "");
    setBusy(true);
    let ok = false;
    try { ok = onAuthenticate ? await onAuthenticate({ email, password }) : password === demoPassword; }
    catch { ok = false; }
    setBusy(false);
    if (ok) { setState("success"); onSuccess?.({ email }); }
    else { setState("error"); setShake((s) => s + 1); }
  };

  return (
    <AuroraBackground state={state} pulse={pulse} className={className}>
      <section className="jk-aurora-login" aria-label={text.title}>
        <div key={shake} className={`jk-aurora-card${state === "error" ? " jk-aurora-card--shake" : ""}`}>
          <div className="jk-login-brand">{brand}</div>
          {state === "success" ? (
            <div className="jk-aurora-welcome" role="status">
              <h2 aria-label={text.welcome}>
                {[...text.welcome].map((ch, i) => (
                  <span key={i} aria-hidden="true" style={{ animationDelay: `${i * 70}ms` }}>
                    {ch === " " ? "\u00A0" : ch}
                  </span>
                ))}
              </h2>
              <p className="jk-muted">{text.subtitle}</p>
            </div>
          ) : (
            <>
              <h2>{text.title}</h2>
              <p className="jk-muted">{text.subtitle}</p>
              <form onSubmit={submit} noValidate>
                <div className="jk-field">
                  <label htmlFor={emailId}>{text.email}</label>
                  <input className="jk-input" id={emailId} name="email" type="email"
                    autoComplete="email" required onChange={typing} placeholder="name@example.com" />
                </div>
                <div className="jk-field">
                  <label htmlFor={pwId}>{text.password}</label>
                  <span className="jk-row" style={{ flexWrap: "nowrap" }}>
                    <input className="jk-input" id={pwId} name="password"
                      type={show ? "text" : "password"} autoComplete="current-password"
                      required onChange={typing} aria-invalid={state === "error" || undefined}
                      aria-describedby={`${demo ? `${hintId} ` : ""}${state === "error" ? errId : ""}`.trim() || undefined} />
                    <button className="jk-icon-button" type="button" aria-pressed={show}
                      aria-label={show ? text.hidePassword : text.showPassword}
                      onClick={() => setShow(!show)}>
                      <svg className="jk-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7S2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                  </span>
                  {demo && <span className="jk-hint" id={hintId}>{text.demoHint}</span>}
                  {state === "error" && <span className="jk-error" id={errId} role="alert">{text.error}</span>}
                </div>
                <button className="jk-button jk-button--primary jk-button--block" type="submit" disabled={busy}>
                  {busy ? text.checking : text.submit}
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </AuroraBackground>
  );
}
