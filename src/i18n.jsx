import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getData } from "./data";
import { ui } from "./ui";
import { fmtNum } from "./lib";

const Ctx = createContext(null);
const read = (k, fallback) => { try { return localStorage.getItem(k) || fallback; } catch { return fallback; } };
const save = (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } };

export function I18nProvider({ children, initialLang }) {
  const [lang, setLang] = useState(() => {
    if (initialLang) return initialLang;
    if (typeof window === "undefined") return "en";
    return read("lang", (navigator.language || "").startsWith("ar") ? "ar" : "en");
  });
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    return read("theme", window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  });

  useEffect(() => {
    const el = document.documentElement;
    el.lang = lang;
    el.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = ui[lang].siteTitle;
    save("lang", lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    save("theme", theme);
  }, [theme]);

  const data = useMemo(() => getData(lang), [lang]);

  // t("home.h1") or t("book.thanks", { name: "Ali" }). Arrays and objects are returned as they are.
  const t = useCallback((path, vars) => {
    let v = path.split(".").reduce((o, k) => (o == null ? o : o[k]), ui[lang]);
    if (typeof v === "string" && vars) for (const [k, val] of Object.entries(vars)) v = v.replaceAll(`{${k}}`, String(val));
    return v ?? path;
  }, [lang]);

  const num = useCallback((n) => fmtNum(n, lang), [lang]);

  const value = { lang, dir: lang === "ar" ? "rtl" : "ltr", setLang, theme, setTheme, data, t, num };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);
