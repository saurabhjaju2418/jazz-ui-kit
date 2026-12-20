/* Jazz UI Kit — i18n library.
   Standing rule: English by default, mother-tongue picker, NEVER
   auto-switch from device locale (navigator.language is never read).
   The user's explicit choice is persisted and applied to <html>. */

export type Direction = "ltr" | "rtl";
export type LocaleCode =
  | "en" | "hi" | "ar" | "ur" | "mr" | "ta" | "te" | "bn" | "ml" | "kn"
  | "gu" | "pa" | "es" | "fr" | "de" | "pt" | "ja" | "ko" | "zh" | "ru"
  | "it" | "tr";
/** Backwards-compatible alias. */
export type Locale = LocaleCode;

export interface LocaleInfo {
  code: LocaleCode;
  /** English name, for admin/search. */
  label: string;
  /** Mother-tongue name — what the picker shows. Never flags/codes alone. */
  nativeLabel: string;
  dir: Direction;
}

export const LOCALES: ReadonlyArray<LocaleInfo> = [
  { code: "en", label: "English", nativeLabel: "English", dir: "ltr" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी", dir: "ltr" },
  { code: "ar", label: "Arabic", nativeLabel: "العربية", dir: "rtl" },
  { code: "ur", label: "Urdu", nativeLabel: "اردو", dir: "rtl" },
  { code: "mr", label: "Marathi", nativeLabel: "मराठी", dir: "ltr" },
  { code: "ta", label: "Tamil", nativeLabel: "தமிழ்", dir: "ltr" },
  { code: "te", label: "Telugu", nativeLabel: "తెలుగు", dir: "ltr" },
  { code: "bn", label: "Bengali", nativeLabel: "বাংলা", dir: "ltr" },
  { code: "ml", label: "Malayalam", nativeLabel: "മലയാളം", dir: "ltr" },
  { code: "kn", label: "Kannada", nativeLabel: "ಕನ್ನಡ", dir: "ltr" },
  { code: "gu", label: "Gujarati", nativeLabel: "ગુજરાતી", dir: "ltr" },
  { code: "pa", label: "Punjabi", nativeLabel: "ਪੰਜਾਬੀ", dir: "ltr" },
  { code: "es", label: "Spanish", nativeLabel: "Español", dir: "ltr" },
  { code: "fr", label: "French", nativeLabel: "Français", dir: "ltr" },
  { code: "de", label: "German", nativeLabel: "Deutsch", dir: "ltr" },
  { code: "pt", label: "Portuguese", nativeLabel: "Português", dir: "ltr" },
  { code: "ja", label: "Japanese", nativeLabel: "日本語", dir: "ltr" },
  { code: "ko", label: "Korean", nativeLabel: "한국어", dir: "ltr" },
  { code: "zh", label: "Chinese (Simplified)", nativeLabel: "简体中文", dir: "ltr" },
  { code: "ru", label: "Russian", nativeLabel: "Русский", dir: "ltr" },
  { code: "it", label: "Italian", nativeLabel: "Italiano", dir: "ltr" },
  { code: "tr", label: "Turkish", nativeLabel: "Türkçe", dir: "ltr" },
];

/** Ready-made options for a language picker (mother-tongue names). */
export const LANGUAGE_PICKER_OPTIONS: ReadonlyArray<{
  value: LocaleCode; label: string; nativeLabel: string; dir: Direction;
}> = LOCALES.map((l) => ({
  value: l.code, label: l.nativeLabel, nativeLabel: l.nativeLabel, dir: l.dir,
}));

export const DEFAULT_LOCALE: LocaleCode = "en";
export const I18N_STORAGE_KEY = "jazz-ui-lang";
export const RTL_LOCALES: ReadonlyArray<LocaleCode> = ["ar", "ur"];

export function isLocaleCode(value: unknown): value is LocaleCode {
  return typeof value === "string" && LOCALES.some((l) => l.code === value);
}
export function localeInfo(code: LocaleCode): LocaleInfo {
  return LOCALES.find((l) => l.code === code) ?? LOCALES[0]!;
}
export function dirForLocale(locale: LocaleCode): Direction {
  return localeInfo(locale).dir;
}
export function isRTL(locale: LocaleCode): boolean {
  return dirForLocale(locale) === "rtl";
}
/** Apply lang + dir to <html> (or a given element). Returns the dir. */
export function applyLocale(locale: LocaleCode, el?: HTMLElement): Direction {
  const dir = dirForLocale(locale);
  const target = el ?? (typeof document !== "undefined" ? document.documentElement : undefined);
  if (target) { target.lang = locale; target.dir = dir; }
  return dir;
}

/* ---------- Built-in core catalogues (en/hi/ar inline; the other 19
   ship as lazy JSON in locales/<code>.json — same 48 core keys). ------ */

export type MessageCatalog = Record<string, string>;
export type MessageParams = Record<string, string | number>;

export const messages = {
  en: {
    search: "Search", close: "Close", cancel: "Cancel", save: "Save",
    delete: "Delete", confirm: "Confirm", back: "Back", next: "Next",
    previous: "Previous", loading: "Loading…", retry: "Retry",
    emptyTitle: "Nothing here yet",
    emptyBody: "Add your first item to get started.",
    addItem: "Add item", menu: "Menu", settings: "Settings",
    profile: "Profile", signIn: "Sign in", signOut: "Sign out",
    theme: "Theme", themeDark: "Dark", themeDay: "Day", themeSystem: "System",
    themePicker: "Choose a theme", searchThemes: "Search themes",
    allThemes: "All", gemThemes: "Gem", materialThemes: "Material",
    sceneThemes: "Scene", clearSearch: "Clear search",
    language: "Language", required: "Required",
    invalidEmail: "Enter a valid email like name@example.com",
    uploadFile: "Upload a file", dragDrop: "Drag and drop, or browse",
    page: "Page", of: "of", results: "results", noResults: "No results found",
    commandPlaceholder: "Type a command or search…",
    rating: "Rating", selected: "Selected", dismiss: "Dismiss",
    welcome: "Welcome, {name}", items_one: "{count} item",
    items_other: "{count} items", home: "Home", continue: "Continue",
  },
  hi: {
    search: "खोजें", close: "बंद करें", cancel: "रद्द करें", save: "सहेजें",
    delete: "हटाएँ", confirm: "पुष्टि करें", back: "पीछे", next: "आगे",
    previous: "पिछला", loading: "लोड हो रहा है…", retry: "फिर प्रयास करें",
    emptyTitle: "यहाँ अभी कुछ नहीं है",
    emptyBody: "शुरू करने के लिए पहला आइटम जोड़ें।",
    addItem: "आइटम जोड़ें", menu: "मेनू", settings: "सेटिंग्स",
    profile: "प्रोफ़ाइल", signIn: "साइन इन करें", signOut: "साइन आउट करें",
    theme: "थीम", themeDark: "डार्क", themeDay: "दिन", themeSystem: "सिस्टम",
    themePicker: "थीम चुनें", searchThemes: "थीम खोजें",
    allThemes: "सभी", gemThemes: "रत्न", materialThemes: "मटेरियल",
    sceneThemes: "सीन", clearSearch: "खोज साफ़ करें",
    language: "भाषा", required: "आवश्यक",
    invalidEmail: "सही ईमेल लिखें, जैसे name@example.com",
    uploadFile: "फ़ाइल अपलोड करें", dragDrop: "खींचकर छोड़ें, या चुनें",
    page: "पृष्ठ", of: "में से", results: "परिणाम", noResults: "कोई परिणाम नहीं मिला",
    commandPlaceholder: "कमांड लिखें या खोजें…",
    rating: "रेटिंग", selected: "चुना गया", dismiss: "हटाएँ",
    welcome: "स्वागत है, {name}", items_one: "{count} आइटम",
    items_other: "{count} आइटम", home: "होम", continue: "जारी रखें",
  },
  ar: {
    search: "بحث", close: "إغلاق", cancel: "إلغاء", save: "حفظ",
    delete: "حذف", confirm: "تأكيد", back: "رجوع", next: "التالي",
    previous: "السابق", loading: "جارٍ التحميل…", retry: "حاول مجددًا",
    emptyTitle: "لا شيء هنا بعد",
    emptyBody: "أضف أول عنصر للبدء.",
    addItem: "إضافة عنصر", menu: "القائمة", settings: "الإعدادات",
    profile: "الملف الشخصي", signIn: "تسجيل الدخول", signOut: "تسجيل الخروج",
    theme: "المظهر", themeDark: "داكن", themeDay: "نهاري", themeSystem: "النظام",
    themePicker: "اختر مظهرًا", searchThemes: "ابحث في المظاهر",
    allThemes: "الكل", gemThemes: "أحجار", materialThemes: "خامات",
    sceneThemes: "مشاهد", clearSearch: "مسح البحث",
    language: "اللغة", required: "مطلوب",
    invalidEmail: "أدخل بريدًا صحيحًا مثل name@example.com",
    uploadFile: "رفع ملف", dragDrop: "اسحب وأفلت، أو تصفح",
    page: "صفحة", of: "من", results: "نتائج", noResults: "لا توجد نتائج",
    commandPlaceholder: "اكتب أمرًا أو ابحث…",
    rating: "التقييم", selected: "محدد", dismiss: "تجاهل",
    welcome: "مرحبًا، {name}", items_one: "عنصر واحد ({count})",
    items_other: "{count} عناصر", home: "الرئيسية", continue: "متابعة",
  },
} as const;

export type MessageKey = keyof (typeof messages)["en"];

/** Replace {name}-style placeholders. Unknown placeholders stay visible. */
export function interpolate(template: string, params?: MessageParams): string {
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    Object.hasOwn(params, name) ? String(params[name]) : match);
}

