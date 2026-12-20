import React, { useId, useRef, useState } from "react";
import { useDropdownDismiss } from "./dismiss";
import {
  ActivityFeed, AuthForm, Avatar, Badge, Breadcrumb, Button, Calendar, Card,
  ChartBars, DonutChart, Input, List, MapPlaceholder, OtpInput, Pill,
  Progress, SearchInput, Stat, Table, ThemePicker, TreeView,
  type AuthValues, type NavItem, type TreeNode,
} from "./components";
import { JAZZ_THEMES, applyJazzTheme } from "./themes";
import { safeUrl } from "./security";

/* Jazz UI Kit — variant pack.
   Simple, ready-made variants for the parts every website needs:
   login, theme picking, dashboard, header, footer, sidebar, navbar
   and breadcrumbs — plus animation presets. Every variant works with
   dummy data out of the box; pass your own props to make it real.
   Import src/variants.css after components.css.
   Animation rule: one-shot / user-action only, 150-350ms ease-out,
   and everything stops under prefers-reduced-motion. */

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");
type Kids = { children?: React.ReactNode; className?: string };

/* ================= Animation presets ================= */

export type RevealPreset = "fade" | "slide-up" | "slide-down" | "slide-start" | "scale" | "blur";
/** One-shot entrance animation. `delay` in ms for manual sequencing. */
export function Reveal({ preset = "fade", delay = 0, children, className }: Kids & {
  preset?: RevealPreset; delay?: number;
}) {
  return <div className={cx("jk-reveal", `jk-reveal--${preset}`, className)}
    style={delay ? { animationDelay: `${delay}ms` } : undefined}>{children}</div>;
}
/** Children enter one after another (60ms apart by default). */
export function Stagger({ step = 60, preset = "slide-up", children, className }: Kids & {
  step?: number; preset?: RevealPreset;
}) {
  return <div className={cx("jk-stagger", className)}>
    {React.Children.map(children, (child, i) => (
      <Reveal key={i} preset={preset} delay={i * step}>{child}</Reveal>
    ))}
  </div>;
}
/** Lifts on hover / focus-within. For cards and tiles. */
export function HoverLift({ children, className }: Kids) {
  return <div className={cx("jk-hover-lift", className)}>{children}</div>;
}
/** Wrap a page/route: fades + rises in on mount. Key it by route. */
export function PageTransition({ children, className }: Kids) {
  return <div className={cx("jk-page-transition", className)}>{children}</div>;
}
/** Slow drifting colour blobs behind glass. Decorative, aria-hidden,
 *  frozen under reduced-motion. Put content in children. */
export function AnimatedBackground({ children, className }: Kids) {
  return (
    <div className={cx("jk-animated-bg", className)}>
      <span className="jk-animated-bg__blob jk-animated-bg__blob--a" aria-hidden="true" />
      <span className="jk-animated-bg__blob jk-animated-bg__blob--b" aria-hidden="true" />
      <span className="jk-animated-bg__blob jk-animated-bg__blob--c" aria-hidden="true" />
      <div className="jk-animated-bg__content">{children}</div>
    </div>
  );
}

/* ================= Login / Auth variants ================= */

export interface LoginVariantProps {
  brand?: React.ReactNode;
  title?: string;
  subtitle?: string;
  onSubmit?: (values: AuthValues) => void;
  forgotPasswordHref?: string;
  className?: string;
}
const loginTitle = (t?: string) => t ?? "Welcome back";
const loginSub = (s?: string) => s ?? "Sign in to continue to your workspace.";

