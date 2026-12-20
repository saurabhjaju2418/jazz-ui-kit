import React, { useEffect, useId, useRef, useState } from "react";
import { LOCALES, t as translate, type Locale } from "./i18n";
import { JAZZ_THEMES, type JazzThemeCategory } from "./themes";
import { safeUrl } from "./security";

/* Jazz UI Kit — React + TypeScript components (60).
   Import src/tokens.css + src/components.css once in your app entry.
   RTL-safe (logical CSS), keyboard accessible, 48px targets, labels
   above fields, errors explain the fix, selected state is never
   colour alone, destructive actions separated, disabled explains why.
   Icons: pass Lucide (or any) ReactNode; sized via .jk-icon (18px/1.75). */

type DivProps = React.HTMLAttributes<HTMLDivElement>;
const cx = (...parts: Array<string | false | undefined>) =>
  parts.filter(Boolean).join(" ");

/* ---------- Layout / surfaces ---------- */
export function Scene({ className, ...props }: DivProps) {
  return <div className={cx("jk-scene", className)} {...props} />;
}
export function Container({ className, ...props }: DivProps) {
  return <div className={cx("jk-container", className)} {...props} />;
}
export function Shell({ className, ...props }: DivProps) {
  return <div className={cx("jk-shell", className)} {...props} />;
}
export interface CardProps extends Omit<DivProps, "title"> { hover?: boolean; title?: React.ReactNode }
export function Card({ hover, title, className, children, ...props }: CardProps) {
  return (
    <div className={cx("jk-card", hover && "jk-card--hover", className)} {...props}>
      {title ? <h3 className="jk-card__title">{title}</h3> : null}
      {children}
    </div>
  );
}
export function Reading({ className, ...props }: DivProps) {
  return <div className={cx("jk-reading", className)} {...props} />;
}
export function Divider({ label, className }: { label?: string; className?: string }) {
  if (label) return <div role="separator" aria-label={label}
    className={cx("jk-divider", "jk-divider--label", className)}>{label}</div>;
  return <hr className={cx("jk-divider", className)} />;
}
export function Kbd({ children }: { children: React.ReactNode }) {
  return <kbd className="jk-kbd">{children}</kbd>;
}

/* ---------- Nav / Sidebar / Dock / Hero / Footer ---------- */
export interface NavItem { label: string; href: string; current?: boolean; icon?: React.ReactNode }
export function Nav({ brand, items, label = "Primary", actions }: {
  brand: React.ReactNode; items: NavItem[]; label?: string; actions?: React.ReactNode;
}) {
  return (
    <nav className="jk-nav" aria-label={label}>
      <span className="jk-nav__brand">{brand}</span>
      <span className="jk-row">
        {items.map((i) => (
          <a key={i.href + i.label} href={safeUrl(i.href)}
            aria-current={i.current ? "page" : undefined}>{i.icon}{i.label}</a>
        ))}
      </span>
      {actions}
    </nav>
  );
}
export interface SidebarSection { label?: string; items: NavItem[] }
export function Sidebar({ sections, label = "Sidebar", children }: {
  sections?: SidebarSection[]; label?: string; children?: React.ReactNode;
}) {
  return (
    <aside className="jk-sidebar" aria-label={label}>
      {sections?.map((s, si) => (
        <React.Fragment key={si}>
          {s.label ? <div className="jk-sidebar__label">{s.label}</div> : null}
          {s.items.map((i) => (
            <a key={i.href + i.label} href={safeUrl(i.href)}
              aria-current={i.current ? "page" : undefined}>{i.icon}{i.label}</a>
          ))}
        </React.Fragment>
      ))}
      {children}
    </aside>
  );
}
export interface DockItem { label: string; href?: string; current?: boolean;
  icon?: React.ReactNode; onClick?: () => void }
export function Dock({ items, label = "Sections" }: { items: DockItem[]; label?: string }) {
  return (
    <nav className="jk-dock" aria-label={label}>
      {items.map((i) => i.href ? (
        <a key={i.label} href={safeUrl(i.href)} aria-current={i.current ? "page" : undefined}>
          {i.icon}{i.label}</a>
      ) : (
        <button key={i.label} type="button" onClick={i.onClick}
          aria-current={i.current ? "page" : undefined}>{i.icon}{i.label}</button>
      ))}
    </nav>
  );
}
export function Hero({ title, subtitle, actions, className }: {
  title: React.ReactNode; subtitle?: React.ReactNode;
  actions?: React.ReactNode; className?: string;
}) {
  return (
    <section className={cx("jk-hero", className)}>
      <h1 className="jk-hero__title">{title}</h1>
      {subtitle ? <p className="jk-hero__sub">{subtitle}</p> : null}
      {actions ? <div className="jk-row">{actions}</div> : null}
    </section>
  );
}
export function Footer({ children, className }: DivProps) {
  return <footer className={cx("jk-footer", className)}>{children}</footer>;
}

/* ---------- Buttons / pills / badges / avatar ---------- */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "primary" | "danger" | "ghost";
  size?: "sm" | "md"; block?: boolean; icon?: React.ReactNode;
  /** Why disabled — rendered as visible text + aria-describedby. */
  disabledReason?: string;
}
export function Button({ variant = "default", size = "md", block, icon,
  disabledReason, className, disabled, children, type = "button", ...props }: ButtonProps) {
  const id = useId();
  return (
    <>
      <button type={type} disabled={disabled}
        title={disabled ? disabledReason : undefined}
        aria-describedby={disabled && disabledReason ? id : undefined}
        className={cx("jk-button", variant !== "default" && `jk-button--${variant}`,
          size === "sm" && "jk-button--sm", block && "jk-button--block", className)}
        {...props}>{icon}{children}</button>
      {disabled && disabledReason
        ? <span id={id} role="note" className="jk-disabled-reason">{disabledReason}</span>
        : null}
    </>
  );
}
export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Required: icon-only buttons must have an accessible name. */
  label: string; pressed?: boolean;
}
export function IconButton({ label, pressed, className, children, type = "button",
  ...props }: IconButtonProps) {
  return <button type={type} aria-label={label} title={label} aria-pressed={pressed}
    className={cx("jk-icon-button", className)} {...props}>{children}</button>;
}
export function Pill({ pressed, className, children, onClick, ...props }:
  React.ButtonHTMLAttributes<HTMLButtonElement> & { pressed?: boolean }) {
  if (onClick) return <button type="button" aria-pressed={pressed} onClick={onClick}
    className={cx("jk-pill", className)} {...props}>{children}</button>;
  return <span className={cx("jk-pill", className)}>{children}</span>;
}
export function Badge({ tone = "default", className, children }: {
  tone?: "default" | "success" | "danger" | "warning" | "info" | "accent";
  className?: string; children: React.ReactNode;
}) {
  return <span className={cx("jk-badge", tone !== "default" && `jk-badge--${tone}`,
    className)}>{children}</span>;
}
export function Chip({ pressed, onRemove, removeLabel = "Remove", className,
  children, onClick }: {
  pressed?: boolean; onRemove?: () => void; removeLabel?: string;
  className?: string; children: React.ReactNode; onClick?: () => void;
}) {
  const inner = (<>{children}{onRemove ? (
    <button type="button" className="jk-chip__remove" aria-label={removeLabel}
      onClick={(e) => { e.stopPropagation(); onRemove(); }}>×</button>) : null}</>);
  if (onClick) return <button type="button" aria-pressed={pressed} onClick={onClick}
    className={cx("jk-chip", className)}>{inner}</button>;
  return <span className={cx("jk-chip", className)}>{inner}</span>;
}
export function Avatar({ name, src, size = "md", className }: {
  name: string; src?: string; size?: "sm" | "md" | "lg"; className?: string;
}) {
  const initials = name.trim().split(/\s+/).slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "").join("");
  return (
    <span className={cx("jk-avatar", size !== "md" && `jk-avatar--${size}`, className)}
      role="img" aria-label={name} title={name}>
      {src ? <img src={safeUrl(src,{allowDataImage:true})} alt="" /> : <span aria-hidden="true">{initials}</span>}
    </span>
  );
}
export function AvatarGroup({ people, max = 4 }: {
  people: Array<{ name: string; src?: string }>; max?: number;
}) {
  const shown = people.slice(0, max); const extra = people.length - shown.length;
  return (
    <span className="jk-avatar-group">
      {shown.map((p) => <Avatar key={p.name} {...p} />)}
      {extra > 0 ? <span className="jk-avatar" aria-label={`and ${extra} more`}>+{extra}</span> : null}
    </span>
  );
}

/* ---------- Forms ---------- */
export function Field({ label, hint, error, htmlFor, children }: {
  label: string; hint?: string; error?: string; htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="jk-field">
      <label htmlFor={htmlFor}>{label}</label>
      {children}
      {hint && !error ? <span className="jk-hint" id={`${htmlFor}-hint`}>{hint}</span> : null}
      {error ? <span className="jk-error" id={`${htmlFor}-error`} role="alert">{error}</span> : null}
    </div>
  );
}
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string; hint?: string;
  /** Error that explains the fix, e.g. "Enter a valid email like name@example.com". */
  error?: string;
}
export function Input({ label, hint, error, id, className, ...props }: InputProps) {
  const autoId = useId(); const inputId = id ?? autoId;
  return (
    <Field label={label} hint={hint} error={error} htmlFor={inputId}>
      <input id={inputId} className={cx("jk-input", className)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
        {...props} />
    </Field>
  );
}
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string; hint?: string; error?: string;
}
export function Textarea({ label, hint, error, id, className, ...props }: TextareaProps) {
  const autoId = useId(); const inputId = id ?? autoId;
  return (
    <Field label={label} hint={hint} error={error} htmlFor={inputId}>
      <textarea id={inputId} className={cx("jk-textarea", className)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
        {...props} />
    </Field>
  );
}
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string; hint?: string; error?: string;
  options: Array<{ value: string; label: string; disabled?: boolean }>;
}
export function Select({ label, hint, error, id, options, className, ...props }: SelectProps) {
  const autoId = useId(); const inputId = id ?? autoId;
  return (
    <Field label={label} hint={hint} error={error} htmlFor={inputId}>
      <select id={inputId} className={cx("jk-select", className)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
        {...props}>
        {options.map((o) => <option key={o.value} value={o.value}
          disabled={o.disabled}>{o.label}</option>)}
      </select>
    </Field>
  );
}
export function Checkbox({ label, className, ...props }:
  React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return <label className="jk-check">
    <input type="checkbox" className={cx("jk-checkbox", className)} {...props} />
    <span>{label}</span></label>;
}
export function Radio({ label, className, ...props }:
  React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return <label className="jk-check">
    <input type="radio" className={cx("jk-radio", className)} {...props} />
    <span>{label}</span></label>;
}
export function Switch({ label, className, ...props }:
  React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="jk-switch">
      <input type="checkbox" role="switch" className={className} {...props} />
      <span className="jk-switch__track" aria-hidden="true" />
      <span>{label}</span>
    </label>
  );
}
export interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string; showValue?: boolean;
}
export function Slider({ label, showValue = true, id, value, defaultValue,
  onChange, ...props }: SliderProps) {
  const autoId = useId(); const inputId = id ?? autoId;
  const [internal, setInternal] = useState(defaultValue ?? props.min ?? 0);
  const shown = value ?? internal;
  return (
    <div className="jk-field">
      <label htmlFor={inputId}>{label}
        {showValue ? <> — <output htmlFor={inputId}>{String(shown)}</output></> : null}
      </label>
      <input id={inputId} type="range" className="jk-slider"
        value={value} defaultValue={defaultValue}
        onChange={(e) => { setInternal(e.target.value); onChange?.(e); }} {...props} />
    </div>
  );
}
export function SearchInput({ label = "Search", icon, shortcut, className, ...props }:
  React.InputHTMLAttributes<HTMLInputElement> & {
    label?: string; icon?: React.ReactNode; shortcut?: string;
  }) {
  return (
    <div className={cx("jk-search", className)} role="search">
      <span className="jk-search__icon" aria-hidden="true">{icon ?? "⌕"}</span>
      <input type="search" className="jk-input" aria-label={label}
        placeholder={props.placeholder ?? label} {...props} />
      {shortcut ? <span className="jk-search__kbd"><Kbd>{shortcut}</Kbd></span> : null}
    </div>
  );
}
export function SegmentedControl<T extends string>({ options, value, onChange,
  label }: {
  options: Array<{ value: T; label: string }>; value: T;
  onChange: (v: T) => void; label: string;
}) {
  return (
    <div className="jk-segmented" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={o.value === value}
          onClick={() => onChange(o.value)}>{o.label}</button>
      ))}
    </div>
  );
}
export type Theme = "dark" | "day" | "system";
export function ThemeSwitch({ value, onChange, locale = "en" }: {
  value: Theme; onChange: (t: Theme) => void; locale?: Locale;
}) {
  return <SegmentedControl label={translate(locale, "theme")} value={value}
    onChange={onChange} options={[
      { value: "dark", label: translate(locale, "themeDark") },
      { value: "day", label: translate(locale, "themeDay") },
      { value: "system", label: translate(locale, "themeSystem") },
    ]} />;
}
export const GEMS = ["amber", "ruby", "emerald", "sapphire", "amethyst",
  "topaz", "aquamarine", "rose", "onyx", "pearl",
  "rubellite", "peridot", "tourmaline", "diamond"] as const;
export type Gem = (typeof GEMS)[number];
export function GemPicker({ value, onChange, label = "Gem theme" }: {
  value: Gem; onChange: (g: Gem) => void; label?: string;
}) {
  return (
    <div className="jk-row" role="group" aria-label={label}>
      {GEMS.map((g) => (
        <Pill key={g} pressed={g === value} onClick={() => onChange(g)}>
          {g[0]?.toUpperCase()}{g.slice(1)}</Pill>
      ))}
    </div>
  );
}
export interface ThemePickerProps {
  /** Controlled theme preset id (see JAZZ_THEMES). Omit for uncontrolled. */
  value?: string;
  defaultValue?: string;
  onChange?: (themeId: string) => void;
  /** Dark/Day/System mode — separate from the preset. Omit to hide the switch. */
  mode?: Theme;
  defaultMode?: Theme;
  onModeChange?: (mode: Theme) => void;
  locale?: Locale;
  /** Persist choice in localStorage and apply data-jk-theme on <html>. */
  persist?: boolean;
  storageKey?: string;
  modeStorageKey?: string;
  label?: string;
}
/** Drop-in theme gallery for every website: all 44 themes with preview
 *  swatches, search, category filter, localStorage persistence and a
 *  separate Dark/Day/System switch. Requires tokens.css + themes.css +
 *  components.css. One line: <ThemePicker locale="en" mode={...} /> or
 *  fully uncontrolled: <ThemePicker /> (restores the saved theme). */