function lookup(
  catalogs: Partial<Record<LocaleCode, MessageCatalog>>,
  locale: LocaleCode, fallback: LocaleCode, key: string,
  params?: MessageParams,
): string | undefined {
  const candidates = [key];
  if (params && typeof params.count === "number") {
    try {
      const category = new Intl.PluralRules(locale).select(params.count);
      candidates.unshift(`${key}_${category}`, `${key}_other`);
    } catch { /* Intl unavailable: fall through to plain key */ }
  }
  for (const loc of [locale, fallback]) {
    const catalog = catalogs[loc];
    if (!catalog) continue;
    for (const candidate of candidates) {
      const value = Object.hasOwn(catalog, candidate) ? catalog[candidate] : undefined;
      if (typeof value === "string") return interpolate(value, params);
    }
  }
  return undefined;
}

/** Translate a built-in key; falls back to English, then to the key. */
export function t(locale: LocaleCode, key: MessageKey, params?: MessageParams): string {
  const catalogs = messages as Partial<Record<LocaleCode, MessageCatalog>>;
  return lookup(catalogs, locale, DEFAULT_LOCALE, key, params) ?? key;
}

/** Tiny translator factory: const tr = createTranslator("hi"); tr("save") */
export function createTranslator(locale: LocaleCode) {
  return (key: MessageKey, params?: MessageParams): string => t(locale, key, params);
}