/** Split screen: brand/art panel + form. Stacks on mobile. */
export function LoginSplit({ brand = "Jazz", title, subtitle, onSubmit,
  forgotPasswordHref, className, art }: LoginVariantProps & { art?: React.ReactNode }) {
  return (
    <section className={cx("jk-login-split", className)} aria-label="Sign in">
      <div className="jk-login-split__art">
        <div className="jk-login-brand">{brand}</div>
        {art ?? <>
          <h2>Beautiful. Fluid. Yours.</h2>
          <p>One design system for every website you ship.</p>
          <ul className="jk-login-points">
            <li>✓ 44 themes, user picks their favourite</li>
            <li>✓ 22 languages with RTL</li>
            <li>✓ Accessible, 48px targets</li>
          </ul>
        </>}
      </div>
      <div className="jk-login-split__form">
        <h2>{loginTitle(title)}</h2><p className="jk-muted">{loginSub(subtitle)}</p>
        <AuthForm onSubmit={onSubmit} forgotPasswordHref={forgotPasswordHref} />
      </div>
    </section>
  );
}
/** Centred liquid-glass card over the scene. */
export function LoginGlassCard({ brand = "Jazz", title, subtitle, onSubmit,
  forgotPasswordHref, className }: LoginVariantProps) {
  return (
    <section className={cx("jk-login-centre", className)} aria-label="Sign in">
      <Reveal preset="scale"><div className="jk-login-glass">
        <div className="jk-login-brand">{brand}</div>
        <h2>{loginTitle(title)}</h2><p className="jk-muted">{loginSub(subtitle)}</p>
        <AuthForm onSubmit={onSubmit} forgotPasswordHref={forgotPasswordHref} />
      </div></Reveal>
    </section>
  );
}
/** Phone/email + one-time code. */
export function LoginOtp({ brand = "Jazz", title = "Enter your code",
  subtitle = "We sent a 6-digit code to your phone.", onVerify, className }: {
  brand?: React.ReactNode; title?: string; subtitle?: string;
  onVerify?: (code: string) => void; className?: string;
}) {
  const [code, setCode] = useState("");
  return (
    <section className={cx("jk-login-centre", className)} aria-label="One-time code sign in">
      <div className="jk-login-glass">
        <div className="jk-login-brand">{brand}</div>
        <h2>{title}</h2><p className="jk-muted">{subtitle}</p>
        <form onSubmit={(e) => { e.preventDefault(); onVerify?.(code); }}>
          <OtpInput label="One-time code" value={code} onChange={setCode} />
          <Button type="submit" variant="primary" block disabled={code.length < 6}
            disabledReason={code.length < 6 ? "Enter all 6 digits to continue." : undefined}>
            Verify and sign in</Button>
        </form>
        <p className="jk-muted">Did not get it? <a href="#resend">Resend code</a></p>
      </div>
    </section>
  );
}
export interface SocialProvider { id: string; label: string; icon?: React.ReactNode; href?: string }
/** Social sign-in buttons + email fallback. */
export function LoginSocial({ brand = "Jazz", title, subtitle, providers, onProvider,
  onSubmit, className }: LoginVariantProps & {
  providers?: SocialProvider[]; onProvider?: (id: string) => void;
}) {
  const list = providers ?? [
    { id: "google", label: "Continue with Google" },
    { id: "github", label: "Continue with GitHub" },
    { id: "apple", label: "Continue with Apple" },
  ];
  return (
    <section className={cx("jk-login-centre", className)} aria-label="Sign in">
      <div className="jk-login-glass">
        <div className="jk-login-brand">{brand}</div>
        <h2>{loginTitle(title)}</h2><p className="jk-muted">{loginSub(subtitle)}</p>
        <div className="jk-login-social">
          {list.map((p) => p.href
            ? <a key={p.id} className="jk-button jk-button--block" href={safeUrl(p.href)}>{p.icon}{p.label}</a>
            : <Button key={p.id} block onClick={() => onProvider?.(p.id)}>{p.icon}{p.label}</Button>)}
        </div>
        <div className="jk-divider jk-divider--label" role="separator">or with email</div>
        <AuthForm onSubmit={onSubmit} />
      </div>
    </section>
  );
}
/** Passwordless magic-link email form. */
export function LoginMagicLink({ brand = "Jazz", title = "Sign in with a magic link",
  subtitle = "No password needed. We email you a one-tap sign-in link.",
  onSend, className }: { brand?: React.ReactNode; title?: string; subtitle?: string;
  onSend?: (email: string) => void; className?: string }) {
  const id = useId(); const [email, setEmail] = useState(""); const [sent, setSent] = useState(false);
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  return (
    <section className={cx("jk-login-centre", className)} aria-label="Magic link sign in">
      <div className="jk-login-glass">
        <div className="jk-login-brand">{brand}</div>
        <h2>{title}</h2><p className="jk-muted">{subtitle}</p>
        {sent ? <p role="status">✓ Link sent to <strong>{email.trim()}</strong>.
          Check your inbox — it expires in 15 minutes.</p> : (
          <form onSubmit={(e) => { e.preventDefault(); if (valid) { setSent(true); onSend?.(email.trim()); } }}>
            <Input id={`${id}-email`} label="Email address" type="email" autoComplete="email"
              required value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com" />
            <Button type="submit" variant="primary" block disabled={!valid}
              disabledReason={!valid ? "Enter a valid email address first." : undefined}>
              Email me a sign-in link</Button>
          </form>)}
      </div>
    </section>
  );
}
/** Biometric (fingerprint/face) sign-in with password fallback.
 *  Wire onBiometric to WebAuthn in your app. */
export function LoginBiometric({ brand = "Jazz", name = "Jazz", onBiometric,
  onSubmit, className }: { brand?: React.ReactNode; name?: string;
  onBiometric?: () => void; onSubmit?: (v: AuthValues) => void; className?: string }) {
  const [fallback, setFallback] = useState(false);
  return (
    <section className={cx("jk-login-centre", className)} aria-label="Biometric sign in">
      <div className="jk-login-glass jk-login-glass--centre">
        <div className="jk-login-brand">{brand}</div>
        <Avatar name={name} size="lg" />
        <h2>Welcome back, {name}</h2>
        <p className="jk-muted">Use your fingerprint or face to sign in.</p>
        <button type="button" className="jk-biometric" onClick={onBiometric}
          aria-label="Sign in with fingerprint or face">
          <span aria-hidden="true">◎</span>
        </button>
        {fallback
          ? <AuthForm onSubmit={onSubmit} />
          : <Button variant="ghost" onClick={() => setFallback(true)}>
              Use password instead</Button>}
      </div>
    </section>
  );
}
/** Minimal: no card, just type and form on the page. */
export function LoginMinimal({ brand = "Jazz", title, subtitle, onSubmit,
  forgotPasswordHref, className }: LoginVariantProps) {
  return (
    <section className={cx("jk-login-minimal", className)} aria-label="Sign in">
      <div className="jk-login-brand">{brand}</div>
      <h2>{loginTitle(title)}</h2><p className="jk-muted">{loginSub(subtitle)}</p>
      <AuthForm onSubmit={onSubmit} forgotPasswordHref={forgotPasswordHref} />
    </section>
  );
}
/** Glass card floating over an animated colour background. */
export function LoginAnimated({ brand = "Jazz", title, subtitle, onSubmit,
  forgotPasswordHref, className }: LoginVariantProps) {
  return (
    <AnimatedBackground className={cx("jk-login-animated", className)}>
      <LoginGlassCard brand={brand} title={title} subtitle={subtitle}
        onSubmit={onSubmit} forgotPasswordHref={forgotPasswordHref} />
    </AnimatedBackground>
  );
}