export function ThemePicker({ value, defaultValue = "liquid-glass", onChange,
  mode, defaultMode, onModeChange, locale = "en", persist = true,
  storageKey = "jazz-ui-theme-preset", modeStorageKey = "jazz-ui-mode",
  label }: ThemePickerProps) {
  const [inner, setInner] = useState(defaultValue);
  const [innerMode, setInnerMode] = useState<Theme>(defaultMode ?? "system");
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<"all" | JazzThemeCategory>("all");
  const selected = value ?? inner;
  const selectedMode = mode ?? innerMode;
  const showMode = mode !== undefined || defaultMode !== undefined || onModeChange !== undefined;
  useEffect(() => {
    if (!persist || typeof window === "undefined") return;
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved && JAZZ_THEMES.some((t) => t.id === saved)) {
        if (value === undefined) setInner(saved);
        document.documentElement.dataset.jkTheme = saved;
      } else {
        document.documentElement.dataset.jkTheme = selected;
      }
      if (showMode) {
        const savedMode = window.localStorage.getItem(modeStorageKey);
        if (savedMode === "dark" || savedMode === "day" || savedMode === "system") {
          if (mode === undefined) setInnerMode(savedMode);
          document.documentElement.dataset.theme = savedMode;
        }
      }
    } catch { /* private mode: defaults stay */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const pick = (id: string) => {
    if (value === undefined) setInner(id);
    if (typeof document !== "undefined") document.documentElement.dataset.jkTheme = id;
    if (persist) { try { window.localStorage.setItem(storageKey, id); } catch { /* ignore */ } }
    onChange?.(id);
  };
  const pickMode = (m: Theme) => {
    if (mode === undefined) setInnerMode(m);
    if (typeof document !== "undefined") document.documentElement.dataset.theme = m;
    if (persist) { try { window.localStorage.setItem(modeStorageKey, m); } catch { /* ignore */ } }
    onModeChange?.(m);
  };
  const q = query.trim().toLowerCase();
  const visible = JAZZ_THEMES.filter((t) =>
    (cat === "all" || t.category === cat) &&
    (!q || t.name.toLowerCase().includes(q) || t.id.includes(q) ||
      t.description.toLowerCase().includes(q)));
  const cats: Array<{ value: "all" | JazzThemeCategory; label: string }> = [
    { value: "all", label: translate(locale, "allThemes") },
    { value: "gem", label: translate(locale, "gemThemes") },
    { value: "material", label: translate(locale, "materialThemes") },
    { value: "scene", label: translate(locale, "sceneThemes") },
  ];
  const groups = (["gem", "material", "scene"] as JazzThemeCategory[])
    .map((c) => ({ c, items: visible.filter((t) => t.category === c) }))
    .filter((g) => g.items.length > 0);
  return (
    <section className="jk-theme-picker" aria-label={label ?? translate(locale, "themePicker")}>
      <div className="jk-theme-picker__bar">
        <SearchInput label={translate(locale, "searchThemes")} value={query}
          onChange={(e) => setQuery(e.target.value)} />
        {showMode
          ? <ThemeSwitch value={selectedMode} onChange={pickMode} locale={locale} />
          : null}
      </div>
      <div className="jk-row" role="group" aria-label={translate(locale, "themePicker")}>
        {cats.map((c) => (
          <Pill key={c.value} pressed={cat === c.value} onClick={() => setCat(c.value)}>
            {c.label}</Pill>
        ))}
      </div>
      {visible.length === 0 ? (
        <EmptyState title={translate(locale, "noResults")}
          action={<Button size="sm" onClick={() => { setQuery(""); setCat("all"); }}>
            {translate(locale, "clearSearch")}</Button>} />
      ) : (
        <div className="jk-theme-gallery">
          {groups.map((g) => (
            <div key={g.c} className="jk-theme-gallery__group">
              <h3>{translate(locale,
                g.c === "gem" ? "gemThemes" : g.c === "material" ? "materialThemes" : "sceneThemes")}</h3>
              <div className="jk-theme-gallery__grid">
                {g.items.map((t) => (
                  <button key={t.id} type="button" className="jk-theme-card"
                    aria-pressed={t.id === selected} onClick={() => pick(t.id)}
                    style={{ "--jk-theme-accent": t.accent,
                      "--jk-theme-a": t.accent } as React.CSSProperties}>
                    <span className="jk-theme-card__scene" aria-hidden="true">
                      <span className="jk-theme-card__glass" />
                    </span>
                    <span className="jk-theme-card__meta">
                      <span className="jk-theme-card__dot" aria-hidden="true" />
                      <span>{t.name}</span>
                      <span className="jk-theme-card__check" aria-hidden="true">✓</span>
                    </span>
                    <span className="jk-theme-card__desc">{t.description}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
export function LanguagePicker({ value, onChange }: {
  value: Locale; onChange: (l: Locale) => void;
}) {
  /* 22 mother tongues: a labelled select, each language in its own name.
     English default; never auto-switch from device locale. */
  return <div className="jk-field">
    <label htmlFor="jk-language-picker">{translate(value, "language")}</label>
    <select id="jk-language-picker" className="jk-input" value={value}
      onChange={(e) => onChange(e.target.value as Locale)}>
      {LOCALES.map((l) => (
        <option key={l.code} value={l.code} lang={l.code} dir={l.dir}>
          {l.nativeLabel}
        </option>
      ))}
    </select>
  </div>;
}
export function FileUpload({ label, hint, accept, multiple, onFiles }: {
  label: string; hint?: string; accept?: string; multiple?: boolean;
  onFiles?: (files: FileList) => void;
}) {
  const [drag, setDrag] = useState(false);
  return (
    <label className="jk-file-upload" data-drag={drag || undefined}
      onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => { e.preventDefault(); setDrag(false);
        if (e.dataTransfer.files.length) onFiles?.(e.dataTransfer.files); }}>
      <input type="file" accept={accept} multiple={multiple}
        onChange={(e) => { if (e.target.files?.length) onFiles?.(e.target.files); }} />
      <strong>{label}</strong>
      {hint ? <span className="jk-hint">{hint}</span> : null}
    </label>
  );
}
export function Rating({ value, onChange, max = 5, label = "Rating" }: {
  value: number; onChange?: (v: number) => void; max?: number; label?: string;
}) {
  return (
    <span className="jk-rating" role={onChange ? "radiogroup" : "img"}
      aria-label={`${label}: ${value} of ${max}`}>
      {Array.from({ length: max }, (_, i) => i + 1).map((n) => onChange ? (
        <button key={n} type="button" role="radio" aria-checked={n === value}
          aria-label={`${n} of ${max}`} data-filled={n <= value || undefined}
          onClick={() => onChange(n)}>{n <= value ? "★" : "☆"}</button>
      ) : (
        <span key={n} aria-hidden="true"
          style={{ color: n <= value ? "var(--jk-accent)" : "var(--jk-text-faint)",
            fontSize: "var(--jk-text-xl)" }}>{n <= value ? "★" : "☆"}</span>
      ))}
      <span className="jk-rating__value">{value}/{max}</span>
    </span>
  );
}

/* ---------- Data display ---------- */
export interface TableColumn<T> { key: string; header: string; numeric?: boolean;
  render?: (row: T) => React.ReactNode }
export function Table<T extends Record<string, React.ReactNode>>({ caption,
  columns, rows, rowKey }: {
  caption?: string; columns: TableColumn<T>[]; rows: T[];
  rowKey?: (row: T, i: number) => string;
}) {
  return (
    <div className="jk-table-wrap">
      <table className="jk-table">
        {caption ? <caption>{caption}</caption> : null}
        <thead><tr>{columns.map((c) => (
          <th key={c.key} scope="col" data-numeric={c.numeric || undefined}>
            {c.header}</th>))}</tr></thead>
        <tbody>{rows.map((r, i) => (
          <tr key={rowKey ? rowKey(r, i) : i}>{columns.map((c) => (
            <td key={c.key} data-numeric={c.numeric || undefined}>
              {c.render ? c.render(r) : r[c.key]}</td>))}</tr>))}
        </tbody>
      </table>
    </div>
  );
}
export function Stat({ label, value, delta, deltaDir }: {
  label: string; value: React.ReactNode; delta?: string;
  deltaDir?: "up" | "down";
}) {
  return (
    <div className="jk-stat">
      <span className="jk-stat__label">{label}</span>
      <span className="jk-stat__value">{value}</span>
      {delta ? <span className="jk-stat__delta" data-dir={deltaDir}>
        {deltaDir === "up" ? "▲ " : deltaDir === "down" ? "▼ " : ""}{delta}</span> : null}
    </div>
  );
}
export function ChartBars({ data, label, height }: {
  data: Array<{ label: string; value: number; muted?: boolean }>;
  label: string; height?: number;
}) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div className="jk-chart-bars" role="img" style={height ? { height } : undefined}
      aria-label={`${label}: ${data.map((d) => `${d.label} ${d.value}`).join(", ")}`}>
      {data.map((d) => (
        <div key={d.label} className="jk-chart-bars__col" aria-hidden="true">
          <span className="jk-chart-bars__value">{d.value}</span>
          <div className="jk-chart-bars__bar" data-muted={d.muted || undefined}
            style={{ height: `${Math.max(2, (d.value / max) * 100)}%` }} />
          <span className="jk-chart-bars__label">{d.label}</span>
        </div>
      ))}
    </div>
  );
}
export function DonutChart({ value, label, centreLabel, size }: {
  /** 0-100 */ value: number; label: string; centreLabel?: string; size?: number;
}) {
  const v = Math.min(100, Math.max(0, value));
  return (
    <div className="jk-donut" role="img" aria-label={`${label}: ${v}%`}
      style={{ "--jk-donut-value": v,
        ...(size ? { "--jk-donut-size": `${size}px` } : {}) } as React.CSSProperties}>
      <span className="jk-donut__centre" aria-hidden="true">
        <span className="jk-donut__value">{v}%</span>
        {centreLabel ? <span className="jk-donut__label">{centreLabel}</span> : null}
      </span>
    </div>
  );
}
export interface ListItemData { id: string; title: React.ReactNode;
  subtitle?: React.ReactNode; leading?: React.ReactNode; trailing?: React.ReactNode }
export function List({ items, label }: { items: ListItemData[]; label?: string }) {
  return (
    <ul className="jk-list" aria-label={label}>
      {items.map((i) => (
        <li key={i.id} className="jk-list__item">{i.leading}
          <span className="jk-list__main">
            <span className="jk-list__title">{i.title}</span>
            {i.subtitle ? <span className="jk-list__sub">{i.subtitle}</span> : null}
          </span>{i.trailing}</li>
      ))}
    </ul>
  );
}
export function Timeline({ items }: {
  items: Array<{ id: string; time: string; title: React.ReactNode;
    body?: React.ReactNode }>;
}) {
  return (
    <ol className="jk-timeline">
      {items.map((i) => (
        <li key={i.id} className="jk-timeline__item">
          <span className="jk-timeline__dot" aria-hidden="true" />
          <div className="jk-timeline__time">{i.time}</div>
          <div><strong>{i.title}</strong></div>
          {i.body ? <div className="jk-muted">{i.body}</div> : null}
        </li>
      ))}
    </ol>
  );
}
export function KanbanCard({ title, children, footer }: {
  title: React.ReactNode; children?: React.ReactNode; footer?: React.ReactNode;
}) {
  return <article className="jk-kanban-card"><strong>{title}</strong>
    {children}{footer}</article>;
}
export function KanbanColumn({ title, count, children }: {
  title: string; count?: number; children: React.ReactNode;
}) {
  return (
    <section className="jk-kanban-col" aria-label={title}>
      <div className="jk-kanban-col__head"><span>{title}</span>
        {count !== undefined ? <Badge>{count}</Badge> : null}</div>
      {children}
    </section>
  );
}
export function KanbanBoard({ children, label = "Board" }: {
  children: React.ReactNode; label?: string;
}) {
  return <div className="jk-kanban" role="region" aria-label={label}>{children}</div>;
}
export function PricingCard({ name, price, period, features, featured,
  featuredLabel = "Most popular", action }: {
  name: string; price: string; period?: string; features: string[];
  featured?: boolean; featuredLabel?: string; action?: React.ReactNode;
}) {
  return (
    <article className="jk-pricing" data-featured={featured || undefined}>
      <div className="jk-row"><span className="jk-pricing__name">{name}</span>
        {featured ? <Badge tone="accent">{featuredLabel}</Badge> : null}</div>
      <div><span className="jk-pricing__price">{price}</span>
        {period ? <span className="jk-pricing__period"> {period}</span> : null}</div>
      <ul className="jk-pricing__features">
        {features.map((f) => <li key={f}><span aria-hidden="true">✓</span>{f}</li>)}
      </ul>
      {action}
    </article>
  );
}
export function CalendarChip({ day, date, pressed, onClick, label }: {
  day: string; date: string | number; pressed?: boolean;
  onClick?: () => void; label?: string;
}) {
  return (
    <button type="button" className="jk-calendar-chip" aria-pressed={pressed}
      aria-label={label ?? `${day} ${date}`} onClick={onClick}>
      <span className="jk-calendar-chip__day">{day}</span>
      <span className="jk-calendar-chip__date">{date}</span>
    </button>
  );
}

/* ---------- Navigation aids ---------- */
export function Breadcrumb({ items, label = "Breadcrumb" }: {
  items: Array<{ label: string; href?: string }>; label?: string;
}) {
  return (
    <nav aria-label={label}><ol className="jk-breadcrumb">
      {items.map((i, idx) => {
        const last = idx === items.length - 1;
        return (
          <li key={i.label} className="jk-row" style={{ gap: "var(--jk-space-2)" }}>
            {idx > 0 ? <span className="jk-breadcrumb__sep" aria-hidden="true">›</span> : null}
            {i.href && !last
              ? <a href={safeUrl(i.href)}>{i.label}</a>
              : <span aria-current={last ? "page" : undefined}>{i.label}</span>}
          </li>
        );
      })}
    </ol></nav>
  );
}
export function Pagination({ page, totalPages, onPage, label = "Pagination" }: {
  page: number; totalPages: number; onPage: (p: number) => void; label?: string;
}) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
    .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1);
  const withGaps: Array<number | "gap"> = [];
  pages.forEach((p, i) => {
    if (i > 0 && p - (pages[i - 1] ?? 0) > 1) withGaps.push("gap");
    withGaps.push(p);
  });
  return (
    <nav aria-label={label}><ul className="jk-pagination">
      <li><button type="button" disabled={page <= 1} aria-label="Previous page"
        onClick={() => onPage(page - 1)}>‹</button></li>
      {withGaps.map((p, i) => p === "gap"
        ? <li key={`gap-${i}`} aria-hidden="true">…</li>
        : <li key={p}><button type="button" aria-label={`Page ${p}`}
            aria-current={p === page ? "page" : undefined}
            onClick={() => onPage(p)}>{p}</button></li>)}
      <li><button type="button" disabled={page >= totalPages} aria-label="Next page"
        onClick={() => onPage(page + 1)}>›</button></li>
    </ul></nav>
  );
}
export function Stepper({ steps, current, label = "Progress" }: {
  steps: string[]; /** 0-based */ current: number; label?: string;
}) {
  return (
    <ol className="jk-stepper" aria-label={label}>
      {steps.map((s, i) => (
        <li key={s} aria-current={i === current ? "step" : undefined}
          data-done={i < current || undefined}>
          {i > 0 ? <span className="jk-stepper__bar" aria-hidden="true" /> : null}
          <span className="jk-stepper__dot" aria-hidden="true">
            {i < current ? "✓" : i + 1}</span>
          <span>{s}{i < current ? <span className="jk-sr-only"> (completed)</span> : null}</span>
        </li>
      ))}
    </ol>
  );
}
export function Tabs({ tabs, value, onChange, label = "Tabs" }: {
  tabs: Array<{ id: string; label: string; content: React.ReactNode }>;
  value: string; onChange: (id: string) => void; label?: string;
}) {
  const base = useId();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const onKey = (e: React.KeyboardEvent, idx: number) => {
    const dir = document.dir === "rtl" ? -1 : 1;
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (idx + dir + tabs.length) % tabs.length;
    if (e.key === "ArrowLeft") next = (idx - dir + tabs.length) % tabs.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = tabs.length - 1;
    if (next !== null) { e.preventDefault();
      const tab = tabs[next]; if (tab) { onChange(tab.id); refs.current[next]?.focus(); } }
  };
  const active = tabs.find((t) => t.id === value) ?? tabs[0];
  return (
    <div>
      <div className="jk-tabs" role="tablist" aria-label={label}>
        {tabs.map((t, i) => (
          <button key={t.id} type="button" role="tab" id={`${base}-tab-${t.id}`}
            ref={(el) => { refs.current[i] = el; }}
            aria-selected={t.id === value} aria-controls={`${base}-panel-${t.id}`}
            tabIndex={t.id === value ? 0 : -1}
            onClick={() => onChange(t.id)} onKeyDown={(e) => onKey(e, i)}>
            {t.label}</button>
        ))}
      </div>
      {active ? <div role="tabpanel" id={`${base}-panel-${active.id}`}
        aria-labelledby={`${base}-tab-${active.id}`} className="jk-tabpanel">
        {active.content}</div> : null}
    </div>
  );
}
export function Accordion({ items, allowMultiple = false }: {
  items: Array<{ id: string; title: string; content: React.ReactNode }>;
  allowMultiple?: boolean;
}) {
  const [open, setOpen] = useState<string[]>([]);
  const base = useId();
  const toggle = (id: string) => setOpen((prev) => prev.includes(id)
    ? prev.filter((x) => x !== id)
    : allowMultiple ? [...prev, id] : [id]);
  return (
    <div className="jk-accordion">
      {items.map((i) => {
        const expanded = open.includes(i.id);
        return (
          <div key={i.id} className="jk-accordion__item">
            <h3 style={{ margin: 0 }}>
              <button type="button" className="jk-accordion__button"
                id={`${base}-btn-${i.id}`} aria-expanded={expanded}
                aria-controls={`${base}-panel-${i.id}`}
                onClick={() => toggle(i.id)}>
                <span>{i.title}</span>
                <span className="jk-accordion__chevron" aria-hidden="true">⌄</span>
              </button>
            </h3>
            {expanded ? <div id={`${base}-panel-${i.id}`} role="region"
              aria-labelledby={`${base}-btn-${i.id}`}
              className="jk-accordion__panel">{i.content}</div> : null}
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Overlays / feedback ---------- */
function useEscape(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); prev?.focus?.(); };
  }, [open, onClose]);
}
export interface ModalProps { open: boolean; title: string; onClose: () => void;
  children: React.ReactNode; actions?: React.ReactNode }
export function Modal({ open, title, onClose, children, actions }: ModalProps) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useEscape(open, onClose);
  useEffect(() => { if (open)
    ref.current?.querySelector<HTMLElement>("button, [href], input, [tabindex]")?.focus();
  }, [open]);
  if (!open) return null;
  return (
    <div className="jk-modal-backdrop"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div ref={ref} className="jk-modal jk-rise" role="dialog" aria-modal="true"
        aria-labelledby={titleId}>
        <h2 id={titleId} className="jk-modal__title">{title}</h2>
        {children}
        {actions ? <div className="jk-modal__actions">{actions}</div> : null}
      </div>
    </div>
  );
}
export function Drawer({ open, title, onClose, side = "end", children }: {
  open: boolean; title: string; onClose: () => void;
  side?: "start" | "end"; children: React.ReactNode;
}) {
  const titleId = useId();
  const ref = useRef<HTMLElement>(null);
  useEscape(open, onClose);
  useEffect(() => { if (open)
    ref.current?.querySelector<HTMLElement>("button, [href], input, [tabindex]")?.focus();
  }, [open]);
  if (!open) return null;
  return (
    <>
      <div className="jk-drawer-backdrop" onClick={onClose} aria-hidden="true" />
      <aside ref={ref} role="dialog" aria-modal="true" aria-labelledby={titleId}
        className={cx("jk-drawer", "jk-slide-in", side === "start" && "jk-drawer--start")}>
        <div className="jk-row" style={{ justifyContent: "space-between" }}>
          <h2 id={titleId} className="jk-modal__title">{title}</h2>
          <IconButton label="Close" onClick={onClose}>×</IconButton>
        </div>
        {children}
      </aside>
    </>
  );
}
export function Toast({ message, action, onDismiss, dismissLabel = "Dismiss" }: {
  message: string; action?: React.ReactNode;
  onDismiss?: () => void; dismissLabel?: string;
}) {
  return (
    <div className="jk-toast jk-rise" role="status" aria-live="polite">
      <span>{message}</span>{action}
      {onDismiss ? <IconButton label={dismissLabel} onClick={onDismiss}>×</IconButton> : null}
    </div>
  );
}
export function Alert({ tone = "info", title, icon, children }: {
  tone?: "info" | "success" | "danger" | "warning"; title?: string;
  icon?: React.ReactNode; children: React.ReactNode;
}) {
  return (
    <div className={cx("jk-alert", tone !== "info" && `jk-alert--${tone}`)}
      role={tone === "danger" ? "alert" : "status"}>
      {icon ? <span aria-hidden="true">{icon}</span> : null}
      <div>{title ? <div className="jk-alert__title">{title}</div> : null}
        <div>{children}</div></div>
    </div>
  );
}
export function Progress({ value, max = 100, label, tone }: {
  value: number; max?: number; label: string;
  tone?: "success" | "danger";
}) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className="jk-field">
      <span className="jk-row" style={{ justifyContent: "space-between" }}>
        <span className="jk-label">{label}</span>
        <span className="jk-muted">{Math.round(pct)}%</span></span>
      <div className={cx("jk-progress", tone && `jk-progress--${tone}`)}
        role="progressbar" aria-label={label} aria-valuenow={value}
        aria-valuemin={0} aria-valuemax={max}>
        <div className="jk-progress__fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
export function Skeleton({ width, height = 16, className }: {
  width?: string | number; height?: string | number; className?: string;
}) {
  return <div className={cx("jk-skeleton", className)} aria-hidden="true"
    style={{ width: width ?? "100%", height }} />;
}
export function Spinner({ label = "Loading" }: { label?: string }) {
  return <span className="jk-row" role="status" aria-label={label}>
    <span className="jk-spinner" aria-hidden="true" />
    <span className="jk-sr-only">{label}</span></span>;
}
export function EmptyState({ title, body, action, icon }: {
  title: string; body?: string; action?: React.ReactNode; icon?: React.ReactNode;
}) {
  return (
    <div className="jk-empty">
      {icon ? <span aria-hidden="true">{icon}</span> : null}
      <div className="jk-empty__title">{title}</div>
      {body ? <p>{body}</p> : null}
      {action}
    </div>
  );
}
export function Tooltip({ label, children }: {
  label: string; children: React.ReactNode;
}) {
  const [show, setShow] = useState(false);
  const id = useId();
  return (
    <span className="jk-tooltip-wrap"
      onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)} onBlur={() => setShow(false)}>
      <span aria-describedby={show ? id : undefined}>{children}</span>
      {show ? <span role="tooltip" id={id} className="jk-tooltip">{label}</span> : null}
    </span>
  );
}
export function Popover({ trigger, children, label }: {
  trigger: React.ReactNode; children: React.ReactNode; label: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEscape(open, () => setOpen(false));
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);
  return (
    <span ref={ref} style={{ position: "relative", display: "inline-flex" }}>
      <span onClick={() => setOpen((v) => !v)} aria-haspopup="dialog"
        aria-expanded={open} role="button" tabIndex={0}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ")
          { e.preventDefault(); setOpen((v) => !v); } }}>{trigger}</span>
      {open ? <div role="dialog" aria-label={label} className="jk-popover jk-rise"
        style={{ top: "calc(100% + 8px)", insetInlineStart: 0 }}>{children}</div> : null}
    </span>
  );
}
export interface MenuItemData { label: string; icon?: React.ReactNode;
  danger?: boolean; href?: string; onClick?: () => void }
export function Menu({ trigger, items, label = "Menu" }: {
  trigger: React.ReactNode; items: Array<MenuItemData | "separator">; label?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEscape(open, () => setOpen(false));
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);
  return (
    <span ref={ref} style={{ position: "relative", display: "inline-flex" }}>
      <span onClick={() => setOpen((v) => !v)} aria-haspopup="menu"
        aria-expanded={open} role="button" tabIndex={0}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ")
          { e.preventDefault(); setOpen((v) => !v); } }}>{trigger}</span>
      {open ? (
        <div role="menu" aria-label={label} className="jk-menu jk-rise"
          style={{ top: "calc(100% + 8px)", insetInlineStart: 0 }}>
          {items.map((i, idx) => i === "separator"
            ? <div key={idx} className="jk-menu__sep" role="separator" />
            : i.href
              ? <a key={i.label} role="menuitem" href={safeUrl(i.href)}
                  data-danger={i.danger || undefined}
                  onClick={() => setOpen(false)}>{i.icon}{i.label}</a>
              : <button key={i.label} type="button" role="menuitem"
                  data-danger={i.danger || undefined}
                  onClick={() => { setOpen(false); i.onClick?.(); }}>
                  {i.icon}{i.label}</button>)}
        </div>
      ) : null}
    </span>
  );
}
export interface CommandItemData { id: string; label: string; hint?: string;
  icon?: React.ReactNode; onSelect: () => void }
export function CommandPalette({ open, onClose, items,
  placeholder = "Type a command or search…", emptyText = "No results found" }: {
  open: boolean; onClose: () => void; items: CommandItemData[];
  placeholder?: string; emptyText?: string;
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listId = useId();
  useEscape(open, onClose);
  useEffect(() => { if (open) { setQuery(""); setActive(0); } }, [open]);
  if (!open) return null;
  const filtered = items.filter((i) =>
    i.label.toLowerCase().includes(query.trim().toLowerCase()));
  const choose = (i: CommandItemData | undefined) => {
    if (!i) return; onClose(); i.onSelect();
  };
  return (
    <div className="jk-command-backdrop"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="jk-command jk-rise" role="dialog" aria-modal="true"
        aria-label={placeholder}>
        <input autoFocus className="jk-command__input" value={query}
          placeholder={placeholder} aria-label={placeholder}
          role="combobox" aria-expanded="true" aria-controls={listId}
          aria-activedescendant={filtered[active] ? `${listId}-${filtered[active].id}` : undefined}
          onChange={(e) => { setQuery(e.target.value); setActive(0); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault();
              setActive((a) => Math.min(a + 1, filtered.length - 1)); }
            if (e.key === "ArrowUp") { e.preventDefault();
              setActive((a) => Math.max(a - 1, 0)); }
            if (e.key === "Enter") choose(filtered[active]);
          }} />
        <ul className="jk-command__list" role="listbox" id={listId}>
          {filtered.length === 0
            ? <li className="jk-command__item" aria-disabled="true">{emptyText}</li>
            : filtered.map((i, idx) => (
              <li key={i.id} id={`${listId}-${i.id}`} role="option"
                aria-selected={idx === active} className="jk-command__item"
                onMouseEnter={() => setActive(idx)}
                onClick={() => choose(i)}>
                {i.icon}<span>{i.label}</span>
                {i.hint ? <span className="jk-command__hint">{i.hint}</span> : null}
              </li>))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- liquid-glass-ui compatibility aliases ---------- */
export const GlassShell = Shell;
export const GlassCard = Card;
export const GlassNav = Nav;
export const GlassDock = Dock;
export const GlassButton = Button;
export const GlassPill = Pill;
export const GlassInput = Input;
export const GlassModal = Modal;
export const GlassToast = Toast;
export type GlassCardProps = CardProps;
export type GlassNavItem = NavItem;
export type GlassDockItem = DockItem;
export type GlassButtonProps = ButtonProps;
export type GlassInputProps = InputProps;
export type GlassModalProps = ModalProps;

/* =====================================================================
   Expansion pack (+48): navigation aids, richer inputs, data views,
   media, forms and page furniture. Same rules as above: 48px targets,
   labels above fields, errors explain the fix, selected state is never
   colour alone, RTL logical CSS, no looping animation (Marquee pauses
   on hover/focus and is static under reduced motion), no emoji icons.
   ===================================================================== */

const clampNum = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));
export interface OptionData { value: string; label: string; disabled?: boolean }
export interface FieldError { fieldId?: string; message: string }

/* ---------- SkipLink / TextLink / ButtonGroup ---------- */
export function SkipLink({ href = "#main", children = "Skip to main content" }: {
  href?: string; children?: React.ReactNode;
}) {
  return <a className="jk-skip-link" href={safeUrl(href)}>{children}</a>;
}
export interface TextLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Adds rel=noopener noreferrer + a visible "(opens in new tab)" note. */
  external?: boolean; current?: boolean;
}
export function TextLink({ external, current, className, children,
  target, rel, href, ...props }: TextLinkProps) {
  return (
    <a className={cx("jk-text-link", className)} href={safeUrl(href)}
      target={external ? "_blank" : target}
      rel={external || target === "_blank" ? "noopener noreferrer" : rel}
      aria-current={current ? "page" : undefined} {...props}>
      {children}
      {external ? <><span aria-hidden="true"> ↗</span>
        <span className="jk-sr-only"> (opens in new tab)</span></> : null}
    </a>
  );
}
export function ButtonGroup({ label, orientation = "horizontal", attached,
  className, children }: {
  label: string; orientation?: "horizontal" | "vertical"; attached?: boolean;
  className?: string; children: React.ReactNode;
}) {
  return (
    <div role="group" aria-label={label}
      className={cx("jk-button-group",
        orientation === "vertical" && "jk-button-group--vertical",
        attached && "jk-button-group--attached", className)}>{children}</div>
  );
}

/* ---------- PasswordInput / OtpInput / DateInput / TimeInput ---------- */
export interface PasswordInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string; hint?: string; error?: string; showStrength?: boolean;
  showLabel?: string; hideLabel?: string;
}
export function PasswordInput({ label, hint, error, id, className,
  showStrength, showLabel = "Show password", hideLabel = "Hide password",
  value, defaultValue, onChange, ...props }: PasswordInputProps) {
  const autoId = useId(); const inputId = id ?? autoId;
  const [visible, setVisible] = useState(false);
  const [internal, setInternal] = useState(String(defaultValue ?? ""));
  const current = value !== undefined ? String(value) : internal;
  const score = [current.length >= 8, /[a-z]/.test(current) && /[A-Z]/.test(current),
    /\d/.test(current), /[^A-Za-z0-9]/.test(current), current.length >= 12]
    .filter(Boolean).length;
  const strengthText = ["Very weak", "Weak", "Fair", "Good", "Strong", "Excellent"][score];
  return (
    <Field label={label} hint={hint} error={error} htmlFor={inputId}>
      <span className="jk-password">
        <input id={inputId} type={visible ? "text" : "password"}
          className={cx("jk-input", className)} value={value}
          defaultValue={defaultValue}
          autoComplete={props.autoComplete ?? "current-password"}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${inputId}-error`
            : hint ? `${inputId}-hint` : undefined}
          onChange={(e) => { setInternal(e.target.value); onChange?.(e); }}
          {...props} />
        <button type="button" className="jk-password__toggle"
          aria-pressed={visible} aria-controls={inputId}
          onClick={() => setVisible((v) => !v)}>
          {visible ? hideLabel : showLabel}</button>
      </span>
      {showStrength && current ? (
        <span className="jk-password__strength">
          <span className="jk-password__meter" role="meter"
            aria-label={`Password strength: ${strengthText}`}
            aria-valuemin={0} aria-valuemax={5} aria-valuenow={score}>
            <span style={{ width: `${score * 20}%` }} /></span>
          <span>{strengthText}</span>
        </span>) : null}
    </Field>
  );
}
export function OtpInput({ label, length = 6, value, defaultValue = "",
  onChange, onComplete, hint, error, name, autoComplete = "one-time-code" }: {
  label: string; length?: number; value?: string; defaultValue?: string;
  onChange?: (v: string) => void; onComplete?: (v: string) => void;
  hint?: string; error?: string; name?: string; autoComplete?: string;
}) {
  const base = useId();
  const [internal, setInternal] = useState(defaultValue.replace(/\D/g, "").slice(0, length));
  const code = (value ?? internal).replace(/\D/g, "").slice(0, length);
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const commit = (next: string, focusIdx?: number) => {
    const clean = next.replace(/\D/g, "").slice(0, length);
    if (value === undefined) setInternal(clean);
    onChange?.(clean);
    if (clean.length === length) onComplete?.(clean);
    if (focusIdx !== undefined)
      refs.current[clampNum(focusIdx, 0, length - 1)]?.focus();
  };
  return (
    <div className="jk-field">
      <span className="jk-label" id={`${base}-label`}>{label}</span>
      <div className="jk-otp" role="group" aria-labelledby={`${base}-label`}
        aria-describedby={error ? `${base}-error` : hint ? `${base}-hint` : undefined}>
        {Array.from({ length }, (_, i) => (
          <input key={i} ref={(el) => { refs.current[i] = el; }}
            className="jk-input jk-otp__cell" inputMode="numeric"
            autoComplete={i === 0 ? autoComplete : "off"}
            aria-label={`${label}, digit ${i + 1} of ${length}`}
            aria-invalid={error ? true : undefined}
            value={code[i] ?? ""} maxLength={1}
            onFocus={(e) => e.target.select()}
            onChange={(e) => {
              const digit = e.target.value.replace(/\D/g, "").slice(-1);
              const chars = code.padEnd(length, " ").split("");
              chars[i] = digit || " ";
              commit(chars.join("").replace(/ /g, ""), digit ? i + 1 : i);
            }}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !code[i] && i > 0) {
                e.preventDefault();
                commit(code.slice(0, i - 1) + code.slice(i), i - 1);
              }
              if (e.key === "ArrowLeft") { e.preventDefault(); refs.current[i - 1]?.focus(); }
              if (e.key === "ArrowRight") { e.preventDefault(); refs.current[i + 1]?.focus(); }
            }}
            onPaste={(e) => {
              e.preventDefault();
              const pasted = e.clipboardData.getData("text").replace(/\D/g, "");
              if (pasted) commit(pasted, Math.min(pasted.length, length - 1));
            }} />
        ))}
      </div>
      {name ? <input type="hidden" name={name} value={code} /> : null}
      {hint && !error ? <span className="jk-hint" id={`${base}-hint`}>{hint}</span> : null}
      {error ? <span className="jk-error" id={`${base}-error`} role="alert">{error}</span> : null}
    </div>
  );
}
export function DateInput({ label, hint, error, ...props }: InputProps) {
  return <Input label={label} hint={hint} error={error} type="date"
    className="jk-date-input" {...props} />;
}
export function TimeInput({ label, hint, error, ...props }: InputProps) {
  return <Input label={label} hint={hint} error={error} type="time"
    className="jk-time-input" {...props} />;
}

/* ---------- QuantityStepper / ValidationSummary ---------- */
export function QuantityStepper({ label, value, defaultValue = 1, min = 0,
  max = 999, step = 1, onChange, hint, error, disabled, name }: {
  label: string; value?: number; defaultValue?: number; min?: number;
  max?: number; step?: number; onChange?: (v: number) => void;
  hint?: string; error?: string; disabled?: boolean; name?: string;
}) {
  const autoId = useId();
  const [internal, setInternal] = useState(clampNum(defaultValue, min, max));
  const current = clampNum(value ?? internal, min, max);
  const set = (v: number) => {
    const next = clampNum(Math.round(v / step) * step, min, max);
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };
  return (
    <Field label={label} hint={hint} error={error} htmlFor={autoId}>
      <span className="jk-quantity">
        <button type="button" aria-label={`Decrease ${label}`}
          disabled={disabled || current <= min}
          title={current <= min ? `Minimum is ${min}` : undefined}
          onClick={() => set(current - step)}>−</button>
        <input id={autoId} name={name} type="number" inputMode="numeric"
          className="jk-input jk-quantity__input" value={current}
          min={min} max={max} step={step} disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${autoId}-error`
            : hint ? `${autoId}-hint` : undefined}
          onChange={(e) => { const n = Number(e.target.value);
            if (Number.isFinite(n)) set(n); }} />
        <button type="button" aria-label={`Increase ${label}`}
          disabled={disabled || current >= max}
          title={current >= max ? `Maximum is ${max}` : undefined}
          onClick={() => set(current + step)}>+</button>
      </span>
    </Field>
  );
}
export function ValidationSummary({ errors, title, id }: {
  errors: FieldError[]; title?: string; id?: string;
}) {
  if (errors.length === 0) return null;
  return (
    <div className="jk-validation-summary" role="alert" id={id} tabIndex={-1}>
      <p className="jk-validation-summary__title">
        {title ?? `Please fix ${errors.length} ${errors.length === 1 ? "problem" : "problems"}:`}
      </p>
      <ul>
        {errors.map((e, i) => (
          <li key={`${e.fieldId ?? ""}-${i}`}>
            {e.fieldId
              ? <a href={safeUrl(`#${encodeURIComponent(e.fieldId)}`)}
                  onClick={(ev) => { ev.preventDefault();
                    document.getElementById(e.fieldId ?? "")?.focus(); }}>
                  {e.message}</a>
              : e.message}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Carousel (no autoplay) ---------- */
export interface CarouselSlide { id: string; content: React.ReactNode; label?: string }
export function Carousel({ slides, label, index, defaultIndex = 0,
  onIndexChange, loop = false }: {
  slides: CarouselSlide[]; label: string; index?: number;
  defaultIndex?: number; onIndexChange?: (i: number) => void; loop?: boolean;
}) {
  const [internal, setInternal] = useState(defaultIndex);
  const current = slides.length
    ? clampNum(index ?? internal, 0, slides.length - 1) : 0;
  const go = (i: number) => {
    if (!slides.length) return;
    const next = loop
      ? ((i % slides.length) + slides.length) % slides.length
      : clampNum(i, 0, slides.length - 1);
    if (index === undefined) setInternal(next);
    onIndexChange?.(next);
  };
  const slide = slides[current];
  return (
    <section className="jk-carousel" aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={(e) => {
        const rtl = document.dir === "rtl";
        if (e.key === "ArrowRight") { e.preventDefault(); go(current + (rtl ? -1 : 1)); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(current + (rtl ? 1 : -1)); }
      }}>
      <div className="jk-carousel__viewport">
        {slide ? (
          <div key={slide.id} role="group" aria-roledescription="slide"
            aria-label={slide.label ?? `${current + 1} of ${slides.length}`}
            className="jk-carousel__slide">{slide.content}</div>
        ) : <p className="jk-muted">No slides yet. Add slides to show them here.</p>}
      </div>
      <div className="jk-carousel__controls">
        <button type="button" className="jk-icon-button" aria-label="Previous slide"
          disabled={!loop && current <= 0} onClick={() => go(current - 1)}>‹</button>
        <span className="jk-carousel__dots">
          {slides.map((s, i) => (
            <button key={s.id} type="button" className="jk-carousel__dot"
              aria-label={`Go to slide ${i + 1} of ${slides.length}`}
              aria-current={i === current ? "true" : undefined}
              onClick={() => go(i)}>
              <span aria-hidden="true">{i === current ? "●" : "○"}</span>
            </button>
          ))}
        </span>
        <span className="jk-muted" aria-live="polite">
          {slides.length ? `${current + 1} / ${slides.length}` : "0 / 0"}</span>
        <button type="button" className="jk-icon-button" aria-label="Next slide"
          disabled={!loop && current >= slides.length - 1}
          onClick={() => go(current + 1)}>›</button>
      </div>
    </section>
  );
}

/* ---------- Calendar (month grid picker) ---------- */
const isoDay = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parseDay = (v: string | Date | undefined): Date | null => {
  if (!v) return null;
  if (v instanceof Date) return Number.isNaN(v.getTime()) ? null : v;
  const d = new Date(`${v.slice(0, 10)}T00:00:00`);
  return Number.isNaN(d.getTime()) ? null : d;
};
export function Calendar({ label = "Calendar", value, defaultValue, onChange,
  min, max, locale, weekStartsOn = 1 }: {
  label?: string; /** ISO yyyy-mm-dd */ value?: string; defaultValue?: string;
  onChange?: (iso: string) => void; min?: string; max?: string;
  locale?: string; /** 0 = Sunday … 6 = Saturday */ weekStartsOn?: number;
}) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const [internal, setInternal] = useState<string | undefined>(defaultValue);
  const selected = value ?? internal;
  const start = parseDay(selected) ?? today;
  const [view, setView] = useState(
    () => new Date(start.getFullYear(), start.getMonth(), 1));
  const year = view.getFullYear(); const month = view.getMonth();
  const firstDow = (new Date(year, month, 1).getDay() - weekStartsOn + 7) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthName = new Intl.DateTimeFormat(locale,
    { month: "long", year: "numeric" }).format(view);
  const weekdays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(2024, 0, 7 + ((weekStartsOn + i) % 7)); // a Sunday + offset
    return new Intl.DateTimeFormat(locale, { weekday: "short" }).format(d);
  });
  const minD = parseDay(min); const maxD = parseDay(max);
  const pick = (d: Date) => {
    const iso = isoDay(d);
    if (value === undefined) setInternal(iso);
    onChange?.(iso);
  };
  return (
    <div className="jk-calendar" role="group" aria-label={label}>
      <div className="jk-calendar__head">
        <button type="button" className="jk-icon-button"
          aria-label="Previous month"
          onClick={() => setView(new Date(year, month - 1, 1))}>‹</button>
        <span className="jk-calendar__month" aria-live="polite">{monthName}</span>
        <button type="button" className="jk-icon-button" aria-label="Next month"
          onClick={() => setView(new Date(year, month + 1, 1))}>›</button>
      </div>
      <div className="jk-calendar__grid" role="grid" aria-label={monthName}>
        {weekdays.map((w) => (
          <span key={w} role="columnheader" className="jk-calendar__weekday">{w}</span>
        ))}
        {Array.from({ length: firstDow }, (_, i) => (
          <span key={`blank-${i}`} aria-hidden="true" />
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const d = new Date(year, month, i + 1);
          const iso = isoDay(d);
          const isSelected = iso === selected;
          const isToday = iso === isoDay(today);
          const disabled = Boolean((minD && d < minD) || (maxD && d > maxD));
          const full = new Intl.DateTimeFormat(locale,
            { weekday: "long", day: "numeric", month: "long", year: "numeric" })
            .format(d);
          return (
            <button key={iso} type="button" role="gridcell"
              className="jk-calendar__day" disabled={disabled}
              aria-pressed={isSelected}
              aria-current={isToday ? "date" : undefined}
              aria-label={`${full}${isToday ? ", today" : ""}${isSelected ? ", selected" : ""}`}
              onClick={() => pick(d)}>
              <span>{i + 1}</span>
              {isSelected ? <span aria-hidden="true" className="jk-calendar__mark">✓</span> : null}
              {isToday && !isSelected
                ? <span aria-hidden="true" className="jk-calendar__today-dot" /> : null}
            </button>
          );
        })}
      </div>
      <p className="jk-hint">
        {selected ? `Selected: ${selected}` : "No date selected yet. Choose a day."}
      </p>
    </div>
  );
}

/* ---------- DataGrid: sort + search + filters + pagination + export ----------
   User-ready table: column sort (asc/desc/none, aria-sort), global search,
   per-column text/select filters, pagination + page size, row selection,
   column visibility, CSV export (formula-injection safe), loading/empty
   states, sticky header, mobile scroll or card mode. All labels overridable
   for i18n. Backward compatible: old props keep working. */
export interface DataGridColumn<T> {
  key: string; header: string; sortable?: boolean; numeric?: boolean;
  render: (row: T) => React.ReactNode;
  sortValue?: (row: T) => string | number;
  /** true = text filter, "select" = dropdown of unique values */
  filter?: boolean | "select";
  searchValue?: (row: T) => string | number;
  filterValue?: (row: T) => string | number;
  exportValue?: (row: T) => string | number;
  hideable?: boolean;
}
export interface DataGridLabels {
  search?: string; searchPlaceholder?: string; columns?: string;
  exportCsv?: string; clearFilters?: string; previous?: string; next?: string;
  page?: string; of?: string; rowsPerPage?: string; selected?: string;
  results?: string; noResults?: string; loading?: string;
  selectAll?: string; deselectAll?: string; selectRow?: string;
  sortBy?: string; all?: string; filterBy?: string;
}
const gridCellText = <T,>(c: DataGridColumn<T>, r: T): string => {
  const v = c.searchValue?.(r) ?? c.filterValue?.(r) ?? c.sortValue?.(r)
    ?? (r as Record<string, unknown>)[c.key];
  return v == null ? "" : String(v);
};
export function dataGridToCsv<T>(columns: Array<DataGridColumn<T>>, rows: T[]): string {
  const esc = (v: string) => {
    const safe = /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
    return '"' + safe.replace(/"/g, '""') + '"';
  };
  const head = columns.map((c) => esc(c.header)).join(",");
  const body = rows.map((r) => columns.map((c) =>
    esc(String(c.exportValue?.(r) ?? gridCellText(c, r)))).join(","));
  return [head, ...body].join("\r\n");
}
export function DataGrid<T extends { id: string }>({
  caption, columns, rows, selectedIds, defaultSelectedIds = [],
  onSelectionChange, rowLabel,
  emptyText = "No rows yet. Rows you add will appear here.",
  searchable = false, searchPlaceholder, defaultSearch = "", onSearchChange,
  columnFilters = false, pageSize: pageSizeProp, pageSizeOptions = [5, 10, 25, 50],
  columnVisibility = false, exportCsv = false, loading = false,
  stickyHeader = false, mobileMode = "scroll", selectable = true, labels = {},
}: {
  caption: string; columns: Array<DataGridColumn<T>>; rows: T[];
  selectedIds?: string[]; defaultSelectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  rowLabel?: (row: T) => string; emptyText?: string;
  searchable?: boolean; searchPlaceholder?: string; defaultSearch?: string;
  onSearchChange?: (q: string) => void;
  columnFilters?: boolean;
  /** rows per page; omit/0 = show all (no pagination) */
  pageSize?: number; pageSizeOptions?: number[];
  columnVisibility?: boolean;
  /** true = "export.csv", or pass a filename */
  exportCsv?: boolean | string;
  loading?: boolean; stickyHeader?: boolean;
  mobileMode?: "scroll" | "cards"; selectable?: boolean;
  labels?: DataGridLabels;
}) {
  const L = {
    search: "Search table", searchPlaceholder: "Search…", columns: "Columns",
    exportCsv: "Export CSV", clearFilters: "Clear search & filters",
    previous: "Previous", next: "Next", page: "Page", of: "of",
    rowsPerPage: "Rows per page", selected: "selected", results: "results",
    noResults: "No rows match your search or filters.",
    loading: "Loading rows…", selectAll: "Select all rows on this page",
    deselectAll: "Deselect all rows on this page", selectRow: "Select row",
    sortBy: "Sort by", all: "All", filterBy: "Filter by", ...labels,
  };
  const [sort, setSort] = useState<{ key: string; dir: 1 | -1 } | null>(null);
  const [internalSel, setInternalSel] = useState<string[]>(defaultSelectedIds);
  const [query, setQuery] = useState(defaultSearch);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [hidden, setHidden] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(pageSizeProp ?? 0);
  const selected = selectedIds ?? internalSel;
  const allRef = useRef<HTMLInputElement>(null);
  const visibleCols = columns.filter((c) => !hidden.includes(c.key));
  const filtered = rows.filter((r) => {
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      if (!columns.some((c) => gridCellText(c, r).toLowerCase().includes(q)))
        return false;
    }
    return Object.entries(filters).every(([key, val]) => {
      if (!val) return true;
      const col = columns.find((c) => c.key === key);
      if (!col) return true;
      const cell = String(col.filterValue?.(r) ?? gridCellText(col, r));
      return col.filter === "select"
        ? cell === val : cell.toLowerCase().includes(val.toLowerCase());
    });
  });
  const sorted = [...filtered].sort((a, b) => {
    if (!sort) return 0;
    const col = columns.find((c) => c.key === sort.key);
    if (!col) return 0;
    const va = col.sortValue?.(a) ?? gridCellText(col, a);
    const vb = col.sortValue?.(b) ?? gridCellText(col, b);
    const cmp = typeof va === "number" && typeof vb === "number"
      ? va - vb : String(va).localeCompare(String(vb), undefined,
        { numeric: true, sensitivity: "base" });
    return cmp * sort.dir;
  });
  const pageCount = size > 0 ? Math.max(1, Math.ceil(sorted.length / size)) : 1;
  const safePage = Math.min(page, pageCount);
  const pageRows = size > 0
    ? sorted.slice((safePage - 1) * size, safePage * size) : sorted;
  const allSelected = pageRows.length > 0
    && pageRows.every((r) => selected.includes(r.id));
  const someSelected = pageRows.some((r) => selected.includes(r.id));
  useEffect(() => {
    if (allRef.current) allRef.current.indeterminate = someSelected && !allSelected;
  }, [someSelected, allSelected]);
  const setSel = (ids: string[]) => {
    if (selectedIds === undefined) setInternalSel(ids);
    onSelectionChange?.(ids);
  };
  const toggleSort = (key: string) => setSort((s) =>
    s?.key === key ? (s.dir === 1 ? { key, dir: -1 } : null) : { key, dir: 1 });
  const hasActiveFilter = Boolean(query.trim())
    || Object.values(filters).some(Boolean);
  const clearAll = () => { setQuery(""); onSearchChange?.(""); setFilters({}); setPage(1); };
  const downloadCsv = () => {
    const blob = new Blob(["\uFEFF" + dataGridToCsv(visibleCols, sorted)],
      { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = typeof exportCsv === "string" ? exportCsv : "export.csv";
    a.click();
    URL.revokeObjectURL(url);
  };
  const colSpan = visibleCols.length + (selectable ? 1 : 0);
  return (
    <div className={cx("jk-datagrid-shell",
      mobileMode === "cards" && "jk-datagrid-shell--cards")}>
      {(searchable || columnVisibility || exportCsv) && (
        <div className="jk-datagrid__toolbar">
          {searchable && (
            <label className="jk-datagrid__search">
              <span>{L.search}</span>
              <input type="search" className="jk-input" value={query}
                placeholder={searchPlaceholder ?? L.searchPlaceholder}
                onChange={(e) => { setQuery(e.target.value);
                  onSearchChange?.(e.target.value); setPage(1); }} />
            </label>
          )}
          {columnVisibility && (
            <details className="jk-datagrid__columns">
              <summary>{L.columns}</summary>
              <div className="jk-datagrid__columns-menu">
                {columns.map((c) => (
                  <label key={c.key}>
                    <input type="checkbox" className="jk-checkbox"
                      checked={!hidden.includes(c.key)}
                      disabled={c.hideable === false
                        || (!hidden.includes(c.key) && visibleCols.length <= 1)}
                      onChange={(e) => setHidden((h) => e.target.checked
                        ? h.filter((k) => k !== c.key) : [...h, c.key])} />
                    {c.header}
                  </label>
                ))}
              </div>
            </details>
          )}
          {exportCsv && (
            <button type="button" className="jk-button jk-button--sm"
              onClick={downloadCsv} disabled={sorted.length === 0}>
              {L.exportCsv}
            </button>
          )}
          <span className="jk-muted" role="status" aria-live="polite">
            {sorted.length} {L.results}
            {selectable ? ` · ${selected.length} ${L.selected}` : ""}
          </span>
        </div>
      )}
      <div className="jk-datagrid-wrap">
        <table className={cx("jk-table jk-datagrid",
            stickyHeader && "jk-datagrid--sticky")}
          aria-busy={loading || undefined}>
          <caption>{caption}</caption>
          <thead>
            <tr>
              {selectable && (
                <th scope="col" className="jk-datagrid__check">
                  <input ref={allRef} type="checkbox" className="jk-checkbox"
                    aria-label={allSelected ? L.deselectAll : L.selectAll}
                    checked={allSelected}
                    onChange={(e) => setSel(e.target.checked
                      ? [...new Set([...selected, ...pageRows.map((r) => r.id)])]
                      : selected.filter((id) =>
                          !pageRows.some((r) => r.id === id)))} />
                </th>
              )}
              {visibleCols.map((c) => {
                const active = sort?.key === c.key;
                return (
                  <th key={c.key} scope="col" data-numeric={c.numeric || undefined}
                    aria-sort={active
                      ? (sort.dir === 1 ? "ascending" : "descending") : undefined}>
                    {c.sortable ? (
                      <button type="button" className="jk-datagrid__sort"
                        aria-label={`${L.sortBy} ${c.header}${active
                          ? sort.dir === 1 ? ", ascending" : ", descending" : ""}`}
                        onClick={() => toggleSort(c.key)}>
                        {c.header}
                        <span aria-hidden="true">
                          {active ? (sort.dir === 1 ? " ↑" : " ↓") : " ↕"}</span>
                      </button>
                    ) : c.header}
                  </th>
                );
              })}
            </tr>
            {columnFilters && (
              <tr className="jk-datagrid__filters">
                {selectable && <th aria-hidden="true" />}
                {visibleCols.map((c) => (
                  <th key={c.key} scope="col">
                    {c.filter === "select" ? (
                      <select className="jk-input jk-datagrid__filter"
                        aria-label={`${L.filterBy} ${c.header}`}
                        value={filters[c.key] ?? ""}
                        onChange={(e) => { setFilters((f) =>
                          ({ ...f, [c.key]: e.target.value })); setPage(1); }}>
                        <option value="">{L.all}</option>
                        {[...new Set(rows.map((r) =>
                          String(c.filterValue?.(r) ?? gridCellText(c, r))))]
                          .sort().map((v) => <option key={v} value={v}>{v}</option>)}
                      </select>
                    ) : c.filter ? (
                      <input type="search" className="jk-input jk-datagrid__filter"
                        aria-label={`${L.filterBy} ${c.header}`}
                        value={filters[c.key] ?? ""}
                        onChange={(e) => { setFilters((f) =>
                          ({ ...f, [c.key]: e.target.value })); setPage(1); }} />
                    ) : null}
                  </th>
                ))}
              </tr>
            )}
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: Math.min(size || 5, 5) }).map((_, i) => (
                <tr key={i} aria-hidden="true">
                  <td colSpan={colSpan}>
                    <span className="jk-skeleton jk-datagrid__skeleton" />
                  </td>
                </tr>
              ))
            ) : pageRows.length === 0 ? (
              <tr><td colSpan={colSpan} className="jk-muted">
                {hasActiveFilter ? L.noResults : emptyText}
                {hasActiveFilter && (
                  <> <button type="button" className="jk-button jk-button--sm"
                    onClick={clearAll}>{L.clearFilters}</button></>
                )}
              </td></tr>
            ) : pageRows.map((r) => {
              const checked = selected.includes(r.id);
              return (
                <tr key={r.id} aria-selected={selectable ? checked : undefined}
                  data-selected={checked || undefined}>
                  {selectable && (
                    <td className="jk-datagrid__check" data-label={L.selected}>
                      <input type="checkbox" className="jk-checkbox" checked={checked}
                        aria-label={`${L.selectRow} ${rowLabel ? rowLabel(r) : r.id}`}
                        onChange={(e) => setSel(e.target.checked
                          ? [...selected, r.id]
                          : selected.filter((id) => id !== r.id))} />
                    </td>
                  )}
                  {visibleCols.map((c) => (
                    <td key={c.key} data-label={c.header}
                      data-numeric={c.numeric || undefined}>{c.render(r)}</td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
        {loading && <p className="jk-muted" role="status">{L.loading}</p>}
      </div>
      {size > 0 && (
        <div className="jk-datagrid__footer">
          <label className="jk-datagrid__pagesize">
            {L.rowsPerPage}
            <select className="jk-input" value={size}
              onChange={(e) => { setSize(Number(e.target.value)); setPage(1); }}>
              {[...new Set([size, ...pageSizeOptions])].sort((a, b) => a - b)
                .map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
          <span className="jk-muted" role="status">
            {sorted.length === 0 ? 0 : (safePage - 1) * size + 1}–
            {Math.min(safePage * size, sorted.length)} {L.of} {sorted.length}
          </span>
          <span className="jk-row">
            <button type="button" className="jk-button jk-button--sm"
              disabled={safePage <= 1}
              onClick={() => setPage(safePage - 1)}>{L.previous}</button>
            <span aria-live="polite">{L.page} {safePage} {L.of} {pageCount}</span>
            <button type="button" className="jk-button jk-button--sm"
              disabled={safePage >= pageCount}
              onClick={() => setPage(safePage + 1)}>{L.next}</button>
          </span>
        </div>
      )}
    </div>
  );
}

/* ---------- FileManager / ChatThread ---------- */
export interface FileItem {
  id: string; name: string; kind?: "file" | "folder";
  sizeBytes?: number; modified?: string; href?: string;
}
const formatBytes = (n?: number) => {
  if (n === undefined) return "—";
  if (n < 1024) return `${n} B`;
  const units = ["KB", "MB", "GB", "TB"]; let v = n / 1024; let u = 0;
  while (v >= 1024 && u < units.length - 1) { v /= 1024; u += 1; }
  return `${v.toFixed(v >= 10 ? 0 : 1)} ${units[u]}`;
};
export function FileManager({ files, label = "Files", onOpen,
  emptyText = "No files here yet. Upload or create a file to see it listed." }: {
  files: FileItem[]; label?: string;
  onOpen?: (file: FileItem) => void; emptyText?: string;
}) {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "size" | "modified">("name");
  const [view, setView] = useState<"list" | "grid">("list");
  const shown = files
    .filter((f) => f.name.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => sortBy === "size"
      ? (b.sizeBytes ?? 0) - (a.sizeBytes ?? 0)
      : sortBy === "modified"
        ? String(b.modified ?? "").localeCompare(String(a.modified ?? ""))
        : a.name.localeCompare(b.name));
  return (
    <section className="jk-file-manager" aria-label={label}>
      <div className="jk-file-manager__toolbar">
        <SearchInput label={`Search ${label}`} value={query}
          onChange={(e) => setQuery(e.target.value)} />
        <label className="jk-file-manager__sort">Sort by
          <select className="jk-select" value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}>
            <option value="name">Name</option>
            <option value="size">Size</option>
            <option value="modified">Last modified</option>
          </select></label>
        <span role="group" aria-label="View" className="jk-row">
          <button type="button" className="jk-button jk-button--sm"
            aria-pressed={view === "list"} onClick={() => setView("list")}>List</button>
          <button type="button" className="jk-button jk-button--sm"
            aria-pressed={view === "grid"} onClick={() => setView("grid")}>Grid</button>
        </span>
      </div>
      {shown.length === 0 ? (
        <EmptyState title={query ? "No matching files" : "Nothing here"}
          body={query
            ? `No file name matches “${query}”. Try a shorter search.`
            : emptyText} />
      ) : (
        <ul className={cx("jk-file-manager__items",
          view === "grid" && "jk-file-manager__items--grid")}>
          {shown.map((f) => {
            const inner = (<>
              <span className="jk-file-manager__icon" aria-hidden="true">
                {f.kind === "folder" ? "▸" : "▤"}</span>
              <span className="jk-file-manager__name">{f.name}
                <span className="jk-sr-only">
                  {f.kind === "folder" ? " (folder)" : " (file)"}</span></span>
              <span className="jk-muted">{formatBytes(f.sizeBytes)}</span>
              {f.modified ? <span className="jk-muted">{f.modified}</span> : null}
            </>);
            return (
              <li key={f.id}>
                {f.href
                  ? <a className="jk-file-manager__item" href={safeUrl(f.href)}>{inner}</a>
                  : <button type="button" className="jk-file-manager__item"
                      onClick={() => onOpen?.(f)}>{inner}</button>}
              </li>
            );
          })}
        </ul>
      )}
      <p className="jk-hint" aria-live="polite">
        {shown.length} of {files.length} items</p>
    </section>
  );
}
export interface ChatMessage {
  id: string; author: string; body: React.ReactNode; time?: string;
  own?: boolean; avatarSrc?: string;
}
export function ChatThread({ messages, label = "Conversation", onSend,
  composerLabel = "Write a message", sendLabel = "Send",
  emptyText = "No messages yet. Send the first message below." }: {
  messages: ChatMessage[]; label?: string;
  onSend?: (text: string) => void; composerLabel?: string;
  sendLabel?: string; emptyText?: string;
}) {
  const [draft, setDraft] = useState("");
  const inputId = useId();
  return (
    <section className="jk-chat" aria-label={label}>
      <ol className="jk-chat__log" role="log" aria-label={label}>
        {messages.length === 0
          ? <li className="jk-muted">{emptyText}</li>
          : messages.map((m) => (
            <li key={m.id} className={cx("jk-chat__msg", m.own && "jk-chat__msg--own")}>
              {!m.own ? <Avatar name={m.author} src={m.avatarSrc} size="sm" /> : null}
              <div className="jk-chat__bubble">
                <span className="jk-chat__meta">
                  <strong>{m.own ? "You" : m.author}</strong>
                  {m.time ? <time>{m.time}</time> : null}
                </span>
                <div>{m.body}</div>
              </div>
            </li>
          ))}
      </ol>
      {onSend ? (
        <form className="jk-chat__composer"
          onSubmit={(e) => { e.preventDefault();
            const text = draft.trim(); if (!text) return;
            onSend(text); setDraft(""); }}>
          <div className="jk-field jk-chat__composer-field">
            <label htmlFor={inputId}>{composerLabel}</label>
            <input id={inputId} className="jk-input" value={draft}
              autoComplete="off" placeholder={composerLabel}
              onChange={(e) => setDraft(e.target.value)} />
          </div>
          <Button type="submit" variant="primary" disabled={!draft.trim()}
            disabledReason={!draft.trim() ? "Type a message first." : undefined}>
            {sendLabel}</Button>
        </form>
      ) : null}
    </section>
  );
}

/* ---------- VideoPlayer / AudioPlayer / MapPlaceholder ---------- */
export interface VideoPlayerProps {
  src?: string; poster?: string; label: string; caption?: React.ReactNode;
  captionsSrc?: string; captionsLang?: string; captionsLabel?: string;
  fallbackText?: string; className?: string;
}
export function VideoPlayer({ src, poster, label, caption, captionsSrc,
  captionsLang = "en", captionsLabel = "Captions",
  fallbackText, className }: VideoPlayerProps) {
  return (
    <figure className={cx("jk-video", className)}>
      <video className="jk-video__el" controls preload="metadata"
        src={safeUrl(src)} poster={safeUrl(poster,{allowDataImage:true})} aria-label={label} playsInline>
        {captionsSrc ? <track kind="captions" src={safeUrl(captionsSrc)}
          srcLang={captionsLang} label={captionsLabel} /> : null}
        {fallbackText ?? "Your browser cannot play this video."}
        {src ? <> <a href={safeUrl(src)}>Download the video instead</a>.</> : null}
      </video>
      {caption ? <figcaption className="jk-media-caption">{caption}</figcaption> : null}
    </figure>
  );
}
export function AudioPlayer({ src, label, caption, fallbackText, className }: {
  src?: string; label: string; caption?: React.ReactNode;
  fallbackText?: string; className?: string;
}) {
  return (
    <figure className={cx("jk-audio", className)}>
      <figcaption className="jk-audio__label">{label}</figcaption>
      <audio className="jk-audio__el" controls preload="metadata"
        src={safeUrl(src)} aria-label={label}>
        {fallbackText ?? "Your browser cannot play this audio."}
        {src ? <> <a href={safeUrl(src)}>Download the audio instead</a>.</> : null}
      </audio>
      {caption ? <div className="jk-media-caption">{caption}</div> : null}
    </figure>
  );
}
export interface MapPin { label: string; /** 0-100 % from inline-start */ x: number;
  /** 0-100 % from top */ y: number }
export function MapPlaceholder({ label, address, pins = [], action, children }: {
  label: string; address?: string; pins?: MapPin[];
  action?: React.ReactNode; children?: React.ReactNode;
}) {
  return (
    <div className="jk-map" role="region" aria-label={label}>
      <div className="jk-map__canvas" aria-hidden="true">
        {pins.map((p) => (
          <span key={p.label} className="jk-map__pin"
            style={{ insetInlineStart: `${clampNum(p.x, 0, 100)}%`,
              top: `${clampNum(p.y, 0, 100)}%` }}>
            <span className="jk-map__pin-dot" />{p.label}
          </span>
        ))}
      </div>
      <div className="jk-map__body">
        <strong>{label}</strong>
        {address ? <span className="jk-muted">{address}</span> : null}
        {pins.length ? (
          <ul className="jk-map__pin-list">
            {pins.map((p) => <li key={p.label}>{p.label}</li>)}
          </ul>) : null}
        <span className="jk-hint">Map preview only — no external map tiles are loaded.</span>
        {children}{action}
      </div>
    </div>
  );
}

/* ---------- CodeBlock / DiffViewer ---------- */
export function CodeBlock({ code, language, title, showLineNumbers,
  copyLabel = "Copy code" }: {
  code: string; language?: string; title?: string;
  showLineNumbers?: boolean; copyLabel?: string;
}) {
  const [status, setStatus] = useState("");
  const lines = code.replace(/\n$/, "").split("\n");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("Copied to clipboard.");
    } catch {
      setStatus("Copy failed. Select the code and copy it manually.");
    }
  };
  return (
    <figure className="jk-code">
      <figcaption className="jk-code__head">
        <span>{title ?? (language ? `${language} code` : "Code")}</span>
        <button type="button" className="jk-button jk-button--sm"
          onClick={copy}>{copyLabel}</button>
      </figcaption>
      <pre className="jk-code__pre" tabIndex={0}
        aria-label={title ?? (language ? `${language} code` : "Code")}>
        <code>{showLineNumbers
          ? lines.map((l, i) => (
            <span key={i} className="jk-code__line">
              <span className="jk-code__lineno" aria-hidden="true">{i + 1}</span>
              {l || " "}{"\n"}</span>))
          : code}</code>
      </pre>
      <span className="jk-sr-only" role="status" aria-live="polite">{status}</span>
      {status ? <span className="jk-hint">{status}</span> : null}
    </figure>
  );
}
export interface DiffLine { type: "add" | "remove" | "context"; text: string }
function diffLines(before: string, after: string): DiffLine[] {
  const a = before.split("\n"); const b = after.split("\n");
  if (a.length * b.length > 250000) { // avoid O(n·m) blow-up on huge inputs
    return [...a.map((text): DiffLine => ({ type: "remove", text })),
      ...b.map((text): DiffLine => ({ type: "add", text }))];
  }
  const dp: number[][] = Array.from({ length: a.length + 1 },
    () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i -= 1)
    for (let j = b.length - 1; j >= 0; j -= 1)
      dp[i]![j] = a[i] === b[j]
        ? (dp[i + 1]?.[j + 1] ?? 0) + 1
        : Math.max(dp[i + 1]?.[j] ?? 0, dp[i]?.[j + 1] ?? 0);
  const out: DiffLine[] = []; let i = 0; let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { out.push({ type: "context", text: a[i] ?? "" }); i += 1; j += 1; }
    else if ((dp[i + 1]?.[j] ?? 0) >= (dp[i]?.[j + 1] ?? 0)) {
      out.push({ type: "remove", text: a[i] ?? "" }); i += 1;
    } else { out.push({ type: "add", text: b[j] ?? "" }); j += 1; }
  }
  while (i < a.length) { out.push({ type: "remove", text: a[i] ?? "" }); i += 1; }
  while (j < b.length) { out.push({ type: "add", text: b[j] ?? "" }); j += 1; }
  return out;
}
export function DiffViewer({ before, after, title = "Changes",
  beforeLabel = "Before", afterLabel = "After" }: {
  before: string; after: string; title?: string;
  beforeLabel?: string; afterLabel?: string;
}) {
  const lines = diffLines(before, after);
  const added = lines.filter((l) => l.type === "add").length;
  const removed = lines.filter((l) => l.type === "remove").length;
  const sign = { add: "+", remove: "−", context: " " } as const;
  const word = { add: "Added", remove: "Removed", context: "Unchanged" } as const;
  return (
    <figure className="jk-diff">
      <figcaption className="jk-diff__head">
        <strong>{title}</strong>
        <span className="jk-muted">
          {beforeLabel} → {afterLabel}: +{added} added, −{removed} removed</span>
      </figcaption>
      <pre className="jk-diff__pre" tabIndex={0} aria-label={title}>
        <code>{lines.map((l, i) => (
          <span key={i} className={`jk-diff__line jk-diff__line--${l.type}`}>
            <span aria-hidden="true">{sign[l.type]} </span>
            <span className="jk-sr-only">{word[l.type]}: </span>
            {l.text || " "}{"\n"}</span>
        ))}</code>
      </pre>
    </figure>
  );
}

/* ---------- TreeView ---------- */
export interface TreeNode {
  id: string; label: React.ReactNode; children?: TreeNode[];
  disabled?: boolean;
}
export function TreeView({ nodes, label, selectedId, onSelect,
  defaultExpandedIds = [] }: {
  nodes: TreeNode[]; label: string; selectedId?: string;
  onSelect?: (node: TreeNode) => void; defaultExpandedIds?: string[];
}) {
  const [expanded, setExpanded] = useState<string[]>(defaultExpandedIds);
  const [internalSel, setInternalSel] = useState<string | undefined>(undefined);
  const selected = selectedId ?? internalSel;
  const refs = useRef(new Map<string, HTMLButtonElement>());
  const visible: Array<{ node: TreeNode; level: number; parentId?: string }> = [];
  const walk = (list: TreeNode[], level: number, parentId?: string) => {
    for (const n of list) {
      visible.push({ node: n, level, parentId });
      if (n.children?.length && expanded.includes(n.id))
        walk(n.children, level + 1, n.id);
    }
  };
  walk(nodes, 1);
  const toggle = (id: string) => setExpanded((prev) =>
    prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  const select = (n: TreeNode) => {
    if (selectedId === undefined) setInternalSel(n.id);
    onSelect?.(n);
  };
  const onKey = (e: React.KeyboardEvent, idx: number) => {
    const entry = visible[idx]; if (!entry) return;
    const { node, parentId } = entry;
    const focusAt = (i: number) => {
      const target = visible[clampNum(i, 0, visible.length - 1)];
      if (target) refs.current.get(target.node.id)?.focus();
    };
    if (e.key === "ArrowDown") { e.preventDefault(); focusAt(idx + 1); }
    if (e.key === "ArrowUp") { e.preventDefault(); focusAt(idx - 1); }
    if (e.key === "Home") { e.preventDefault(); focusAt(0); }
    if (e.key === "End") { e.preventDefault(); focusAt(visible.length - 1); }
    if (e.key === "ArrowRight" && node.children?.length
      && !expanded.includes(node.id)) { e.preventDefault(); toggle(node.id); }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      if (node.children?.length && expanded.includes(node.id)) toggle(node.id);
      else if (parentId) refs.current.get(parentId)?.focus();
    }
  };
  const renderList = (list: TreeNode[], level: number): React.ReactNode => (
    <ul role={level === 1 ? "tree" : "group"} aria-label={level === 1 ? label : undefined}
      className="jk-tree__list">
      {list.map((n) => {
        const hasKids = Boolean(n.children?.length);
        const isOpen = expanded.includes(n.id);
        const idx = visible.findIndex((v) => v.node.id === n.id);
        return (
          <li key={n.id} role="treeitem" aria-level={level}
            aria-expanded={hasKids ? isOpen : undefined}
            aria-selected={selected === n.id} aria-disabled={n.disabled || undefined}>
            <span className="jk-tree__row"
              data-selected={selected === n.id || undefined}>
              {hasKids ? (
                <button type="button" className="jk-tree__toggle"
                  aria-label={`${isOpen ? "Collapse" : "Expand"} ${typeof n.label === "string" ? n.label : n.id}`}
                  onClick={() => toggle(n.id)}>
                  <span aria-hidden="true">{isOpen ? "▾" : "▸"}</span></button>
              ) : <span className="jk-tree__toggle" aria-hidden="true" />}
              <button type="button" className="jk-tree__label"
                ref={(el) => { if (el) refs.current.set(n.id, el);
                  else refs.current.delete(n.id); }}
                disabled={n.disabled}
                aria-current={selected === n.id ? "true" : undefined}
                onClick={() => select(n)}
                onKeyDown={(e) => onKey(e, idx)}>
                {selected === n.id ? <span aria-hidden="true">✓ </span> : null}
                {n.label}
              </button>
            </span>
            {hasKids && isOpen ? renderList(n.children ?? [], level + 1) : null}
          </li>
        );
      })}
    </ul>
  );
  return <div className="jk-tree">{renderList(nodes, 1)}</div>;
}

/* ---------- SplitPane / ResizablePanel ---------- */
export function SplitPane({ primary, secondary, label = "Resize panels",
  direction = "horizontal", defaultPercent = 50, minPercent = 15,
  maxPercent = 85, onPercentChange }: {
  primary: React.ReactNode; secondary: React.ReactNode; label?: string;
  direction?: "horizontal" | "vertical"; defaultPercent?: number;
  minPercent?: number; maxPercent?: number;
  onPercentChange?: (percent: number) => void;
}) {
  const [percent, setPercent] = useState(
    clampNum(defaultPercent, minPercent, maxPercent));
  const wrapRef = useRef<HTMLDivElement>(null);
  const apply = (v: number) => {
    const next = clampNum(Math.round(v), minPercent, maxPercent);
    setPercent(next); onPercentChange?.(next);
  };
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    const wrap = wrapRef.current; if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const rtl = getComputedStyle(wrap).direction === "rtl";
    const move = (ev: PointerEvent) => {
      const ratio = direction === "horizontal"
        ? (ev.clientX - rect.left) / Math.max(1, rect.width)
        : (ev.clientY - rect.top) / Math.max(1, rect.height);
      apply((direction === "horizontal" && rtl ? 1 - ratio : ratio) * 100);
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };
  const horizontal = direction === "horizontal";
  return (
    <div ref={wrapRef}
      className={cx("jk-split", !horizontal && "jk-split--vertical")}>
      <div className="jk-split__pane"
        style={horizontal ? { width: `${percent}%` } : { height: `${percent}%` }}>
        {primary}</div>
      <div role="separator" tabIndex={0} aria-label={label}
        aria-orientation={horizontal ? "vertical" : "horizontal"}
        aria-valuemin={minPercent} aria-valuemax={maxPercent}
        aria-valuenow={percent} aria-valuetext={`${percent}%`}
        className="jk-split__handle" onPointerDown={onPointerDown}
        onKeyDown={(e) => {
          const rtl = document.dir === "rtl";
          const step = e.shiftKey ? 10 : 2;
          if (e.key === "ArrowRight") { e.preventDefault(); apply(percent + (rtl && horizontal ? -step : step)); }
          if (e.key === "ArrowLeft") { e.preventDefault(); apply(percent - (rtl && horizontal ? -step : step)); }
          if (e.key === "ArrowDown") { e.preventDefault(); apply(percent + step); }
          if (e.key === "ArrowUp") { e.preventDefault(); apply(percent - step); }
          if (e.key === "Home") { e.preventDefault(); apply(minPercent); }
          if (e.key === "End") { e.preventDefault(); apply(maxPercent); }
        }}>
        <span aria-hidden="true">{horizontal ? "⋮" : "⋯"}</span>
      </div>
      <div className="jk-split__pane jk-split__pane--rest">{secondary}</div>
    </div>
  );
}
export function ResizablePanel({ children, label = "Resize panel",
  defaultWidth = 320, minWidth = 180, maxWidth = 720, onWidthChange }: {
  children: React.ReactNode; label?: string; defaultWidth?: number;
  minWidth?: number; maxWidth?: number; onWidthChange?: (w: number) => void;
}) {
  const [width, setWidth] = useState(clampNum(defaultWidth, minWidth, maxWidth));
  const apply = (w: number) => {
    const next = clampNum(Math.round(w), minWidth, maxWidth);
    setWidth(next); onWidthChange?.(next);
  };
  return (
    <div className="jk-resizable" style={{ width, maxWidth: "100%" }}>
      <div className="jk-resizable__body">{children}</div>
      <div role="separator" tabIndex={0} aria-label={label}
        aria-orientation="vertical" aria-valuemin={minWidth}
        aria-valuemax={maxWidth} aria-valuenow={width}
        aria-valuetext={`${width} pixels wide`}
        className="jk-resizable__handle"
        onPointerDown={(e) => {
          e.preventDefault();
          const startX = e.clientX; const startW = width;
          const rtl = document.dir === "rtl";
          const move = (ev: PointerEvent) =>
            apply(startW + (ev.clientX - startX) * (rtl ? -1 : 1));
          const up = () => {
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", up);
          };
          window.addEventListener("pointermove", move);
          window.addEventListener("pointerup", up);
        }}
        onKeyDown={(e) => {
          const rtl = document.dir === "rtl";
          const step = e.shiftKey ? 40 : 10;
          if (e.key === "ArrowRight") { e.preventDefault(); apply(width + (rtl ? -step : step)); }
          if (e.key === "ArrowLeft") { e.preventDefault(); apply(width - (rtl ? -step : step)); }
          if (e.key === "Home") { e.preventDefault(); apply(minWidth); }
          if (e.key === "End") { e.preventDefault(); apply(maxWidth); }
        }}>
        <span aria-hidden="true">⋮</span>
      </div>
    </div>
  );
}

/* ---------- ContextMenu ---------- */
export function ContextMenu({ children, items, label = "Context menu",
  triggerLabel = "Open menu" }: {
  children: React.ReactNode;
  items: Array<MenuItemData | "separator">; label?: string;
  /** Visible keyboard/touch alternative to right-click. */
  triggerLabel?: string;
}) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const open = pos !== null;
  useEscape(open, () => setPos(null));
  useEffect(() => {
    if (!open) return;
    menuRef.current
      ?.querySelector<HTMLElement>("[role='menuitem']:not([disabled])")?.focus();
    const onDoc = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setPos(null);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open ]);
  const openAt = (x: number, y: number) => setPos({
    x: clampNum(x, 8, Math.max(8, window.innerWidth - 248)),
    y: clampNum(y, 8, Math.max(8, window.innerHeight - 320)),
  });
  return (
    <div ref={wrapRef} className="jk-context-menu"
      onContextMenu={(e) => { e.preventDefault(); openAt(e.clientX, e.clientY); }}>
      {children}
      <button type="button" className="jk-button jk-button--sm"
        aria-haspopup="menu" aria-expanded={open}
        onClick={(e) => {
          if (open) { setPos(null); return; }
          const r = e.currentTarget.getBoundingClientRect();
          openAt(r.left, r.bottom + 4);
        }}>{triggerLabel}</button>
      {pos ? (
        <div ref={menuRef} role="menu" aria-label={label}
          className="jk-menu jk-context-menu__menu jk-rise"
          style={{ position: "fixed", left: pos.x, top: pos.y }}
          onKeyDown={(e) => {
            const els = Array.from(menuRef.current
              ?.querySelectorAll<HTMLElement>("[role='menuitem']") ?? []);
            const idx = els.indexOf(document.activeElement as HTMLElement);
            if (e.key === "ArrowDown") { e.preventDefault(); els[(idx + 1) % els.length]?.focus(); }
            if (e.key === "ArrowUp") { e.preventDefault(); els[(idx - 1 + els.length) % els.length]?.focus(); }
            if (e.key === "Home") { e.preventDefault(); els[0]?.focus(); }
            if (e.key === "End") { e.preventDefault(); els[els.length - 1]?.focus(); }
          }}>
          {items.map((i, idx) => i === "separator"
            ? <div key={idx} className="jk-menu__sep" role="separator" />
            : i.href
              ? <a key={i.label} role="menuitem" href={safeUrl(i.href)}
                  data-danger={i.danger || undefined}
                  onClick={() => setPos(null)}>{i.icon}{i.label}</a>
              : <button key={i.label} type="button" role="menuitem"
                  data-danger={i.danger || undefined}
                  onClick={() => { setPos(null); i.onClick?.(); }}>
                  {i.icon}{i.label}</button>)}
        </div>
      ) : null}
    </div>
  );
}

/* ---------- Combobox / MultiSelect / TagInput ---------- */
export function Combobox({ label, options, value, defaultValue = "",
  onChange, placeholder, hint, error, id, name }: {
  label: string; options: OptionData[]; value?: string; defaultValue?: string;
  onChange?: (value: string) => void; placeholder?: string;
  hint?: string; error?: string; id?: string; name?: string;
}) {
  const autoId = useId(); const inputId = id ?? autoId;
  const listId = `${inputId}-listbox`;
  const selectedLabel = options.find((o) => o.value === (value ?? defaultValue))?.label;
  const [text, setText] = useState(selectedLabel ?? "");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;
  const query = text.trim().toLowerCase();
  const selectedText = (options.find((o) => o.value === current)?.label ?? "")
    .toLowerCase();
  /* Empty query, or the untouched selected label, shows every option;
     typing filters live (never keep a non-matching selection pinned). */
  const filtered = (!query || query === selectedText)
    ? options
    : options.filter((o) => o.label.toLowerCase().includes(query));
  const choose = (o: OptionData | undefined) => {
    if (!o || o.disabled) return;
    setText(o.label); setOpen(false);
    if (value === undefined) setInternal(o.value);
    onChange?.(o.value);
  };
  return (
    <Field label={label} hint={hint} error={error} htmlFor={inputId}>
      <span className="jk-combobox">
        <input id={inputId} name={name} className="jk-input" role="combobox"
          aria-expanded={open} aria-controls={listId}
          aria-autocomplete="list" autoComplete="off"
          aria-activedescendant={open && filtered[active]
            ? `${listId}-${filtered[active].value}` : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${inputId}-error`
            : hint ? `${inputId}-hint` : undefined}
          placeholder={placeholder} value={text}
          onFocus={() => setOpen(true)}
          onBlur={() => window.setTimeout(() => setOpen(false), 120)}
          onChange={(e) => { setText(e.target.value); setOpen(true); setActive(0); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault();
              if (!open) { setOpen(true); setActive(0); }
              else setActive((a) => Math.min(a + 1, filtered.length - 1)); }
            if (e.key === "ArrowUp") { e.preventDefault();
              if (!open) { setOpen(true); setActive(Math.max(filtered.length - 1, 0)); }
              else setActive((a) => Math.max(a - 1, 0)); }
            if (e.key === "Home" && open) { e.preventDefault(); setActive(0); }
            if (e.key === "End" && open) { e.preventDefault();
              setActive(Math.max(filtered.length - 1, 0)); }
            if (e.key === "Enter" && open) { e.preventDefault(); choose(filtered[active]); }
            if (e.key === "Escape" || e.key === "Tab") setOpen(false);
          }} />
        <button type="button" className="jk-combobox__toggle" tabIndex={-1}
          aria-hidden="true" onMouseDown={(e) => { e.preventDefault();
            setOpen((v) => !v); }}>⌄</button>
        {open ? (
          <ul className="jk-listbox" role="listbox" id={listId} aria-label={label}>
            {filtered.length === 0
              ? <li className="jk-listbox__empty" aria-disabled="true">
                  No matches for “{text.trim()}”. Try a different search.</li>
              : filtered.map((o, i) => (
                <li key={o.value} id={`${listId}-${o.value}`} role="option"
                  aria-selected={o.value === current}
                  aria-disabled={o.disabled || undefined}
                  data-active={i === active || undefined}
                  className="jk-listbox__option"
                  onMouseEnter={() => setActive(i)}
                  onMouseDown={(e) => { e.preventDefault(); choose(o); }}>
                  <span aria-hidden="true">{o.value === current ? "✓ " : ""}</span>
                  {o.label}
                </li>))}
          </ul>
        ) : null}
      </span>
    </Field>
  );
}
export function MultiSelect({ label, options, values, defaultValues = [],
  onChange, hint, error, placeholder = "Search and select…" }: {
  label: string; options: OptionData[]; values?: string[];
  defaultValues?: string[]; onChange?: (values: string[]) => void;
  hint?: string; error?: string; placeholder?: string;
}) {
  const base = useId(); const inputId = `${base}-input`;
  const listId = `${base}-listbox`;
  const [internal, setInternal] = useState<string[]>(defaultValues);
  const selected = values ?? internal;
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const filtered = options.filter((o) =>
    o.label.toLowerCase().includes(query.trim().toLowerCase()));
  const setSel = (next: string[]) => {
    if (values === undefined) setInternal(next);
    onChange?.(next);
  };
  const toggle = (o: OptionData | undefined) => {
    if (!o || o.disabled) return;
    setSel(selected.includes(o.value)
      ? selected.filter((v) => v !== o.value) : [...selected, o.value]);
  };
  return (
    <div className="jk-field">
      <label htmlFor={inputId}>{label}</label>
      {selected.length ? (
        <span className="jk-tag-row">
          {selected.map((v) => {
            const opt = options.find((o) => o.value === v);
            return (
              <Chip key={v} removeLabel={`Remove ${opt?.label ?? v}`}
                onRemove={() => setSel(selected.filter((x) => x !== v))}>
                {opt?.label ?? v}</Chip>
            );
          })}
          <button type="button" className="jk-text-button"
            onClick={() => setSel([])}>Clear all</button>
        </span>
      ) : null}
      <span className="jk-combobox">
        <input id={inputId} className="jk-input" role="combobox"
          aria-expanded={open} aria-controls={listId} aria-autocomplete="list"
          autoComplete="off" placeholder={placeholder} value={query}
          aria-activedescendant={open && filtered[active]
            ? `${listId}-${filtered[active].value}` : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${inputId}-error`
            : hint ? `${inputId}-hint` : undefined}
          onFocus={() => setOpen(true)}
          onBlur={() => window.setTimeout(() => setOpen(false), 120)}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); setActive(0); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true);
              setActive((a) => Math.min(a + 1, filtered.length - 1)); }
            if (e.key === "ArrowUp") { e.preventDefault();
              setActive((a) => Math.max(a - 1, 0)); }
            if ((e.key === "Enter" || e.key === " ") && open) {
              e.preventDefault(); toggle(filtered[active]); }
            if (e.key === "Escape") setOpen(false);
          }} />
        {open ? (
          <ul className="jk-listbox" role="listbox" id={listId}
            aria-label={label} aria-multiselectable="true">
            {filtered.length === 0
              ? <li className="jk-listbox__empty" aria-disabled="true">
                  No matches. Try a different search.</li>
              : filtered.map((o, i) => {
                const checked = selected.includes(o.value);
                return (
                  <li key={o.value} id={`${listId}-${o.value}`} role="option"
                    aria-selected={checked} aria-disabled={o.disabled || undefined}
                    data-active={i === active || undefined}
                    className="jk-listbox__option"
                    onMouseEnter={() => setActive(i)}
                    onMouseDown={(e) => { e.preventDefault(); toggle(o); }}>
                    <span aria-hidden="true">{checked ? "☑ " : "☐ "}</span>{o.label}
                  </li>
                );
              })}
          </ul>
        ) : null}
      </span>
      <span className="jk-hint" aria-live="polite">
        {selected.length} selected</span>
      {hint && !error ? <span className="jk-hint" id={`${inputId}-hint`}>{hint}</span> : null}
      {error ? <span className="jk-error" id={`${inputId}-error`} role="alert">{error}</span> : null}
    </div>
  );
}
export function TagInput({ label, values, defaultValues = [], onChange,
  placeholder = "Type and press Enter", hint, error, maxTags,
  allowDuplicates = false }: {
  label: string; values?: string[]; defaultValues?: string[];
  onChange?: (values: string[]) => void; placeholder?: string;
  hint?: string; error?: string; maxTags?: number; allowDuplicates?: boolean;
}) {
  const inputId = useId();
  const [internal, setInternal] = useState<string[]>(defaultValues);
  const tags = values ?? internal;
  const [draft, setDraft] = useState("");
  const [localError, setLocalError] = useState("");
  const shownError = error ?? (localError || undefined);
  const setTags = (next: string[]) => {
    if (values === undefined) setInternal(next);
    onChange?.(next);
  };
  const add = (raw: string) => {
    const tag = raw.trim().replace(/,$/, "");
    if (!tag) return;
    if (!allowDuplicates
      && tags.some((t) => t.toLowerCase() === tag.toLowerCase())) {
      setLocalError(`“${tag}” is already added. Type a different tag.`);
      return;
    }
    if (maxTags !== undefined && tags.length >= maxTags) {
      setLocalError(`You can add at most ${maxTags} tags. Remove one first.`);
      return;
    }
    setLocalError(""); setTags([...tags, tag]); setDraft("");
  };
  return (
    <div className="jk-field">
      <label htmlFor={inputId}>{label}</label>
      <span className="jk-tag-input">
        {tags.map((t) => (
          <Chip key={t} removeLabel={`Remove tag ${t}`}
            onRemove={() => setTags(tags.filter((x) => x !== t))}>{t}</Chip>
        ))}
        <input id={inputId} className="jk-tag-input__field" value={draft}
          placeholder={tags.length ? "" : placeholder} autoComplete="off"
          aria-invalid={shownError ? true : undefined}
          aria-describedby={shownError ? `${inputId}-error`
            : hint ? `${inputId}-hint` : undefined}
          onChange={(e) => {
            if (e.target.value.endsWith(",")) add(e.target.value);
            else setDraft(e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") { e.preventDefault(); add(draft); }
            if (e.key === "Backspace" && !draft && tags.length)
              setTags(tags.slice(0, -1));
          }}
          onBlur={() => add(draft)} />
      </span>
      {hint && !shownError
        ? <span className="jk-hint" id={`${inputId}-hint`}>{hint}</span> : null}
      {shownError
        ? <span className="jk-error" id={`${inputId}-error`} role="alert">{shownError}</span>
        : null}
    </div>
  );
}

/* ---------- ColorPicker / DualRangeSlider ---------- */
export function ColorPicker({ label, value, defaultValue = "#f59e0b",
  onChange, swatches = [], hint, error }: {
  label: string; value?: string; defaultValue?: string;
  onChange?: (hex: string) => void; swatches?: string[];
  hint?: string; error?: string;
}) {
  const base = useId();
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;
  const [hexText, setHexText] = useState(current);
  const [localError, setLocalError] = useState("");
  const shownError = error ?? (localError || undefined);
  const apply = (hex: string) => {
    const clean = hex.startsWith("#") ? hex : `#${hex}`;
    if (!/^#[0-9a-fA-F]{6}$/.test(clean)) {
      setLocalError("Enter a 6-digit hex colour like #F59E0B.");
      return;
    }
    setLocalError(""); setHexText(clean.toUpperCase());
    if (value === undefined) setInternal(clean);
    onChange?.(clean);
  };
  return (
    <div className="jk-field">
      <label htmlFor={`${base}-hex`}>{label}</label>
      <span className="jk-color-picker">
        <input type="color" className="jk-color-picker__swatch-input"
          aria-label={`${label} colour well`} value={current}
          onChange={(e) => apply(e.target.value)} />
        <input id={`${base}-hex`} className="jk-input jk-color-picker__hex"
          value={hexText} spellCheck={false} autoComplete="off"
          aria-invalid={shownError ? true : undefined}
          aria-describedby={shownError ? `${base}-error`
            : hint ? `${base}-hint` : undefined}
          onChange={(e) => setHexText(e.target.value)}
          onBlur={() => apply(hexText)}
          onKeyDown={(e) => { if (e.key === "Enter") {
            e.preventDefault(); apply(hexText); } }} />
        <span className="jk-muted">{current.toUpperCase()}</span>
      </span>
      {swatches.length ? (
        <span className="jk-color-picker__swatches" role="group"
          aria-label={`${label} preset colours`}>
          {swatches.map((s) => {
            const active = s.toLowerCase() === current.toLowerCase();
            return (
              <button key={s} type="button" className="jk-color-picker__swatch"
                style={{ background: s }} aria-pressed={active}
                aria-label={`Use colour ${s}${active ? ", selected" : ""}`}
                onClick={() => apply(s)}>
                {active ? <span aria-hidden="true">✓</span> : null}
              </button>
            );
          })}
        </span>
      ) : null}
      {hint && !shownError
        ? <span className="jk-hint" id={`${base}-hint`}>{hint}</span> : null}
      {shownError
        ? <span className="jk-error" id={`${base}-error`} role="alert">{shownError}</span>
        : null}
    </div>
  );
}
export function DualRangeSlider({ label, min = 0, max = 100, step = 1,
  value, defaultValue, onChange, formatValue = (v) => String(v) }: {
  label: string; min?: number; max?: number; step?: number;
  value?: [number, number]; defaultValue?: [number, number];
  onChange?: (range: [number, number]) => void;
  formatValue?: (v: number) => string;
}) {
  const base = useId();
  const [internal, setInternal] = useState<[number, number]>(
    defaultValue ?? [min, max]);
  const [lo, hi] = value ?? internal;
  const apply = (next: [number, number]) => {
    const clamped: [number, number] = [
      clampNum(Math.min(next[0], next[1]), min, max),
      clampNum(Math.max(next[0], next[1]), min, max)];
    if (value === undefined) setInternal(clamped);
    onChange?.(clamped);
  };
  const pct = (v: number) => ((v - min) / Math.max(1, max - min)) * 100;
  return (
    <fieldset className="jk-dual-range">
      <legend className="jk-label">{label}: {formatValue(lo)} – {formatValue(hi)}</legend>
      <div className="jk-dual-range__track" aria-hidden="true">
        <span style={{ insetInlineStart: `${pct(lo)}%`,
          width: `${Math.max(0, pct(hi) - pct(lo))}%` }} />
      </div>
      <label htmlFor={`${base}-min`}>Minimum {label}</label>
      <input id={`${base}-min`} type="range" className="jk-slider"
        min={min} max={max} step={step} value={lo}
        aria-valuetext={formatValue(lo)}
        onChange={(e) => apply([Math.min(Number(e.target.value), hi), hi])} />
      <label htmlFor={`${base}-max`}>Maximum {label}</label>
      <input id={`${base}-max`} type="range" className="jk-slider"
        min={min} max={max} step={step} value={hi}
        aria-valuetext={formatValue(hi)}
        onChange={(e) => apply([lo, Math.max(Number(e.target.value), lo)])} />
      <span className="jk-row" style={{ justifyContent: "space-between" }}>
        <output>{formatValue(lo)}</output><output>{formatValue(hi)}</output>
      </span>
    </fieldset>
  );
}

/* ---------- Countdown / Marquee ---------- */
export function Countdown({ target, label = "Countdown", onComplete,
  completeText = "Time is up" }: {
  target: Date | string | number; label?: string;
  onComplete?: () => void; completeText?: string;
}) {
  const targetMs = target instanceof Date ? target.getTime()
    : typeof target === "number" ? target : new Date(target).getTime();
  const [now, setNow] = useState(() => Date.now());
  const doneRef = useRef(false);
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const remaining = Math.max(0, targetMs - now);
  const done = remaining <= 0;
  useEffect(() => {
    if (done && !doneRef.current) { doneRef.current = true; onComplete?.(); }
    if (!done) doneRef.current = false;
  }, [done, onComplete]);
  const totalSec = Math.floor(remaining / 1000);
  const parts = [
    { v: Math.floor(totalSec / 86400), unit: "days" },
    { v: Math.floor((totalSec % 86400) / 3600), unit: "hours" },
    { v: Math.floor((totalSec % 3600) / 60), unit: "minutes" },
    { v: totalSec % 60, unit: "seconds" },
  ];
  // Screen readers get a polite update at most once a minute, not every second.
  const minuteBucket = Math.ceil(remaining / 60000);
  return (
    <div className="jk-countdown" role="timer" aria-label={label}>
      <span className="jk-countdown__label">{label}</span>
      {done ? <span className="jk-countdown__done">{completeText}</span> : (
        <span className="jk-countdown__parts" aria-hidden="true">
          {parts.map((p) => (
            <span key={p.unit} className="jk-countdown__part">
              <strong>{String(p.v).padStart(2, "0")}</strong>
              <span>{p.unit}</span>
            </span>
          ))}
        </span>
      )}
      <span className="jk-sr-only" aria-live="polite">
        {done ? completeText
          : `${label}: about ${minuteBucket} ${minuteBucket === 1 ? "minute" : "minutes"} remaining`}
      </span>
    </div>
  );
}
export function Marquee({ items, label, durationSeconds = 30 }: {
  items: React.ReactNode[]; label: string; durationSeconds?: number;
}) {
  return (
    <div className="jk-marquee" role="region" aria-label={label} tabIndex={0}>
      <div className="jk-marquee__track"
        style={{ animationDuration: `${Math.max(5, durationSeconds)}s` }}>
        <span className="jk-marquee__group">
          {items.map((item, i) => (
            <span key={i} className="jk-marquee__item">{item}</span>))}
        </span>
        <span className="jk-marquee__group" aria-hidden="true">
          {items.map((item, i) => (
            <span key={i} className="jk-marquee__item">{item}</span>))}
        </span>
      </div>
    </div>
  );
}

/* ---------- Testimonial / Faq ---------- */
export function Testimonial({ quote, author, role, avatarSrc, rating }: {
  quote: React.ReactNode; author: string; role?: string;
  avatarSrc?: string; /** 0-5 */ rating?: number;
}) {
  return (
    <figure className="jk-testimonial">
      {rating !== undefined ? <Rating value={rating} label="Rating" /> : null}
      <blockquote className="jk-testimonial__quote">{quote}</blockquote>
      <figcaption className="jk-testimonial__author">
        <Avatar name={author} src={avatarSrc} />
        <span><strong>{author}</strong>
          {role ? <span className="jk-muted"> — {role}</span> : null}</span>
      </figcaption>
    </figure>
  );
}
export function Faq({ items, label = "Frequently asked questions",
  allowMultiple = false, heading }: {
  items: Array<{ id: string; question: string; answer: React.ReactNode }>;
  label?: string; allowMultiple?: boolean; heading?: string;
}) {
  return (
    <section className="jk-faq" aria-label={label}>
      {heading ? <h2 className="jk-faq__heading">{heading}</h2> : null}
      <Accordion allowMultiple={allowMultiple}
        items={items.map((i) => ({
          id: i.id, title: i.question, content: i.answer }))} />
    </section>
  );
}

/* ---------- Forms: Newsletter / Auth / Checkout ----------
   No real submission: validate locally, show a ValidationSummary that
   receives focus, then call onSubmit with typed values. */
const emailError = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ? "" : "Enter a valid email like name@example.com.";
function useSummaryFocus(errors: FieldError[], attempts: number, id: string) {
  useEffect(() => {
    if (attempts > 0 && errors.length)
      document.getElementById(id)?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempts]);
}
export interface NewsletterValues { email: string }
export function NewsletterForm({ onSubmit, onError, title = "Get our newsletter",
  description, submitLabel = "Subscribe", emailLabel = "Email address" }: {
  onSubmit?: (values: NewsletterValues) => void;
  onError?: (errors: FieldError[]) => void;
  title?: string; description?: React.ReactNode;
  submitLabel?: string; emailLabel?: string;
}) {
  const base = useId();
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<FieldError[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [done, setDone] = useState(false);
  useSummaryFocus(errors, attempts, `${base}-summary`);
  if (done) return (
    <div className="jk-form-card" role="status">
      <strong>Thanks for subscribing.</strong>
      <p className="jk-muted">We will email {email} when there is news.</p>
    </div>
  );
  return (
    <form className="jk-form-card" noValidate aria-label={title}
      onSubmit={(e) => {
        e.preventDefault(); setAttempts((a) => a + 1);
        const err = emailError(email);
        const next = err ? [{ fieldId: `${base}-email`, message: err }] : [];
        setErrors(next);
        if (next.length) { onError?.(next); return; }
        onSubmit?.({ email: email.trim() }); setDone(true);
      }}>
      <h2 className="jk-form-card__title">{title}</h2>
      {description ? <p className="jk-muted">{description}</p> : null}
      <ValidationSummary id={`${base}-summary`} errors={errors} />
      <Input id={`${base}-email`} label={emailLabel} type="email" name="email"
        autoComplete="email" required value={email}
        placeholder="name@example.com"
        error={errors[0]?.message}
        onChange={(e) => setEmail(e.target.value)} />
      <Button type="submit" variant="primary" block>{submitLabel}</Button>
    </form>
  );
}
export interface AuthValues { name?: string; email: string; password: string;
  remember: boolean; mode: "signin" | "signup" }
export function AuthForm({ mode: modeProp, defaultMode = "signin", onModeChange,
  onSubmit, onError, forgotPasswordHref }: {
  mode?: "signin" | "signup"; defaultMode?: "signin" | "signup";
  onModeChange?: (mode: "signin" | "signup") => void;
  onSubmit?: (values: AuthValues) => void;
  onError?: (errors: FieldError[]) => void; forgotPasswordHref?: string;
}) {
  const base = useId();
  const [internalMode, setInternalMode] = useState(defaultMode);
  const mode = modeProp ?? internalMode;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<FieldError[]>([]);
  const [attempts, setAttempts] = useState(0);
  useSummaryFocus(errors, attempts, `${base}-summary`);
  const setMode = (m: "signin" | "signup") => {
    if (modeProp === undefined) setInternalMode(m);
    setErrors([]); onModeChange?.(m);
  };
  const errFor = (field: string) =>
    errors.find((e) => e.fieldId === `${base}-${field}`)?.message;
  return (
    <form className="jk-form-card" noValidate
      aria-label={mode === "signin" ? "Sign in" : "Create account"}
      onSubmit={(e) => {
        e.preventDefault(); setAttempts((a) => a + 1);
        const next: FieldError[] = [];
        if (mode === "signup" && !name.trim())
          next.push({ fieldId: `${base}-name`,
            message: "Enter your name so we know what to call you." });
        const ee = emailError(email);
        if (ee) next.push({ fieldId: `${base}-email`, message: ee });
        if (password.length < 8)
          next.push({ fieldId: `${base}-password`,
            message: "Use a password of at least 8 characters." });
        setErrors(next);
        if (next.length) { onError?.(next); return; }
        onSubmit?.({ name: mode === "signup" ? name.trim() : undefined,
          email: email.trim(), password, remember, mode });
      }}>
      <h2 className="jk-form-card__title">
        {mode === "signin" ? "Sign in" : "Create account"}</h2>
      <SegmentedControl label="Authentication mode" value={mode}
        onChange={setMode} options={[
          { value: "signin", label: "Sign in" },
          { value: "signup", label: "Sign up" }]} />
      <ValidationSummary id={`${base}-summary`} errors={errors} />
      {mode === "signup" ? (
        <Input id={`${base}-name`} label="Full name" name="name"
          autoComplete="name" required value={name} error={errFor("name")}
          onChange={(e) => setName(e.target.value)} />
      ) : null}
      <Input id={`${base}-email`} label="Email address" type="email" name="email"
        autoComplete="email" required value={email} error={errFor("email")}
        placeholder="name@example.com"
        onChange={(e) => setEmail(e.target.value)} />
      <PasswordInput id={`${base}-password`} label="Password" name="password"
        required value={password} error={errFor("password")}
        showStrength={mode === "signup"}
        autoComplete={mode === "signup" ? "new-password" : "current-password"}
        hint={mode === "signup"
          ? "At least 8 characters. Longer is stronger." : undefined}
        onChange={(e) => setPassword(e.target.value)} />
      <span className="jk-row" style={{ justifyContent: "space-between" }}>
        <Checkbox label="Remember me" checked={remember}
          onChange={(e) => setRemember(e.target.checked)} />
        {mode === "signin" && forgotPasswordHref
          ? <TextLink href={safeUrl(forgotPasswordHref)}>Forgot password?</TextLink> : null}
      </span>
      <Button type="submit" variant="primary" block>
        {mode === "signin" ? "Sign in" : "Create account"}</Button>
    </form>
  );
}
export interface CheckoutValues {
  email: string; name: string; address: string; city: string;
  postalCode: string; country: string; cardNumber: string;
  expiry: string; cvc: string;
}
export function CheckoutForm({ onSubmit, onError, submitLabel = "Pay now",
  summary }: {
  onSubmit?: (values: CheckoutValues) => void;
  onError?: (errors: FieldError[]) => void; submitLabel?: string;
  summary?: React.ReactNode;
}) {
  const base = useId();
  const [values, setValues] = useState<CheckoutValues>({
    email: "", name: "", address: "", city: "", postalCode: "",
    country: "", cardNumber: "", expiry: "", cvc: "" });
  const [errors, setErrors] = useState<FieldError[]>([]);
  const [attempts, setAttempts] = useState(0);
  useSummaryFocus(errors, attempts, `${base}-summary`);
  const set = (key: keyof CheckoutValues, v: string) =>
    setValues((prev) => ({ ...prev, [key]: v }));
  const errFor = (field: string) =>
    errors.find((e) => e.fieldId === `${base}-${field}`)?.message;
  const field = (key: keyof CheckoutValues, label: string,
    props: Partial<InputProps>) => (
    <Input id={`${base}-${key}`} label={label} name={key} required
      value={values[key]} error={errFor(key)}
      onChange={(e) => set(key, e.target.value)} {...props} />
  );
  return (
    <form className="jk-form-card jk-checkout" noValidate aria-label="Checkout"
      onSubmit={(e) => {
        e.preventDefault(); setAttempts((a) => a + 1);
        const next: FieldError[] = [];
        const req = (key: keyof CheckoutValues, message: string) => {
          if (!values[key].trim())
            next.push({ fieldId: `${base}-${key}`, message });
        };
        const ee = emailError(values.email);
        if (ee) next.push({ fieldId: `${base}-email`, message: ee });
        req("name", "Enter the full name for delivery.");
        req("address", "Enter the street address for delivery.");
        req("city", "Enter the city for delivery.");
        req("postalCode", "Enter the postal code for delivery.");
        req("country", "Enter the country for delivery.");
        const digits = values.cardNumber.replace(/\D/g, "");
        if (digits.length < 12 || digits.length > 19)
          next.push({ fieldId: `${base}-cardNumber`,
            message: "Enter the 12–19 digit card number, without letters." });
        const exp = /^(\d{2})\/(\d{2})$/.exec(values.expiry.trim());
        const expOk = exp && Number(exp[1]) >= 1 && Number(exp[1]) <= 12
          && new Date(2000 + Number(exp[2]), Number(exp[1]), 0) >= new Date();
        if (!expOk)
          next.push({ fieldId: `${base}-expiry`,
            message: "Enter a future expiry date as MM/YY, like 08/28." });
        if (!/^\d{3,4}$/.test(values.cvc.trim()))
          next.push({ fieldId: `${base}-cvc`,
            message: "Enter the 3–4 digit security code from the card." });
        setErrors(next);
        if (next.length) { onError?.(next); return; }
        onSubmit?.({ ...values, cardNumber: digits });
      }}>
      <h2 className="jk-form-card__title">Checkout</h2>
      <ValidationSummary id={`${base}-summary`} errors={errors} />
      <fieldset className="jk-checkout__section">
        <legend>Contact and delivery</legend>
        {field("email", "Email address",
          { type: "email", autoComplete: "email", placeholder: "name@example.com" })}
        {field("name", "Full name", { autoComplete: "name" })}
        {field("address", "Street address", { autoComplete: "street-address" })}
        <span className="jk-checkout__row">
          {field("city", "City", { autoComplete: "address-level2" })}
          {field("postalCode", "Postal code", { autoComplete: "postal-code" })}
        </span>
        {field("country", "Country", { autoComplete: "country-name" })}
      </fieldset>
      <fieldset className="jk-checkout__section">
        <legend>Payment</legend>
        <Input id={`${base}-cardNumber`} label="Card number" name="cardNumber"
          required inputMode="numeric" autoComplete="cc-number"
          placeholder="1234 5678 9012 3456" value={values.cardNumber}
          error={errFor("cardNumber")}
          onChange={(e) => set("cardNumber",
            e.target.value.replace(/\D/g, "").slice(0, 19)
              .replace(/(\d{4})(?=\d)/g, "$1 "))} />
        <span className="jk-checkout__row">
          {field("expiry", "Expiry (MM/YY)",
            { autoComplete: "cc-exp", placeholder: "MM/YY", inputMode: "numeric" })}
          {field("cvc", "Security code",
            { autoComplete: "cc-csc", inputMode: "numeric", placeholder: "CVC" })}
        </span>
      </fieldset>
      {summary ? <div className="jk-checkout__summary">{summary}</div> : null}
      <Button type="submit" variant="primary" block>{submitLabel}</Button>
      <p className="jk-hint">Demo form only — nothing is charged or sent.</p>
    </form>
  );
}

/* ---------- Invoice / ProfileCard ---------- */
export interface InvoiceItem { id: string; description: string;
  quantity: number; unitPrice: number }
export function Invoice({ number, issuer, billedTo, issueDate, dueDate,
  items, currency = "USD", locale, taxRate = 0, discount = 0,
  status, notes }: {
  number: string; issuer: React.ReactNode; billedTo: React.ReactNode;
  issueDate?: string; dueDate?: string; items: InvoiceItem[];
  currency?: string; locale?: string; /** e.g. 0.05 for 5% */ taxRate?: number;
  discount?: number; status?: string; notes?: React.ReactNode;
}) {
  const money = (v: number) => new Intl.NumberFormat(locale,
    { style: "currency", currency }).format(v);
  const subtotal = items.reduce((s, i) => s + i.quantity * i.unitPrice, 0);
  const tax = Math.max(0, subtotal - discount) * taxRate;
  const total = subtotal - discount + tax;
  return (
    <article className="jk-invoice" aria-label={`Invoice ${number}`}>
      <header className="jk-invoice__head">
        <span><h2 className="jk-invoice__title">Invoice {number}</h2>
          {issueDate ? <span className="jk-muted">Issued {issueDate}</span> : null}
          {dueDate ? <span className="jk-muted"> · Due {dueDate}</span> : null}</span>
        {status ? <Badge tone="accent">{status}</Badge> : null}
      </header>
      <div className="jk-invoice__parties">
        <div><h3>From</h3><div>{issuer}</div></div>
        <div><h3>Billed to</h3><div>{billedTo}</div></div>
      </div>
      <div className="jk-table-wrap">
        <table className="jk-table">
          <caption>Invoice {number} items</caption>
          <thead><tr>
            <th scope="col">Description</th>
            <th scope="col" data-numeric="true">Qty</th>
            <th scope="col" data-numeric="true">Unit price</th>
            <th scope="col" data-numeric="true">Amount</th>
          </tr></thead>
          <tbody>
            {items.map((i) => (
              <tr key={i.id}><td>{i.description}</td>
                <td data-numeric="true">{i.quantity}</td>
                <td data-numeric="true">{money(i.unitPrice)}</td>
                <td data-numeric="true">{money(i.quantity * i.unitPrice)}</td></tr>
            ))}
          </tbody>
          <tfoot>
            <tr><th scope="row" colSpan={3}>Subtotal</th>
              <td data-numeric="true">{money(subtotal)}</td></tr>
            {discount ? <tr><th scope="row" colSpan={3}>Discount</th>
              <td data-numeric="true">−{money(discount)}</td></tr> : null}
            {taxRate ? <tr><th scope="row" colSpan={3}>
              Tax ({Math.round(taxRate * 100)}%)</th>
              <td data-numeric="true">{money(tax)}</td></tr> : null}
            <tr className="jk-invoice__total"><th scope="row" colSpan={3}>Total due</th>
              <td data-numeric="true">{money(total)}</td></tr>
          </tfoot>
        </table>
      </div>
      {notes ? <p className="jk-muted">{notes}</p> : null}
    </article>
  );
}
export function ProfileCard({ name, role, bio, avatarSrc, coverSrc, stats,
  actions, links }: {
  name: string; role?: string; bio?: React.ReactNode; avatarSrc?: string;
  coverSrc?: string;
  stats?: Array<{ label: string; value: React.ReactNode }>;
  actions?: React.ReactNode;
  links?: Array<{ label: string; href: string }>;
}) {
  return (
    <article className="jk-profile-card" aria-label={`Profile of ${name}`}>
      {coverSrc ? <img className="jk-profile-card__cover" src={safeUrl(coverSrc,{allowDataImage:true})} alt="" /> : null}
      <div className="jk-profile-card__body">
        <Avatar name={name} src={avatarSrc} size="lg" />
        <h2 className="jk-profile-card__name">{name}</h2>
        {role ? <p className="jk-muted">{role}</p> : null}
        {bio ? <div className="jk-profile-card__bio">{bio}</div> : null}
        {stats?.length ? (
          <dl className="jk-profile-card__stats">
            {stats.map((s) => (
              <span key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></span>
            ))}
          </dl>) : null}
        {links?.length ? (
          <span className="jk-row">
            {links.map((l) => <TextLink key={l.href + l.label} href={safeUrl(l.href)}>
              {l.label}</TextLink>)}
          </span>) : null}
        {actions ? <div className="jk-row">{actions}</div> : null}
      </div>
    </article>
  );
}

/* ---------- NotificationCenter / ActivityFeed / Leaderboard ---------- */
export interface NotificationItem {
  id: string; title: React.ReactNode; body?: React.ReactNode; time?: string;
  read?: boolean; href?: string;
}
export function NotificationCenter({ items, label = "Notifications",
  onMarkRead, onMarkAllRead, onDismiss }: {
  items: NotificationItem[]; label?: string;
  onMarkRead?: (id: string) => void; onMarkAllRead?: () => void;
  onDismiss?: (id: string) => void;
}) {
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [localRead, setLocalRead] = useState<string[]>([]);
  const [dismissed, setDismissed] = useState<string[]>([]);
  const isRead = (i: NotificationItem) => Boolean(i.read) || localRead.includes(i.id);
  const visible = items.filter((i) => !dismissed.includes(i.id)
    && (filter === "all" || !isRead(i)));
  const unread = items.filter((i) => !dismissed.includes(i.id) && !isRead(i)).length;
  const markRead = (id: string) => {
    setLocalRead((prev) => [...prev, id]); onMarkRead?.(id);
  };
  return (
    <section className="jk-notifications" aria-label={label}>
      <header className="jk-notifications__head">
        <h2>{label} {unread ? <Badge tone="accent">{unread} unread</Badge> : null}</h2>
        {unread && onMarkAllRead ? (
          <button type="button" className="jk-text-button"
            onClick={() => { setLocalRead(items.map((i) => i.id));
              onMarkAllRead(); }}>Mark all read</button>
        ) : null}
      </header>
      <SegmentedControl label="Notification filter" value={filter}
        onChange={(v: "all" | "unread") => setFilter(v)} options={[
          { value: "all", label: "All" },
          { value: "unread", label: `Unread (${unread})` }]} />
      {visible.length === 0 ? (
        <EmptyState title={filter === "unread" ? "All caught up" : "No notifications"}
          body={filter === "unread"
            ? "You have no unread notifications."
            : "New notifications will appear here."} />
      ) : (
        <ul className="jk-notifications__list">
          {visible.map((i) => {
            const read = isRead(i);
            const title = i.href
              ? <TextLink href={safeUrl(i.href)} onClick={() => markRead(i.id)}>{i.title}</TextLink>
              : <strong>{i.title}</strong>;
            return (
              <li key={i.id} className="jk-notifications__item"
                data-read={read || undefined}>
                <span className="jk-notifications__dot" aria-hidden="true">
                  {read ? "○" : "●"}</span>
                <span className="jk-notifications__main">
                  {title}
                  {!read ? <span className="jk-sr-only"> (unread)</span> : null}
                  {i.body ? <span className="jk-muted">{i.body}</span> : null}
                  {i.time ? <time className="jk-hint">{i.time}</time> : null}
                </span>
                {!read ? (
                  <button type="button" className="jk-text-button"
                    onClick={() => markRead(i.id)}>Mark read</button>
                ) : null}
                {onDismiss ? (
                  <IconButton label="Dismiss notification"
                    onClick={() => { setDismissed((p) => [...p, i.id]);
                      onDismiss(i.id); }}>×</IconButton>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
export interface ActivityItem {
  id: string; actor: string; action: React.ReactNode; time?: string;
  avatarSrc?: string; detail?: React.ReactNode;
}
export function ActivityFeed({ items, label = "Activity",
  emptyText = "No activity yet. Actions will appear here as they happen." }: {
  items: ActivityItem[]; label?: string; emptyText?: string;
}) {
  return (
    <section className="jk-activity" aria-label={label}>
      {items.length === 0
        ? <EmptyState title="Nothing yet" body={emptyText} />
        : (
          <ol className="jk-activity__list">
            {items.map((i) => (
              <li key={i.id} className="jk-activity__item">
                <Avatar name={i.actor} src={i.avatarSrc} size="sm" />
                <span className="jk-activity__main">
                  <span><strong>{i.actor}</strong> {i.action}</span>
                  {i.detail ? <span className="jk-muted">{i.detail}</span> : null}
                  {i.time ? <time className="jk-hint">{i.time}</time> : null}
                </span>
              </li>
            ))}
          </ol>
        )}
    </section>
  );
}
export interface LeaderboardEntry {
  id: string; name: string; score: number; avatarSrc?: string;
  delta?: number; current?: boolean;
}
export function Leaderboard({ entries, label = "Leaderboard",
  scoreLabel = "points", formatScore = (v) => v.toLocaleString() }: {
  entries: LeaderboardEntry[]; label?: string; scoreLabel?: string;
  formatScore?: (v: number) => string;
}) {
  const ranked = [...entries].sort((a, b) => b.score - a.score);
  return (
    <section className="jk-leaderboard" aria-label={label}>
      <h2 className="jk-leaderboard__title">{label}</h2>
      {ranked.length === 0
        ? <EmptyState title="No entries yet"
            body="Scores will appear here once people start playing." />
        : (
          <ol className="jk-leaderboard__list">
            {ranked.map((e, i) => (
              <li key={e.id} className="jk-leaderboard__item"
                aria-current={e.current ? "true" : undefined}
                data-current={e.current || undefined}>
                <span className="jk-leaderboard__rank">
                  {i + 1}<span className="jk-sr-only">.</span></span>
                <Avatar name={e.name} src={e.avatarSrc} size="sm" />
                <span className="jk-leaderboard__name">{e.name}
                  {e.current ? <> <Badge tone="accent">You</Badge></> : null}</span>
                {e.delta !== undefined ? (
                  <span className="jk-muted">
                    {e.delta > 0 ? `▲ ${e.delta}` : e.delta < 0
                      ? `▼ ${Math.abs(e.delta)}` : "— 0"}
                    <span className="jk-sr-only">
                      {e.delta > 0 ? " places up" : e.delta < 0
                        ? " places down" : " no change"}</span>
                  </span>) : null}
                <strong>{formatScore(e.score)}
                  <span className="jk-sr-only"> {scoreLabel}</span></strong>
              </li>
            ))}
          </ol>
        )}
    </section>
  );
}

/* ---------- WeatherWidget / MusicCard ---------- */
export interface WeatherPeriod { label: string; temp: number; condition?: string }
export function WeatherWidget({ location, temp, condition, high, low,
  unit: unitProp, defaultUnit = "C", onUnitChange, periods = [], updatedAt }: {
  location: string; /** in the selected unit's base: Celsius */ temp: number;
  condition: string; high?: number; low?: number;
  unit?: "C" | "F"; defaultUnit?: "C" | "F";
  onUnitChange?: (unit: "C" | "F") => void;
  periods?: WeatherPeriod[]; updatedAt?: string;
}) {
  const [internal, setInternal] = useState<"C" | "F">(defaultUnit);
  const unit = unitProp ?? internal;
  const conv = (c: number) => Math.round(unit === "C" ? c : c * 9 / 5 + 32);
  return (
    <section className="jk-weather"
      aria-label={`Weather in ${location}: ${conv(temp)} degrees ${unit === "C" ? "Celsius" : "Fahrenheit"}, ${condition}`}>
      <header className="jk-weather__head">
        <span><strong>{location}</strong>
          <span className="jk-muted"> {condition}</span></span>
        <SegmentedControl label="Temperature unit" value={unit}
          onChange={(u) => { if (unitProp === undefined) setInternal(u);
            onUnitChange?.(u); }}
          options={[{ value: "C", label: "°C" }, { value: "F", label: "°F" }]} />
      </header>
      <p className="jk-weather__temp">{conv(temp)}°{unit}</p>
      {high !== undefined || low !== undefined ? (
        <p className="jk-muted">
          {high !== undefined ? <>High {conv(high)}° </> : null}
          {low !== undefined ? <>· Low {conv(low)}°</> : null}</p>
      ) : null}
      {periods.length ? (
        <ul className="jk-weather__periods">
          {periods.map((p) => (
            <li key={p.label}><span>{p.label}</span>
              <strong>{conv(p.temp)}°</strong>
              {p.condition ? <span className="jk-muted">{p.condition}</span> : null}
            </li>
          ))}
        </ul>) : null}
      {updatedAt ? <p className="jk-hint">Updated {updatedAt}</p> : null}
    </section>
  );
}
const formatClock = (sec: number) => {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60); const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
};
export function MusicCard({ title, artist, coverSrc, src, album }: {
  title: string; artist: string; coverSrc?: string; src?: string;
  album?: string;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const seekId = useId();
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const toggle = () => {
    const el = audioRef.current; if (!el) return;
    if (el.paused) { void el.play().catch(() => setPlaying(false)); }
    else el.pause();
  };
  return (
    <article className="jk-music-card" aria-label={`${title} by ${artist}`}>
      {coverSrc
        ? <img className="jk-music-card__cover" src={safeUrl(coverSrc,{allowDataImage:true})}
            alt={`${album ?? title} cover art`} />
        : <span className="jk-music-card__cover jk-music-card__cover--empty"
            aria-hidden="true">♪</span>}
      <div className="jk-music-card__main">
        <strong>{title}</strong>
        <span className="jk-muted">{artist}{album ? ` · ${album}` : ""}</span>
        <span className="jk-music-card__controls">
          <button type="button" className="jk-icon-button"
            aria-label={playing ? `Pause ${title}` : `Play ${title}`}
            aria-pressed={playing} disabled={!src}
            title={!src ? "No audio source provided" : undefined}
            onClick={toggle}>
            <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span></button>
          <label className="jk-sr-only" htmlFor={seekId}>Seek in {title}</label>
          <input id={seekId} type="range" className="jk-slider jk-music-card__seek"
            min={0} max={duration || 0} step={1} value={time} disabled={!src}
            aria-valuetext={`${formatClock(time)} of ${formatClock(duration)}`}
            onChange={(e) => { const v = Number(e.target.value);
              setTime(v); if (audioRef.current) audioRef.current.currentTime = v; }} />
          <span className="jk-muted">
            {formatClock(time)} / {formatClock(duration)}</span>
        </span>
        {!src ? <span className="jk-hint">No audio source provided.</span> : null}
        {src ? (
          <audio ref={audioRef} src={safeUrl(src)} preload="metadata"
            aria-label={`${title} by ${artist}`}
            onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}>
            Your browser cannot play this audio.
            <a href={safeUrl(src)}>Download the track instead</a>.
          </audio>
        ) : null}
      </div>
    </article>
  );
}

/* ---------- Banner / CookieConsent ---------- */
export function Banner({ tone = "info", title, children, action,
  dismissible, onDismiss, dismissLabel = "Dismiss banner" }: {
  tone?: "info" | "success" | "danger" | "warning"; title?: string;
  children: React.ReactNode; action?: React.ReactNode;
  dismissible?: boolean; onDismiss?: () => void; dismissLabel?: string;
}) {
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;
  const mark = { info: "i", success: "✓", danger: "!", warning: "!" }[tone];
  return (
    <div className={cx("jk-banner", tone !== "info" && `jk-banner--${tone}`)}
      role={tone === "danger" ? "alert" : "status"}>
      <span className="jk-banner__mark" aria-hidden="true">{mark}</span>
      <div className="jk-banner__body">
        {title ? <strong>{title}</strong> : null}
        <div>{children}</div>
      </div>
      {action}
      {dismissible || onDismiss ? (
        <IconButton label={dismissLabel}
          onClick={() => { setHidden(true); onDismiss?.(); }}>×</IconButton>
      ) : null}
    </div>
  );
}
export function CookieConsent({ open, defaultOpen = true, onAccept, onReject,
  onCustomize, policyHref, title = "Cookies on this site",
  children }: {
  open?: boolean; defaultOpen?: boolean;
  onAccept?: () => void; onReject?: () => void; onCustomize?: () => void;
  policyHref?: string; title?: string; children?: React.ReactNode;
}) {
  const [internal, setInternal] = useState(defaultOpen);
  const shown = open ?? internal;
  if (!shown) return null;
  const close = (fn?: () => void) => {
    if (open === undefined) setInternal(false);
    fn?.();
  };
  return (
    <section className="jk-cookie-consent" role="region" aria-label={title}>
      <div className="jk-cookie-consent__body">
        <strong>{title}</strong>
        <p className="jk-muted">
          {children ?? "We use cookies to run this site and understand how it is used. You can accept or reject non-essential cookies."}
          {policyHref ? <> <TextLink href={safeUrl(policyHref)}>Read the cookie policy</TextLink>.</> : null}
        </p>
      </div>
      <div className="jk-cookie-consent__actions">
        {onCustomize ? (
          <Button onClick={() => close(onCustomize)}>Customise</Button>) : null}
        <Button onClick={() => close(onReject)}>Reject non-essential</Button>
        <Button variant="primary" onClick={() => close(onAccept)}>
          Accept all</Button>
      </div>
    </section>
  );
}

/* ---------- BackToTop / ScrollProgress ---------- */
export function BackToTop({ label = "Back to top", threshold = 400 }: {
  label?: string; threshold?: number;
}) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  if (!visible) return null;
  return (
    <button type="button" className="jk-back-to-top" aria-label={label}
      onClick={() => {
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      }}>
      <span aria-hidden="true">↑</span><span>{label}</span>
    </button>
  );
}
export function ScrollProgress({ label = "Reading progress" }: {
  label?: string;
}) {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPct(max > 0 ? clampNum((window.scrollY / max) * 100, 0, 100) : 0);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf); raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <div className="jk-scroll-progress" role="progressbar" aria-label={label}
      aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)}>
      <span style={{ width: `${pct}%` }} />
    </div>
  );
}

/* ---------- ImageGallery / Lightbox ---------- */
export interface GalleryImage {
  src: string; alt: string; caption?: string; thumbSrc?: string;
}
export function ImageGallery({ images, label = "Image gallery", onSelect,
  enableLightbox = true }: {
  images: GalleryImage[]; label?: string;
  onSelect?: (image: GalleryImage, index: number) => void;
  enableLightbox?: boolean;
}) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  if (images.length === 0)
    return <EmptyState title="No images yet"
      body="Images you add will appear in this gallery." />;
  return (
    <>
      <ul className="jk-gallery" aria-label={label}>
        {images.map((img, i) => (
          <li key={`${img.src}-${i}`}>
            <button type="button" className="jk-gallery__item"
              aria-label={`View image ${i + 1} of ${images.length}: ${img.alt}`}
              onClick={() => { onSelect?.(img, i);
                if (enableLightbox) setLightbox(i); }}>
              <img src={safeUrl(img.thumbSrc ?? img.src,{allowDataImage:true})} alt="" loading="lazy" />
              {img.caption
                ? <span className="jk-gallery__caption">{img.caption}</span>
                : null}
            </button>
          </li>
        ))}
      </ul>
      {enableLightbox ? (
        <Lightbox images={images} open={lightbox !== null}
          index={lightbox ?? 0} onIndexChange={setLightbox}
          onClose={() => setLightbox(null)} label={label} />
      ) : null}
    </>
  );
}
export function Lightbox({ images, open, index, defaultIndex = 0,
  onIndexChange, onClose, label = "Image viewer" }: {
  images: GalleryImage[]; open: boolean; index?: number;
  defaultIndex?: number; onIndexChange?: (index: number) => void;
  onClose: () => void; label?: string;
}) {
  const [internal, setInternal] = useState(defaultIndex);
  const current = images.length
    ? clampNum(index ?? internal, 0, images.length - 1) : 0;
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const go = (i: number) => {
    if (!images.length) return;
    const next = ((i % images.length) + images.length) % images.length;
    if (index === undefined) setInternal(next);
    onIndexChange?.(next);
  };
  useEffect(() => {
    if (!open) return;
    restoreRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(current + (document.dir === "rtl" ? -1 : 1));
      if (e.key === "ArrowLeft") go(current + (document.dir === "rtl" ? 1 : -1));
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      restoreRef.current?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, current]);
  if (!open || images.length === 0) return null;
  const img = images[current];
  if (!img) return null;
  return (
    <div className="jk-lightbox-backdrop"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="jk-lightbox jk-rise" role="dialog" aria-modal="true"
        aria-label={`${label}: image ${current + 1} of ${images.length}`}>
        <div className="jk-lightbox__head">
          <span aria-live="polite">{current + 1} / {images.length}</span>
          <button ref={closeRef} type="button" className="jk-icon-button"
            aria-label="Close image viewer" onClick={onClose}>×</button>
        </div>
        <figure className="jk-lightbox__figure">
          <img src={safeUrl(img.src,{allowDataImage:true})} alt={img.alt} />
          {img.caption
            ? <figcaption className="jk-media-caption">{img.caption}</figcaption>
            : null}
        </figure>
        <div className="jk-lightbox__controls">
          <button type="button" className="jk-button"
            aria-label="Previous image" onClick={() => go(current - 1)}>
            ‹ Previous</button>
          <button type="button" className="jk-button"
            aria-label="Next image" onClick={() => go(current + 1)}>
            Next ›</button>
        </div>
      </div>
    </div>
  );
}