/* ---------- createI18n: the full library instance -------------------- */

export interface I18nOptions {
  /** Explicit starting locale. Default: stored choice, else English.
      Device locale is NEVER consulted. */
  locale?: LocaleCode;
  fallbackLocale?: LocaleCode;
  /** Extra/override catalogues, merged over the built-ins. */
  messages?: Partial<Record<LocaleCode, MessageCatalog>>;
  /** Persist the user's choice. Default true (browser only). */
  persist?: boolean;
  storageKey?: string;
  /** Apply lang/dir to <html> on init and on change. Default true. */
  applyToDocument?: boolean;
  onMissing?: (key: string, locale: LocaleCode) => void;
  /** Lazy loader for locales/<code>.json (or your own source). */
  loadMessages?: (locale: LocaleCode) => Promise<MessageCatalog>;
}

export interface I18n {
  readonly locale: LocaleCode;
  readonly dir: Direction;
  readonly isRTL: boolean;
  t(key: string, params?: MessageParams): string;
  /** Plural-aware: t("items", { count }) picks items_one/items_other/… */
  plural(key: string, count: number, params?: MessageParams): string;
  has(key: string): boolean;
  setLocale(locale: LocaleCode): Promise<LocaleCode>;
  registerMessages(locale: LocaleCode, catalog: MessageCatalog): void;
  loadLocale(locale: LocaleCode): Promise<boolean>;
  subscribe(listener: (locale: LocaleCode) => void): () => void;
  formatNumber(value: number, options?: Intl.NumberFormatOptions): string;
  formatCurrency(value: number, currency: string, options?: Intl.NumberFormatOptions): string;
  formatDate(value: Date | number, options?: Intl.DateTimeFormatOptions): string;
  formatRelativeTime(value: number, unit: Intl.RelativeTimeFormatUnit,
    options?: Intl.RelativeTimeFormatOptions): string;
  formatList(values: string[], options?: Intl.ListFormatOptions): string;
}