/* ================= Theme picker variants ================= */

function useThemePick(value?: string, onChange?: (id: string) => void) {
  const [inner, setInner] = useState(value ?? "liquid-glass");
  const selected = value ?? inner;
  const pick = (id: string) => {
    if (value === undefined) setInner(id);
    applyJazzTheme(id); onChange?.(id);
  };
  return { selected, pick };
}
export interface ThemeVariantProps {
  value?: string; onChange?: (themeId: string) => void;
  label?: string; className?: string;
}
/** Compact list rows with swatch + name + check. Good for settings. */
export function ThemePickerList({ value, onChange, label = "Theme", className }: ThemeVariantProps) {
  const { selected, pick } = useThemePick(value, onChange);
  return (
    <div className={cx("jk-theme-list", className)} role="group" aria-label={label}>
      {JAZZ_THEMES.map((t) => (
        <button key={t.id} type="button" className="jk-theme-list__row"
          aria-pressed={t.id === selected} onClick={() => pick(t.id)}>
          <span className="jk-theme-swatch" style={{ background: t.accent }} aria-hidden="true" />
          <span className="jk-theme-list__main"><strong>{t.name}</strong>
            <span className="jk-muted">{t.category}</span></span>
          <span aria-hidden="true">{t.id === selected ? "✓" : ""}</span>
        </button>
      ))}
    </div>
  );
}
/** Floating pill dock of theme dots — sits at the bottom of any page. */
export function ThemePickerDock({ value, onChange, label = "Theme", className,
  limit = 12 }: ThemeVariantProps & { limit?: number }) {
  const { selected, pick } = useThemePick(value, onChange);
  return (
    <nav className={cx("jk-theme-dock", className)} aria-label={label}>
      {JAZZ_THEMES.slice(0, limit).map((t) => (
        <button key={t.id} type="button" className="jk-theme-dock__dot"
          style={{ background: t.accent }} aria-label={`${t.name} theme`}
          aria-pressed={t.id === selected} title={t.name} onClick={() => pick(t.id)} />
      ))}
    </nav>
  );
}
/** Floating button that opens the full ThemePicker gallery in a panel. */
export function ThemePickerFloating({ label = "Themes", className }: {
  label?: string; className?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useDropdownDismiss(open, () => setOpen(false), ref);
  return (
    <div ref={ref} className={cx("jk-theme-floating", className)}>
      {open ? <div className="jk-theme-floating__panel" role="dialog" aria-label={label}>
        <ThemePicker defaultMode="system" />
      </div> : null}
      <Button variant="primary" aria-expanded={open} onClick={() => setOpen(!open)}>
        ◐ {label}</Button>
    </div>
  );
}
/** One big preview card for a theme — mini UI mock inside. */
export function ThemePreviewCard({ themeId, selected, onSelect, className }: {
  themeId: string; selected?: boolean; onSelect?: (id: string) => void; className?: string;
}) {
  const t = JAZZ_THEMES.find((x) => x.id === themeId) ?? JAZZ_THEMES[0]!;
  return (
    <button type="button" className={cx("jk-theme-preview", className)}
      aria-pressed={selected} onClick={() => onSelect?.(t.id)}
      style={{ "--jk-theme-accent": t.accent } as React.CSSProperties}>
      <span className="jk-theme-preview__scene" aria-hidden="true">
        <span className="jk-theme-preview__nav" /><span className="jk-theme-preview__card" />
        <span className="jk-theme-preview__btn" />
      </span>
      <span className="jk-theme-preview__meta"><strong>{t.name}</strong>
        <span className="jk-muted">{t.description}</span>
        {selected ? <span>✓ Selected</span> : null}</span>
    </button>
  );
}
/** Slim top bar: theme name + prev/next + mode dots. */
export function ThemeSwitcherBar({ value, onChange, label = "Theme", className }: ThemeVariantProps) {
  const { selected, pick } = useThemePick(value, onChange);
  const idx = Math.max(0, JAZZ_THEMES.findIndex((t) => t.id === selected));
  const step = (d: number) =>
    pick(JAZZ_THEMES[(idx + d + JAZZ_THEMES.length) % JAZZ_THEMES.length]!.id);
  const current = JAZZ_THEMES[idx]!;
  return (
    <div className={cx("jk-theme-bar", className)} role="group" aria-label={label}>
      <Button size="sm" aria-label="Previous theme" onClick={() => step(-1)}>‹</Button>
      <span className="jk-theme-swatch" style={{ background: current.accent }} aria-hidden="true" />
      <strong aria-live="polite">{current.name}</strong>
      <span className="jk-muted">{idx + 1} / {JAZZ_THEMES.length}</span>
      <Button size="sm" aria-label="Next theme" onClick={() => step(1)}>›</Button>
    </div>
  );
}

/* ================= Dashboard variants ================= */

export interface WidgetProps { title?: string; className?: string; children?: React.ReactNode }
function Widget({ title, className, children }: WidgetProps) {
  return <Card className={cx("jk-widget", className)} title={title}>{children}</Card>;
}
/** Stat with icon, delta pill and sparkline bars. */
export function StatCard({ label = "Revenue", value = "AED 48,290", delta = "+12.4%",
  deltaDir = "up", icon, spark = [4, 6, 5, 8, 7, 10], className }: {
  label?: string; value?: React.ReactNode; delta?: string; deltaDir?: "up" | "down";
  icon?: React.ReactNode; spark?: number[]; className?: string;
}) {
  const max = Math.max(1, ...spark);
  return (
    <HoverLift className={className}><Card className="jk-stat-card">
      <div className="jk-row jk-row--between"><span className="jk-muted">{icon} {label}</span>
        <Badge tone={deltaDir === "up" ? "success" : "danger"}>
          {deltaDir === "up" ? "▲" : "▼"} {delta}</Badge></div>
      <div className="jk-stat-card__value">{value}</div>
      <div className="jk-spark" aria-hidden="true">
        {spark.map((v, i) => <span key={i} style={{ height: `${(v / max) * 100}%` }} />)}
      </div>
    </Card></HoverLift>
  );
}
/** KPI with progress toward a target. */
export function KpiCard({ label = "Monthly goal", value = "72%", progress = 72,
  hint = "AED 36k of AED 50k", className }: {
  label?: string; value?: React.ReactNode; progress?: number; hint?: string; className?: string;
}) {
  return (
    <Card className={cx("jk-kpi-card", className)}>
      <Stat label={label} value={value} />
      <Progress value={progress} label={label} />
      <p className="jk-muted">{hint}</p>
    </Card>
  );
}
/** Chart in a widget card with a period pill row. */
export function ChartWidget({ title = "Weekly sales", data, className }: WidgetProps & {
  data?: Array<{ label: string; value: number; muted?: boolean }>;
}) {
  const [period, setPeriod] = useState("Week");
  return (
    <Widget title={title} className={className}>
      <div className="jk-row" role="group" aria-label="Period">
        {["Week", "Month", "Year"].map((p) => (
          <Pill key={p} pressed={period === p} onClick={() => setPeriod(p)}>{p}</Pill>))}
      </div>
      <ChartBars label={title} data={data ?? [
        { label: "Mon", value: 42 }, { label: "Tue", value: 58 },
        { label: "Wed", value: 49 }, { label: "Thu", value: 73 },
        { label: "Fri", value: 91 }, { label: "Sat", value: 64, muted: true },
        { label: "Sun", value: 38, muted: true }]} />
    </Widget>
  );
}
/** Recent activity feed widget (dummy data by default). */
export function ActivityWidget({ title = "Recent activity", items, className }: WidgetProps & {
  items?: Array<{ id: string; title: React.ReactNode; time: string; body?: React.ReactNode }>;
}) {
  return (
    <Widget title={title} className={className}>
      <ActivityFeed items={(items ?? [
        { id: "1", title: "New order #1042", time: "2m", body: "AED 149 · Dubai" },
        { id: "2", title: "Theme changed to Sapphire", time: "18m" },
        { id: "3", title: "Weekly report ready", time: "1h" },
        { id: "4", title: "New beta tester joined", time: "3h" },
      ]).map((i) => ({ id: i.id, actor: "Jazz", action: i.title,
        time: i.time, detail: i.body }))} />
    </Widget>
  );
}
/** Mini table widget with a View all link. */
export function TableWidget({ title = "Top projects", rows, viewAllHref = "#",
  className }: WidgetProps & {
  rows?: Array<Record<string, React.ReactNode>>; viewAllHref?: string;
}) {
  return (
    <Widget title={title} className={className}>
      <Table caption={title} columns={[
        { key: "name", header: "Project" }, { key: "status", header: "Status" },
        { key: "score", header: "Score", numeric: true }]}
        rows={rows ?? [
          { name: "Beacon", status: "Live", score: 92 },
          { name: "VaultFind", status: "Live", score: 88 },
          { name: "Jazz UI Kit", status: "Building", score: 95 },
        ]} />
      <a href={safeUrl(viewAllHref)}>View all →</a>
    </Widget>
  );
}
/** Map widget (no external tiles — CSP-safe placeholder with pins). */
export function MapWidget({ title = "Customers near Dubai", className }: WidgetProps) {
  return (
    <Widget title={title} className={className}>
      <MapPlaceholder label={title} pins={[
        { label: "Dubai", x: 52, y: 44 },
        { label: "Abu Dhabi", x: 34, y: 58 },
        { label: "Sharjah", x: 62, y: 36 },
      ]} />
    </Widget>
  );
}
/** Calendar widget. */
export function CalendarWidget({ title = "Schedule", className }: WidgetProps) {
  return <Widget title={title} className={className}><Calendar /></Widget>;
}
/** Donut progress widget. */
export function ProgressWidget({ title = "Storage", value = 68,
  hint = "13.6 GB of 20 GB used", className }: WidgetProps & {
  value?: number; hint?: string;
}) {
  return (
    <Widget title={title} className={className}>
      <div className="jk-widget__centre">
        <DonutChart value={value} label={title} centreLabel="used" />
        <p className="jk-muted">{hint}</p>
      </div>
    </Widget>
  );
}
export interface QuickAction { id: string; label: string; icon?: React.ReactNode; href?: string; onClick?: () => void }
/** Grid of one-tap actions. */
export function QuickActions({ title = "Quick actions", actions, className }: WidgetProps & {
  actions?: QuickAction[];
}) {
  const list = actions ?? [
    { id: "new", label: "New project" }, { id: "invite", label: "Invite team" },
    { id: "report", label: "Report" }, { id: "settings", label: "Settings" },
  ];
  return (
    <Widget title={title} className={className}>
      <div className="jk-quick-actions">
        {list.map((a) => a.href
          ? <a key={a.id} className="jk-quick-action" href={safeUrl(a.href)}>{a.icon}{a.label}</a>
          : <button key={a.id} type="button" className="jk-quick-action" onClick={a.onClick}>{a.icon}{a.label}</button>)}
      </div>
    </Widget>
  );
}

/* ================= Header variants ================= */

export interface HeaderVariantProps {
  brand?: React.ReactNode; items?: NavItem[]; actions?: React.ReactNode;
  label?: string; className?: string;
}
const defaultNav: NavItem[] = [
  { label: "Home", href: "#", current: true }, { label: "Projects", href: "#" },
  { label: "Themes", href: "#" }, { label: "Docs", href: "#" },
];
function HeaderLinks({ items }: { items: NavItem[] }) {
  return <span className="jk-row">{items.map((i) => (
    <a key={i.label} href={safeUrl(i.href)} aria-current={i.current ? "page" : undefined}>
      {i.icon}{i.label}</a>))}</span>;
}
/** Simple solid header. */
export function HeaderSimple({ brand = "Jazz", items = defaultNav, actions,
  label = "Header", className }: HeaderVariantProps) {
  return <header className={cx("jk-header jk-header--simple", className)} aria-label={label}>
    <span className="jk-header__brand">{brand}</span><HeaderLinks items={items} />{actions}</header>;
}
/** Floating liquid-glass header. */
export function HeaderGlass({ brand = "Jazz", items = defaultNav, actions,
  label = "Header", className }: HeaderVariantProps) {
  return <header className={cx("jk-header jk-header--glass", className)} aria-label={label}>
    <span className="jk-header__brand">{brand}</span><HeaderLinks items={items} />{actions}</header>;
}
/** Brand centred, links split either side (stacks on mobile). */
export function HeaderCentered({ brand = "Jazz", items = defaultNav, actions,
  label = "Header", className }: HeaderVariantProps) {
  const half = Math.ceil(items.length / 2);
  return <header className={cx("jk-header jk-header--centered", className)} aria-label={label}>
    <HeaderLinks items={items.slice(0, half)} />
    <span className="jk-header__brand">{brand}</span>
    <HeaderLinks items={items.slice(half)} />{actions}</header>;
}
/** Header with search box. */
export function HeaderWithSearch({ brand = "Jazz", items = defaultNav, actions,
  onSearch, label = "Header", className }: HeaderVariantProps & {
  onSearch?: (query: string) => void;
}) {
  const [q, setQ] = useState("");
  return <header className={cx("jk-header jk-header--glass", className)} aria-label={label}>
    <span className="jk-header__brand">{brand}</span><HeaderLinks items={items} />
    <form role="search" onSubmit={(e) => { e.preventDefault(); onSearch?.(q); }}>
      <SearchInput label="Search" value={q} onChange={(e) => setQ(e.target.value)} />
    </form>{actions}</header>;
}
/** Announcement strip above a glass header. */
export function HeaderAnnouncement({ announcement = "New: 44 themes + /jazz-glass skill",
  announcementHref, ...props }: HeaderVariantProps & {
  announcement?: React.ReactNode; announcementHref?: string;
}) {
  return <div className={cx("jk-header-announce-wrap", props.className)}>
    <div className="jk-header-announce" role="note">
      {announcementHref
        ? <a href={safeUrl(announcementHref)}>{announcement}</a> : announcement}
    </div>
    <HeaderGlass {...props} className={undefined} />
  </div>;
}

/* ================= Footer variants ================= */

export interface FooterColumn { title: string; links: NavItem[] }
const defaultCols: FooterColumn[] = [
  { title: "Product", links: [{ label: "Components", href: "#" }, { label: "Themes", href: "#" }, { label: "Templates", href: "#" }] },
  { title: "Resources", links: [{ label: "Docs", href: "#" }, { label: "Icons", href: "#" }, { label: "i18n", href: "#" }] },
  { title: "Company", links: [{ label: "About", href: "#" }, { label: "GitHub", href: "#" }, { label: "Contact", href: "#" }] },
];
export interface FooterVariantProps {
  brand?: React.ReactNode; tagline?: string; columns?: FooterColumn[];
  note?: string; className?: string;
}
const footNote = (n?: string) => n ?? `© ${new Date().getFullYear()} Saurabh Jaju · MIT`;
/** Simple one-row footer. */
export function FooterSimple({ brand = "Jazz", columns = defaultCols, note,
  className }: FooterVariantProps) {
  return <footer className={cx("jk-footer-v jk-footer-v--simple", className)}>
    <span className="jk-header__brand">{brand}</span>
    <HeaderLinks items={columns.flatMap((c) => c.links).slice(0, 5)} />
    <span className="jk-muted">{footNote(note)}</span></footer>;
}
/** Brand + link columns. */
export function FooterColumns({ brand = "Jazz", tagline = "Liquid-glass design system for every website.",
  columns = defaultCols, note, className }: FooterVariantProps) {
  return <footer className={cx("jk-footer-v jk-footer-v--columns", className)}>
    <div><div className="jk-header__brand">{brand}</div><p className="jk-muted">{tagline}</p></div>
    {columns.map((c) => <nav key={c.title} aria-label={c.title}>
      <h3>{c.title}</h3>{c.links.map((l) =>
        <a key={l.label} href={safeUrl(l.href)}>{l.label}</a>)}</nav>)}
    <p className="jk-footer-v__note jk-muted">{footNote(note)}</p></footer>;
}
/** Floating glass footer card. */
export function FooterGlass(props: FooterVariantProps) {
  return <div className={cx("jk-footer-glass", props.className)}>
    <FooterColumns {...props} className={undefined} /></div>;
}
/** Footer with newsletter signup. */
export function FooterNewsletter({ brand = "Jazz", columns = defaultCols, note,
  onSubscribe, className }: FooterVariantProps & { onSubscribe?: (email: string) => void }) {
  const id = useId(); const [email, setEmail] = useState(""); const [done, setDone] = useState(false);
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  return <footer className={cx("jk-footer-v jk-footer-v--columns", className)}>
    <div><div className="jk-header__brand">{brand}</div>
      <p className="jk-muted">One useful UI tip every Friday. No spam.</p>
      {done ? <p role="status">✓ Subscribed. Welcome aboard!</p> : (
        <form className="jk-row" onSubmit={(e) => {
          e.preventDefault(); if (valid) { setDone(true); onSubscribe?.(email.trim()); } }}>
          <Input id={`${id}-email`} label="Email for newsletter" type="email"
            value={email} onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com" />
          <Button type="submit" variant="primary" disabled={!valid}
            disabledReason={!valid ? "Enter a valid email first." : undefined}>Subscribe</Button>
        </form>)}
    </div>
    {columns.map((c) => <nav key={c.title} aria-label={c.title}>
      <h3>{c.title}</h3>{c.links.map((l) =>
        <a key={l.label} href={safeUrl(l.href)}>{l.label}</a>)}</nav>)}
    <p className="jk-footer-v__note jk-muted">{footNote(note)}</p></footer>;
}
/** Minimal centred footer. */
export function FooterMinimal({ brand = "Jazz", note, className }: FooterVariantProps) {
  return <footer className={cx("jk-footer-v jk-footer-v--minimal", className)}>
    <span className="jk-header__brand">{brand}</span>
    <span className="jk-muted">{footNote(note)}</span></footer>;
}

/* ================= Sidebar variants ================= */

export interface SidebarVariantProps {
  brand?: React.ReactNode; items?: NavItem[]; label?: string; className?: string;
}
const sideNav: NavItem[] = [
  { label: "Dashboard", href: "#", current: true }, { label: "Projects", href: "#" },
  { label: "Themes", href: "#" }, { label: "Users", href: "#" }, { label: "Settings", href: "#" },
];
function SideLinks({ items, iconsOnly }: { items: NavItem[]; iconsOnly?: boolean }) {
  return <>{items.map((i) => (
    <a key={i.label} href={safeUrl(i.href)} className="jk-sidebar-v__link"
      aria-current={i.current ? "page" : undefined}
      aria-label={iconsOnly ? i.label : undefined} title={iconsOnly ? i.label : undefined}>
      <span aria-hidden="true">{i.icon ?? "◆"}</span>
      {iconsOnly ? null : <span>{i.label}</span>}</a>))}</>;
}
/** Icon-only collapsed rail (labels stay accessible). */
export function SidebarCollapsed({ brand = "J", items = sideNav, label = "Sidebar",
  className }: SidebarVariantProps) {
  return <aside className={cx("jk-sidebar-v jk-sidebar-v--collapsed", className)} aria-label={label}>
    <span className="jk-header__brand">{brand}</span><SideLinks items={items} iconsOnly /></aside>;
}
/** Floating rounded sidebar card. */
export function SidebarFloating({ brand = "Jazz", items = sideNav, label = "Sidebar",
  className }: SidebarVariantProps) {
  return <aside className={cx("jk-sidebar-v jk-sidebar-v--floating", className)} aria-label={label}>
    <span className="jk-header__brand">{brand}</span><SideLinks items={items} /></aside>;
}
/** Liquid-glass sidebar over wallpaper. */
export function SidebarGlass({ brand = "Jazz", items = sideNav, label = "Sidebar",
  className }: SidebarVariantProps) {
  return <aside className={cx("jk-sidebar-v jk-sidebar-v--glass", className)} aria-label={label}>
    <span className="jk-header__brand">{brand}</span><SideLinks items={items} /></aside>;
}
/** Tree sidebar for nested docs/files. */
export function SidebarTree({ brand = "Docs", nodes, label = "Sidebar", className }: {
  brand?: React.ReactNode; nodes?: TreeNode[]; label?: string; className?: string;
}) {
  return <aside className={cx("jk-sidebar-v jk-sidebar-v--floating", className)} aria-label={label}>
    <span className="jk-header__brand">{brand}</span>
    <TreeView label={label} nodes={nodes ?? [
      { id: "start", label: "Getting started", children: [
        { id: "install", label: "Install" }, { id: "themes", label: "Themes" }] },
      { id: "comp", label: "Components", children: [
        { id: "login", label: "Login" }, { id: "dash", label: "Dashboard" },
        { id: "nav", label: "Navbar" }] },
      { id: "ai", label: "AI skill /jazz-glass" },
    ]} /></aside>;
}
/** Sidebar with user profile at the bottom. */
export function SidebarProfile({ brand = "Jazz", items = sideNav, name = "Saurabh Jaju",
  role = "Senior Software Engineer", label = "Sidebar", className }: SidebarVariantProps & {
  name?: string; role?: string;
}) {
  return <aside className={cx("jk-sidebar-v jk-sidebar-v--glass", className)} aria-label={label}>
    <span className="jk-header__brand">{brand}</span><SideLinks items={items} />
    <div className="jk-sidebar-v__profile"><Avatar name={name} />
      <span><strong>{name}</strong><span className="jk-muted">{role}</span></span></div>
  </aside>;
}

/* ================= Navbar variants ================= */

export interface NavbarVariantProps extends HeaderVariantProps { cta?: React.ReactNode }
/** Floating pill navbar. */
export function NavbarPill({ brand = "Jazz", items = defaultNav, cta, label = "Primary",
  className }: NavbarVariantProps) {
  return <nav className={cx("jk-navbar jk-navbar--pill", className)} aria-label={label}>
    <span className="jk-header__brand">{brand}</span><HeaderLinks items={items} />
    {cta ?? <Button size="sm" variant="primary">Get started</Button>}</nav>;
}
/** Full-width liquid-glass navbar, sticky. */
export function NavbarGlass({ brand = "Jazz", items = defaultNav, cta, label = "Primary",
  className }: NavbarVariantProps) {
  return <nav className={cx("jk-navbar jk-navbar--glass", className)} aria-label={label}>
    <span className="jk-header__brand">{brand}</span><HeaderLinks items={items} />
    {cta ?? <Button size="sm" variant="primary">Get started</Button>}</nav>;
}
export interface MegaMenuGroup { title: string; links: NavItem[] }
/** Navbar with a mega-menu panel (button toggles, Escape closes). */
export function NavbarMegaMenu({ brand = "Jazz", items = defaultNav, groups, cta,
  label = "Primary", className }: NavbarVariantProps & { groups?: MegaMenuGroup[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useDropdownDismiss(open, () => setOpen(false), ref);
  const cols = groups ?? [
    { title: "Components", links: [{ label: "Login variants", href: "#" }, { label: "Dashboard widgets", href: "#" }, { label: "Navbar variants", href: "#" }] },
    { title: "Design", links: [{ label: "44 themes", href: "#" }, { label: "160 icons", href: "#" }, { label: "Wallpapers", href: "#" }] },
    { title: "AI", links: [{ label: "/jazz-glass skill", href: "#" }, { label: "Cursor rule", href: "#" }, { label: "Codex AGENTS.md", href: "#" }] },
  ];
  return <nav ref={ref} className={cx("jk-navbar jk-navbar--glass jk-navbar--mega", className)}
    aria-label={label} onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}>
    <span className="jk-header__brand">{brand}</span><HeaderLinks items={items} />
    <Button size="sm" aria-expanded={open} onClick={() => setOpen(!open)}>
      Explore {open ? "▴" : "▾"}</Button>
    {cta ?? <Button size="sm" variant="primary">Get started</Button>}
    {open ? <div className="jk-mega-menu" role="region" aria-label="Explore menu">
      {cols.map((g) => <div key={g.title}><h3>{g.title}</h3>
        {g.links.map((l) => <a key={l.label} href={safeUrl(l.href)} onClick={() => setOpen(false)}>{l.label}</a>)}</div>)}
    </div> : null}
  </nav>;
}
/** Mobile-first navbar: hamburger opens a drawer of links. */
export function NavbarMobileDrawer({ brand = "Jazz", items = defaultNav, cta,
  label = "Primary", className }: NavbarVariantProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useDropdownDismiss(open, () => setOpen(false), ref);
  return <nav ref={ref} className={cx("jk-navbar jk-navbar--glass jk-navbar--drawer", className)}
    aria-label={label} onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}>
    <span className="jk-header__brand">{brand}</span>
    <span className="jk-navbar__desktop"><HeaderLinks items={items} /></span>
    {cta}
    <Button size="sm" className="jk-navbar__burger" aria-expanded={open}
      aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
      {open ? "✕" : "☰"}</Button>
    {open ? <div className="jk-navbar__drawer">
      {items.map((i) => <a key={i.label} href={safeUrl(i.href)}
        aria-current={i.current ? "page" : undefined} onClick={() => setOpen(false)}>
        {i.icon}{i.label}</a>)}
    </div> : null}
  </nav>;
}
/** Bottom navigation bar for mobile apps (safe-area aware). */
export function BottomNav({ items, label = "Bottom navigation", className }: {
  items?: NavItem[]; label?: string; className?: string;
}) {
  const list = items ?? [
    { label: "Home", href: "#", current: true }, { label: "Search", href: "#" },
    { label: "Themes", href: "#" }, { label: "Profile", href: "#" },
  ];
  return <nav className={cx("jk-bottom-nav", className)} aria-label={label}>
    {list.map((i) => <a key={i.label} href={safeUrl(i.href)}
      aria-current={i.current ? "page" : undefined}>
      <span aria-hidden="true">{i.icon ?? "◆"}</span><span>{i.label}</span></a>)}
  </nav>;
}

/* ================= Breadcrumb variants ================= */

export interface Crumb { label: string; href?: string }
const defaultCrumbs: Crumb[] = [
  { label: "Home", href: "#" }, { label: "Components", href: "#" },
  { label: "Login variants" },
];
export interface BreadcrumbVariantProps { items?: Crumb[]; label?: string; className?: string }
function CrumbTrail({ items, sep }: { items: Crumb[]; sep: string }) {
  return <ol className="jk-crumb-trail">{items.map((i, idx) => {
    const last = idx === items.length - 1;
    return <li key={`${i.label}-${idx}`}>
      {idx > 0 ? <span aria-hidden="true" className="jk-crumb-sep">{sep}</span> : null}
      {i.href && !last
        ? <a href={safeUrl(i.href)}>{i.label}</a>
        : <span aria-current={last ? "page" : undefined}>{i.label}</span>}
    </li>;
  })}</ol>;
}
/** Pill-shaped breadcrumb bar. */
export function BreadcrumbPill({ items = defaultCrumbs, label = "Breadcrumb",
  className }: BreadcrumbVariantProps) {
  return <nav className={cx("jk-breadcrumb-v jk-breadcrumb-v--pill", className)}
    aria-label={label}><CrumbTrail items={items} sep="›" /></nav>;
}
/** Liquid-glass breadcrumb bar. */
export function BreadcrumbGlass({ items = defaultCrumbs, label = "Breadcrumb",
  className }: BreadcrumbVariantProps) {
  return <nav className={cx("jk-breadcrumb-v jk-breadcrumb-v--glass", className)}
    aria-label={label}><CrumbTrail items={items} sep="/" /></nav>;
}
/** Long trails collapse the middle into a dropdown. */
export function BreadcrumbDropdown({ items = defaultCrumbs, label = "Breadcrumb",
  className, maxVisible = 3 }: BreadcrumbVariantProps & { maxVisible?: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useDropdownDismiss(open, () => setOpen(false), ref);
  if (items.length <= maxVisible) {
    return <nav className={cx("jk-breadcrumb-v", className)} aria-label={label}>
      <CrumbTrail items={items} sep="›" /></nav>;
  }
  const head = items[0]!; const tail = items.slice(-(maxVisible - 1));
  const middle = items.slice(1, items.length - (maxVisible - 1));
  return <nav ref={ref} className={cx("jk-breadcrumb-v jk-breadcrumb-v--dropdown", className)}
    aria-label={label} onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}>
    <ol className="jk-crumb-trail">
      <li>{head.href ? <a href={safeUrl(head.href)}>{head.label}</a> : head.label}</li>
      <li><span aria-hidden="true" className="jk-crumb-sep">›</span>
        <button type="button" className="jk-crumb-more" aria-expanded={open}
          aria-label={`Show ${middle.length} hidden breadcrumb levels`}
          onClick={() => setOpen(!open)}>…</button>
        {open ? <span className="jk-crumb-menu" role="menu">
          {middle.map((m) => m.href
            ? <a key={m.label} role="menuitem" href={safeUrl(m.href)} onClick={() => setOpen(false)}>{m.label}</a>
            : <span key={m.label} role="menuitem">{m.label}</span>)}
        </span> : null}</li>
      {tail.map((i, idx) => {
        const last = idx === tail.length - 1;
        return <li key={i.label}><span aria-hidden="true" className="jk-crumb-sep">›</span>
          {i.href && !last ? <a href={safeUrl(i.href)}>{i.label}</a>
            : <span aria-current={last ? "page" : undefined}>{i.label}</span>}</li>;
      })}
    </ol>
  </nav>;
}
/** Step-style breadcrumb for flows (cart → details → payment). */
export function BreadcrumbSteps({ items = [
  { label: "Cart" }, { label: "Details" }, { label: "Payment" }, { label: "Done" },
], current = 1, label = "Progress", className }: BreadcrumbVariantProps & {
  current?: number;
}) {
  return <nav className={cx("jk-breadcrumb-v jk-breadcrumb-v--steps", className)} aria-label={label}>
    <ol className="jk-crumb-steps">{items.map((i, idx) => (
      <li key={i.label} data-state={idx < current ? "done" : idx === current ? "current" : "todo"}
        aria-current={idx === current ? "step" : undefined}>
        <span className="jk-crumb-steps__dot" aria-hidden="true">
          {idx < current ? "✓" : idx + 1}</span>
        {i.href && idx !== current
          ? <a href={safeUrl(i.href)}>{i.label}</a> : <span>{i.label}</span>}
      </li>))}</ol>
  </nav>;
}
/** Back link + current page — the simple mobile pattern. */
export function BreadcrumbBack({ backLabel = "Back", backHref = "#",
  current = "Login variants", label = "Breadcrumb", className }: {
  backLabel?: string; backHref?: string; current?: string;
  label?: string; className?: string;
}) {
  return <nav className={cx("jk-breadcrumb-v jk-breadcrumb-v--back", className)} aria-label={label}>
    <a href={safeUrl(backHref)}><span aria-hidden="true">‹</span> {backLabel}</a>
    <span aria-hidden="true" className="jk-crumb-sep">/</span>
    <span aria-current="page">{current}</span>
  </nav>;
}

/** Re-export so variant users get the classic breadcrumb too. */
export { Breadcrumb };
export type { TreeNode };
export const VARIANT_CATEGORIES = [
  "animation", "login", "themes", "dashboard", "header",
  "footer", "sidebar", "navbar", "breadcrumbs",
] as const;
