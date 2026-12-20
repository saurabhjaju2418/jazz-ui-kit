/* Jazz UI Kit — React bindings for the i18n library.
   <I18nProvider> once at the root; useI18n() anywhere below.
   English default, mother-tongue picker, never device-locale. */
import React, {
  createContext, useCallback, useContext, useEffect, useMemo, useState,
} from "react";
import {
  createI18n, LANGUAGE_PICKER_OPTIONS,
  type I18n, type I18nOptions, type LocaleCode, type MessageParams,
} from "./i18n";

const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ children, ...options }: I18nOptions & {
  children: React.ReactNode;
}) {
  const [i18n] = useState(() => createI18n(options));
  const [, setTick] = useState(0);
  useEffect(() => i18n.subscribe(() => setTick((n) => n + 1)), [i18n]);
  return <I18nContext.Provider value={i18n}>{children}</I18nContext.Provider>;
}

export interface UseI18n extends I18n {
  /** Picker-ready options: value + mother-tongue label + dir. */
  languageOptions: typeof LANGUAGE_PICKER_OPTIONS;
  setLanguage: (locale: LocaleCode) => Promise<LocaleCode>;
}

export function useI18n(): UseI18n {
  const i18n = useContext(I18nContext);
  if (!i18n) throw new Error("useI18n must be used inside <I18nProvider>");
  const [, setTick] = useState(0);
  useEffect(() => i18n.subscribe(() => setTick((n) => n + 1)), [i18n]);
  const setLanguage = useCallback(
    (locale: LocaleCode) => i18n.setLocale(locale), [i18n]);
  return useMemo(() => Object.assign(Object.create(i18n) as I18n, {
    languageOptions: LANGUAGE_PICKER_OPTIONS,
    setLanguage,
    // Bind through so destructured { t, formatDate } keep working.
    t: (key: string, params?: MessageParams) => i18n.t(key, params),
    plural: (key: string, count: number, params?: MessageParams) =>
      i18n.plural(key, count, params),
    formatNumber: i18n.formatNumber.bind(i18n),
    formatCurrency: i18n.formatCurrency.bind(i18n),
    formatDate: i18n.formatDate.bind(i18n),
    formatRelativeTime: i18n.formatRelativeTime.bind(i18n),
    formatList: i18n.formatList.bind(i18n),
  }) as UseI18n, [i18n, setLanguage]);
}
