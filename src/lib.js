const locale = (lang) => (lang === "ar" ? "ar-EG" : "en-GB");

export const fmtNum = (n, lang) => new Intl.NumberFormat(lang === "ar" ? "ar-EG" : "en-US").format(n);

export const egp = (n, lang) =>
  new Intl.NumberFormat(lang === "ar" ? "ar-EG" : "en-EG", { style: "currency", currency: "EGP", maximumFractionDigits: 0 }).format(n);

export const priceLabel = (n, t, lang) => (n === 0 ? t("common.free") : `${t("common.from")} ${egp(n, lang)}`);

// The next n opening days (the clinic is closed on Fridays)
export function upcomingDays(n = 14) {
  const out = [];
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + 1);
  while (out.length < n) {
    if (d.getDay() !== 5) out.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }
  return out;
}

export const iso = (d) => d.toISOString().slice(0, 10);
export const fmtDay = (d, lang) => d.toLocaleDateString(locale(lang), { weekday: "short", day: "numeric", month: "short" });
export const fmtLong = (s, lang) =>
  new Date(s + "T12:00:00").toLocaleDateString(locale(lang), { weekday: "long", day: "numeric", month: "long" });

export function fmtTime(h, lang) {
  const h12 = ((h + 11) % 12) + 1;
  if (lang === "ar") {
    const zeros = new Intl.NumberFormat("ar-EG", { minimumIntegerDigits: 2 }).format(0);
    return `${fmtNum(h12, lang)}:${zeros} ${h < 12 ? "ص" : "م"}`;
  }
  return `${h12}:00 ${h < 12 ? "am" : "pm"}`;
}

const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const HOURS = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19];

// Demo availability: deterministic "taken" slots. Replace with a real API call.
export function slotsFor(dateISO, doctorId) {
  const mod = doctorId === "any" ? 6 : 4;
  return HOURS.map((h) => ({ hour: h, taken: hash(dateISO + doctorId + h) % mod === 0 }));
}