const BLOCKED_KEYS = new Set(["__proto__", "constructor", "prototype"]);
/** Drop prototype-pollution keys and non-string values from untrusted JSON. */
export function sanitizeCatalog(catalog: unknown): MessageCatalog {
  const clean: MessageCatalog = {};
  if (!catalog || typeof catalog !== "object") return clean;
  for (const [key, value] of Object.entries(catalog as Record<string, unknown>)) {
    if (!BLOCKED_KEYS.has(key) && typeof value === "string") clean[key] = value;
  }
  return clean;
}

function readStoredLocale(storageKey: string): LocaleCode | undefined {
  try {
    if (typeof localStorage === "undefined") return undefined;
    const stored = localStorage.getItem(storageKey);
    return isLocaleCode(stored) ? stored : undefined;
  } catch { return undefined; }
}

export function createI18n(options: I18nOptions = {}): I18n {
  const fallback = options.fallbackLocale ?? DEFAULT_LOCALE;
  const storageKey = options.storageKey ?? I18N_STORAGE_KEY;
  const persist = options.persist ?? true;
  const applyToDocument = options.applyToDocument ?? true;
  const catalogs: Partial<Record<LocaleCode, MessageCatalog>> = {
    en: { ...messages.en }, hi: { ...messages.hi }, ar: { ...messages.ar },
  };
  for (const [code, catalog] of Object.entries(options.messages ?? {})) {
    if (isLocaleCode(code) && catalog) {
      catalogs[code] = { ...catalogs[code], ...sanitizeCatalog(catalog) };
    }
  }
  let locale: LocaleCode =
    options.locale ?? (persist ? readStoredLocale(storageKey) : undefined) ?? DEFAULT_LOCALE;
  const listeners = new Set<(locale: LocaleCode) => void>();

  const notify = () => { for (const fn of listeners) fn(locale); };
  const apply = () => { if (applyToDocument) applyLocale(locale); };
  apply();

  const instance: I18n = {
    get locale() { return locale; },
    get dir() { return dirForLocale(locale); },
    get isRTL() { return isRTL(locale); },
    t(key, params) {
      const value = lookup(catalogs, locale, fallback, key, params);
      if (value === undefined) { options.onMissing?.(key, locale); return key; }
      return value;
    },
    plural(key, count, params) {
      return instance.t(key, { ...params, count });
    },
    has(key) {
      return lookup(catalogs, locale, fallback, key) !== undefined;
    },
    async setLocale(next) {
      if (!isLocaleCode(next)) return locale;
      if (!catalogs[next] && options.loadMessages) await instance.loadLocale(next);
      locale = next;
      if (persist) {
        try { localStorage.setItem(storageKey, next); } catch { /* private mode */ }
      }
      apply();
      notify();
      return locale;
    },
    registerMessages(code, catalog) {
      catalogs[code] = { ...catalogs[code], ...sanitizeCatalog(catalog) };
      if (code === locale) notify();
    },
    async loadLocale(code) {
      if (catalogs[code]) return true;
      if (!options.loadMessages) return false;
      try {
        const catalog = await options.loadMessages(code);
        instance.registerMessages(code, catalog);
        return true;
      } catch { return false; }
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
    formatNumber(value, opts) {
      return new Intl.NumberFormat(locale, opts).format(value);
    },
    formatCurrency(value, currency, opts) {
      return new Intl.NumberFormat(locale, { style: "currency", currency, ...opts })
        .format(value);
    },
    formatDate(value, opts) {
      return new Intl.DateTimeFormat(locale, opts ?? { dateStyle: "medium" })
        .format(value);
    },
    formatRelativeTime(value, unit, opts) {
      return new Intl.RelativeTimeFormat(locale, opts).format(value, unit);
    },
    formatList(values, opts) {
      return new Intl.ListFormat(locale, opts).format(values);
    },
  };
  return instance;
}

/** Default lazy loader for the shipped locales/<code>.json files.
    Pass a base path if you copy the folder elsewhere:
    createI18n({ loadMessages: localeJsonLoader("/locales") }) */
export function localeJsonLoader(basePath = "locales") {
  return async (locale: LocaleCode): Promise<MessageCatalog> => {
    if (!isLocaleCode(locale)) throw new Error(`Unknown locale: ${String(locale)}`);
    const response = await fetch(`${basePath}/${locale}.json`,
      { credentials: "same-origin" });
    if (!response.ok) throw new Error(`Locale ${locale}: HTTP ${response.status}`);
    const data = (await response.json()) as { messages?: MessageCatalog } | MessageCatalog;
    return sanitizeCatalog((data as { messages?: unknown }).messages ?? data);
  };
}
