import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "../BookingContext";
import { useI18n } from "../i18n";
import { priceLabel } from "../lib";

export default function Services() {
  const [cat, setCat] = useState("all");
  const { setBooking } = useBooking();
  const { t, lang, num, data } = useI18n();
  const navigate = useNavigate();
  const list = cat === "all" ? data.services : data.services.filter((s) => s.cat === cat);
  const chips = [{ key: "all", label: t("services.all") }, ...data.categories];

  return (
    <div className="mx-auto max-w-6xl px-6 pb-16 pt-6">
      <h1 className="font-display text-5xl font-extrabold tracking-tight">{t("services.title")}</h1>
      <p className="mt-3 max-w-[50ch]">{t("services.sub")}</p>

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label={t("services.filterAria")}>
        {chips.map((c) => (
          <button key={c.key} onClick={() => setCat(c.key)} aria-pressed={cat === c.key}
            className={`rounded-full border px-4 py-1.5 text-base font-medium ${cat === c.key ? "border-ink bg-ink text-pearl" : "border-line bg-card hover:border-ink"}`}>
            {c.label}
          </button>
        ))}
      </div>

      <div className="mt-8 divide-y divide-line border-y border-line">
        {list.map((s) => (
          <details key={s.id} className="group py-5">
            <summary className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <span className="font-display text-2xl font-bold group-open:text-coral">{s.name}</span>
              <span className="text-base">{t("common.mins", { n: num(s.minutes) })} &middot; {priceLabel(s.from, t, lang)}</span>
            </summary>
            <div className="mt-4 grid gap-6 md:grid-cols-[2fr_1fr]">
              <div>
                <p>{s.text}</p>
                <p className="mt-3 text-base"><strong>{t("services.goodFor")}</strong> {s.ideal}</p>
              </div>
              <div>
                <p className="text-base font-bold">{t("services.includes")}</p>
                <ul className="mt-1 list-disc ps-5 text-base">{s.includes.map((i) => <li key={i}>{i}</li>)}</ul>
                <button onClick={() => { setBooking({ serviceId: s.id }); navigate("/book"); }}
                  className="mt-4 rounded-full bg-ink px-5 py-2.5 text-base font-medium text-pearl hover:bg-coral hover:text-night">{t("services.bookThis")}</button>
              </div>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
