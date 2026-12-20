/* Jazz UI Kit — i18n library, vanilla JS (no build step).
   English default, mother-tongue picker, NEVER device-locale.
   Usage:
     <script type="module">
       import { createI18n, localeJsonLoader } from "./src/i18n.vanilla.js";
       const i18n = createI18n({ loadMessages: localeJsonLoader("./locales") });
       i18n.t("welcome", { name: "Jazz" });
       await i18n.setLocale("hi"); // explicit user choice only
     </script> */

export const LOCALES = [
  ["en", "English", "English", "ltr"], ["hi", "Hindi", "हिन्दी", "ltr"],
  ["ar", "Arabic", "العربية", "rtl"], ["ur", "Urdu", "اردو", "rtl"],
  ["mr", "Marathi", "मराठी", "ltr"], ["ta", "Tamil", "தமிழ்", "ltr"],
  ["te", "Telugu", "తెలుగు", "ltr"], ["bn", "Bengali", "বাংলা", "ltr"],
  ["ml", "Malayalam", "മലയാളം", "ltr"], ["kn", "Kannada", "ಕನ್ನಡ", "ltr"],
  ["gu", "Gujarati", "ગુજરાતી", "ltr"], ["pa", "Punjabi", "ਪੰਜਾਬੀ", "ltr"],
  ["es", "Spanish", "Español", "ltr"], ["fr", "French", "Français", "ltr"],
  ["de", "German", "Deutsch", "ltr"], ["pt", "Portuguese", "Português", "ltr"],
  ["ja", "Japanese", "日本語", "ltr"], ["ko", "Korean", "한국어", "ltr"],
  ["zh", "Chinese (Simplified)", "简体中文", "ltr"], ["ru", "Russian", "Русский", "ltr"],
  ["it", "Italian", "Italiano", "ltr"], ["tr", "Turkish", "Türkçe", "ltr"],
].map(([code, label, nativeLabel, dir]) => ({ code, label, nativeLabel, dir }));

export const LANGUAGE_PICKER_OPTIONS = LOCALES.map((l) => ({
  value: l.code, label: l.nativeLabel, nativeLabel: l.nativeLabel, dir: l.dir,
}));
export const DEFAULT_LOCALE = "en";
export const I18N_STORAGE_KEY = "jazz-ui-lang";

const EN = { search: "Search", close: "Close", cancel: "Cancel", save: "Save", delete: "Delete", confirm: "Confirm", back: "Back", next: "Next", previous: "Previous", loading: "Loading…", retry: "Retry", emptyTitle: "Nothing here yet", emptyBody: "Add your first item to get started.", addItem: "Add item", menu: "Menu", settings: "Settings", profile: "Profile", signIn: "Sign in", signOut: "Sign out", theme: "Theme", themeDark: "Dark", themeDay: "Day", themeSystem: "System", themePicker: "Choose a theme", searchThemes: "Search themes", allThemes: "All", gemThemes: "Gem", materialThemes: "Material", sceneThemes: "Scene", clearSearch: "Clear search", language: "Language", required: "Required", invalidEmail: "Enter a valid email like name@example.com", uploadFile: "Upload a file", dragDrop: "Drag and drop, or browse", page: "Page", of: "of", results: "results", noResults: "No results found", commandPlaceholder: "Type a command or search…", rating: "Rating", selected: "Selected", dismiss: "Dismiss", welcome: "Welcome, {name}", items_one: "{count} item", items_other: "{count} items", home: "Home", continue: "Continue" };

export const isLocaleCode = (v) => LOCALES.some((l) => l.code === v);
export const dirForLocale = (code) =>
  (LOCALES.find((l) => l.code === code) || LOCALES[0]).dir;
export const isRTL = (code) => dirForLocale(code) === "rtl";
export function applyLocale(code, el) {
  const dir = dirForLocale(code);
  const target = el || (typeof document !== "undefined" ? document.documentElement : null);
  if (target) { target.lang = code; target.dir = dir; }
  return dir;
}
export const interpolate = (tpl, params) => !params ? tpl
  : tpl.replace(/\{(\w+)\}/g, (m, n) => (Object.hasOwn(params, n) ? String(params[n]) : m));

