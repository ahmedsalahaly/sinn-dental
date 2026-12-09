import { useState } from "react";
import { Link } from "react-router-dom";
import { useI18n } from "../i18n";
import { egp, priceLabel } from "../lib";

const FEES = { 3: 0, 6: 0.04, 12: 0.09 }; // example instalment fees

export default function Prices() {
  const { t, lang, num, data } = useI18n();
  const payable = data.services.filter((s) => s.from >= 3000);
  const [id, setId] = useState(payable[0].id);
  const [months, setMonths] = useState(3);
  const s = data.services.find((x) => x.id === id);
  const total = Math.round(s.from * (1 + FEES[months]));
  const monthly = Math.ceil(total / months);

  return (
    <div className="mx-auto max-w-6xl px-6 pb-16 pt-6">
      <h1 className="font-display text-5xl font-extrabold tracking-tight">{t("prices.title")}</h1>
      <p className="mt-3 max-w-[54ch]">{t("prices.sub")}</p>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="overflow-x-auto">
          {data.categories.map((c) => (
            <section key={c.key} className="mb-8">
              <h2 className="font-display text-xl font-bold">{c.label}</h2>
              <table className="mt-2 w-full text-start text-base">
                <tbody className="divide-y divide-line border-y border-line">
                  {data.services.filter((x) => x.cat === c.key).map((x) => (
                    <tr key={x.id}>
                      <th scope="row" className="py-3 pe-4 text-start font-medium">{x.name}</th>
                      <td className="py-3 pe-4 text-ink/70">{t("common.mins", { n: num(x.minutes) })}</td>
                      <td className="py-3 text-end font-bold">{priceLabel(x.from, t, lang)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          ))}
        </div>

        <aside className="h-fit rounded-3xl border border-line bg-deep p-6 text-ondeep">
          <h2 className="font-display text-2xl font-bold">{t("prices.calcTitle")}</h2>
          <p className="mt-1 text-base">{t("prices.calcSub")}</p>
          <div className="mt-5">
            <label htmlFor="svc">{t("prices.treatment")}</label>
            <select id="svc" value={id} onChange={(e) => setId(e.target.value)}>
              {payable.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
            </select>
          </div>
          <fieldset className="mt-5">
            <legend className="mb-1 text-base font-medium">{t("prices.months")}</legend>
            <div className="flex gap-2">
              {Object.keys(FEES).map((m) => (
                <button key={m} onClick={() => setMonths(Number(m))} aria-pressed={months === Number(m)}
                  className={`flex-1 rounded-xl border px-3 py-2.5 text-base font-bold ${months === Number(m) ? "border-coral bg-coral text-night" : "border-ondeep/40"}`}>{num(m)}</button>
              ))}
            </div>
          </fieldset>
          <p className="mt-6 font-display text-5xl font-extrabold text-coral">{egp(monthly, lang)}</p>
          <p className="text-base">{t(months <= 10 ? "prices.perMonth" : "prices.perMonthMany", { n: num(months) })}</p>
          <p className="mt-3 text-base">
            {t("prices.total", { x: egp(total, lang) })}{" "}
            {FEES[months] === 0 ? t("prices.fee0") : t("prices.feeN", { n: num(Math.round(FEES[months] * 100)) })}
          </p>
          <Link to="/book" className="mt-6 inline-block rounded-full bg-ondeep px-6 py-3 font-bold text-night hover:bg-coral">{t("prices.bookConsult")}</Link>
        </aside>
      </div>
    </div>
  );
}
