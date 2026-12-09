import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useBooking } from "../BookingContext";
import { useI18n } from "../i18n";

// Universal numbering: 1-16 upper (right to left on the patient), 17-32 lower.
const pos = (n) => (n <= 8 ? n : n <= 16 ? 17 - n : n <= 24 ? n - 16 : 33 - n); // 1 = wisdom ... 8 = central incisor
const typeKey = (p) => (p === 1 ? "wisdom" : p <= 3 ? "molar" : p <= 5 ? "premolar" : p === 6 ? "canine" : "incisor");
const WIDTH = { 1: 32, 2: 34, 3: 34, 4: 27, 5: 27, 6: 25, 7: 22, 8: 24 };
const HEIGHT = (p) => (p >= 7 ? 50 : p === 6 ? 52 : 42);

function Row({ order, upper, selected, onPick, nameOf, t }) {
  const gap = 4, mid = 14;
  const total = order.reduce((a, n) => a + WIDTH[pos(n)], 0) + gap * 14 + mid;
  let x = (560 - total) / 2;
  return order.map((n, i) => {
    const p = pos(n), w = WIDTH[p], h = HEIGHT(p);
    const tx = x;
    x += w + gap + (i === 7 ? mid : 0);
    const y = upper ? 96 - h : 114;
    const on = selected === n;
    return (
      <g key={n} role="button" tabIndex={0} aria-label={t("map.toothAria", { n, name: nameOf(n) })} aria-pressed={on}
        className="group cursor-pointer outline-none" onClick={() => onPick(n)}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onPick(n))}>
        <rect x={tx} y={y} width={w} height={h} rx="10"
          className={`stroke-[#1B1530] stroke-2 group-focus-visible:stroke-coral group-focus-visible:[stroke-width:4px] ${on ? "fill-coral" : "fill-[#F7F5FA] group-hover:fill-[#E7E1F5]"}`} />
        <text x={tx + w / 2} y={y + h / 2 + 4} textAnchor="middle" className="fill-[#1B1530] text-[11px] font-bold">{n}</text>
      </g>
    );
  });
}

export default function SmileMap() {
  const [sel, setSel] = useState(8);
  const { setBooking } = useBooking();
  const { t, data } = useI18n();
  const navigate = useNavigate();

  const names = t("map.names");
  const nameOf = (n) => {
    const upper = n <= 16;
    const right = upper ? n <= 8 : n > 24;
    return t("map.fmt", { jaw: t(upper ? "map.upper" : "map.lower"), side: t(right ? "map.right" : "map.left"), name: names[pos(n) - 1] });
  };
  const info = data.toothTypes[typeKey(pos(sel))];
  const upper = Array.from({ length: 16 }, (_, i) => i + 1);
  const lower = Array.from({ length: 16 }, (_, i) => 32 - i);

  return (
    <div className="mx-auto max-w-6xl px-6 pb-16 pt-6">
      <h1 className="font-display text-5xl font-extrabold tracking-tight">{t("map.title")}</h1>
      <p className="mt-3 max-w-[54ch]">{t("map.sub")}</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div className="rounded-3xl border border-line bg-card p-4">
          {/* The chart keeps the dental convention (patient's right on the left) in both languages */}
          <svg viewBox="0 0 560 190" dir="ltr" className="w-full" role="group" aria-label={t("map.chartAria")}>
            <Row order={upper} upper selected={sel} onPick={setSel} nameOf={nameOf} t={t} />
            <Row order={lower} upper={false} selected={sel} onPick={setSel} nameOf={nameOf} t={t} />
            <text x="6" y="109" textAnchor="start" className="fill-ink/60 text-[10px]">{t("map.ptRight")}</text>
            <text x="554" y="109" textAnchor="end" className="fill-ink/60 text-[10px]">{t("map.ptLeft")}</text>
          </svg>
        </div>

        <aside aria-live="polite" className="rounded-3xl bg-lilac p-6">
          <p className="text-base font-bold">{t("map.tooth", { n: sel })} &middot; {info.label}</p>
          <h2 className="font-display text-3xl font-bold leading-tight">{nameOf(sel)}</h2>
          <p className="mt-3">{info.job}</p>
          <p className="mt-4 text-base font-bold">{t("map.common")}</p>
          <ul className="list-disc ps-5 text-base">{info.issues.map((i) => <li key={i}>{i}</li>)}</ul>
          <p className="mt-4 text-base"><strong>{t("map.tip")}</strong> {info.tip}</p>
          <p className="mt-4 text-base font-bold">{t("map.help")}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {info.services.map((id) => {
              const s = data.services.find((x) => x.id === id);
              return (
                <button key={id} onClick={() => { setBooking({ serviceId: id }); navigate("/book"); }}
                  className="rounded-full bg-card px-4 py-1.5 text-base font-medium hover:bg-ink hover:text-pearl">{s.name}</button>
              );
            })}
          </div>
        </aside>
      </div>
      <p className="mt-8 text-base">{t("map.disclaimerA")} <Link to="/book" className="underline underline-offset-4">{t("map.disclaimerLink")}</Link>.</p>
    </div>
  );
}
