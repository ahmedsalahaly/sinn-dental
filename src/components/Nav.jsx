import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useI18n } from "../i18n";

const links = [
  ["/services", "services"], ["/smile-map", "smile"], ["/team", "team"],
  ["/prices", "prices"], ["/journal", "journal"], ["/contact", "contact"],
];

const cls = ({ isActive }) => `underline-offset-8 hover:underline ${isActive ? "underline decoration-coral decoration-2" : ""}`;
const icon = { viewBox: "0 0 24 24", className: "h-5 w-5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
const Moon = () => <svg {...icon}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>;
const Sun = () => <svg {...icon}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { t, lang, setLang, theme, setTheme } = useI18n();
  const dark = theme === "dark";
  const close = () => setOpen(false);

  return (
    <header className="mx-auto w-full max-w-6xl px-6 py-5">
      <div className="flex items-center justify-between gap-4">
        <Link to="/" className="font-display text-2xl font-extrabold tracking-tight" onClick={close}>
          {lang === "ar" ? "سِنّ" : "Sinn"}<span className="text-coral">.</span>
        </Link>

        <nav aria-label={t("nav.main")} className="hidden items-center gap-6 text-base lg:flex">
          {links.map(([to, k]) => <NavLink key={to} to={to} className={cls}>{t(`nav.${k}`)}</NavLink>)}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            className="rounded-full border border-line px-4 py-2 text-base font-medium hover:bg-lilac">
            <span lang={lang === "ar" ? "en" : "ar"}>{t("nav.lang")}</span>
          </button>
          <button onClick={() => setTheme(dark ? "light" : "dark")} aria-label={dark ? t("nav.toLight") : t("nav.toDark")} title={dark ? t("nav.toLight") : t("nav.toDark")}
            className="rounded-full border border-line p-2.5 hover:bg-lilac">
            {dark ? <Sun /> : <Moon />}
          </button>
          <Link to="/book" className="hidden rounded-full bg-ink px-5 py-2.5 font-medium text-pearl hover:bg-coral hover:text-night lg:inline-block">{t("nav.book")}</Link>
          <button className="rounded-full border border-line px-4 py-2 text-base lg:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? t("nav.close") : t("nav.menu")}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label={t("nav.mobile")} className="mt-4 grid gap-3 border-t border-line pt-4 text-lg lg:hidden">
          {links.map(([to, k]) => <NavLink key={to} to={to} className={cls} onClick={close}>{t(`nav.${k}`)}</NavLink>)}
          <Link to="/book" onClick={close} className="w-fit rounded-full bg-ink px-5 py-2.5 font-medium text-pearl">{t("nav.book")}</Link>
        </nav>
      )}
    </header>
  );
}