const BLOCKED_KEYS = new Set(["__proto__", "constructor", "prototype"]);
export function sanitizeCatalog(catalog) {
  const clean = {};
  if (!catalog || typeof catalog !== "object") return clean;
  for (const [key, value] of Object.entries(catalog)) {
    if (!BLOCKED_KEYS.has(key) && typeof value === "string") clean[key] = value;
  }
  return clean;
}

export function localeJsonLoader(basePath = "locales") {
  return async (code) => {
    if (!isLocaleCode(code)) throw new Error(`Unknown locale: ${String(code)}`);
    const res = await fetch(`${basePath}/${code}.json`, { credentials: "same-origin" });
    if (!res.ok) throw new Error(`Locale ${code}: HTTP ${res.status}`);
    const data = await res.json();
    return sanitizeCatalog(data.messages || data);
  };
}

export function createI18n(options = {}) {
  const fallback = options.fallbackLocale || DEFAULT_LOCALE;
  const storageKey = options.storageKey || I18N_STORAGE_KEY;
  const persist = options.persist !== false;
  const catalogs = { en: { ...EN } };
  for (const [code, catalog] of Object.entries(options.messages || {})) {
    if (isLocaleCode(code)) catalogs[code] = { ...catalogs[code], ...sanitizeCatalog(catalog) };
  }
  let stored;
  try { stored = persist && typeof localStorage !== "undefined"
    ? localStorage.getItem(storageKey) : undefined; } catch { stored = undefined; }
  let locale = options.locale || (isLocaleCode(stored) ? stored : DEFAULT_LOCALE);
  const listeners = new Set();
  const apply = () => { if (options.applyToDocument !== false) applyLocale(locale); };
  apply();

  function lookup(key, params) {
    const candidates = [key];
    if (params && typeof params.count === "number") {
      try {
        candidates.unshift(`${key}_${new Intl.PluralRules(locale).select(params.count)}`,
          `${key}_other`);
      } catch { /* plain key only */ }
    }
    for (const loc of [locale, fallback]) {
      const catalog = catalogs[loc];
      if (!catalog) continue;
      for (const candidate of candidates) {
        if (Object.hasOwn(catalog, candidate) && typeof catalog[candidate] === "string") {
          return interpolate(catalog[candidate], params);
        }
      }
    }
    return undefined;
  }

  const api = {
    get locale() { return locale; },
    get dir() { return dirForLocale(locale); },
    get isRTL() { return isRTL(locale); },
    t(key, params) {
      const value = lookup(key, params);
      if (value === undefined) { options.onMissing?.(key, locale); return key; }
      return value;
    },
    plural(key, count, params) { return api.t(key, { ...params, count }); },
    has(key) { return lookup(key) !== undefined; },
    async setLocale(next) {
      if (!isLocaleCode(next)) return locale;
      if (!catalogs[next] && options.loadMessages) await api.loadLocale(next);
      locale = next;
      if (persist) { try { localStorage.setItem(storageKey, next); } catch { /* ignore */ } }
      apply();
      listeners.forEach((fn) => fn(locale));
      return locale;
    },
    registerMessages(code, catalog) {
      if (!isLocaleCode(code)) return;
      catalogs[code] = { ...catalogs[code], ...sanitizeCatalog(catalog) };
      if (code === locale) listeners.forEach((fn) => fn(locale));
    },
    async loadLocale(code) {
      if (catalogs[code]) return true;
      if (!options.loadMessages) return false;
      try { api.registerMessages(code, await options.loadMessages(code)); return true; }
      catch { return false; }
    },
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    formatNumber: (v, o) => new Intl.NumberFormat(locale, o).format(v),
    formatCurrency: (v, currency, o) =>
      new Intl.NumberFormat(locale, { style: "currency", currency, ...o }).format(v),
    formatDate: (v, o) =>
      new Intl.DateTimeFormat(locale, o || { dateStyle: "medium" }).format(v),
    formatRelativeTime: (v, unit, o) =>
      new Intl.RelativeTimeFormat(locale, o).format(v, unit),
    formatList: (values, o) => new Intl.ListFormat(locale, o).format(values),
  };
  return api;
}
