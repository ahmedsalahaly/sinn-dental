import { useState } from "react";
import { useI18n } from "../i18n";
import Ltr from "../components/Ltr";

export default function Contact() {
  const { t, data } = useI18n();
  const { clinic, faqs } = data;
  const [f, setF] = useState({ name: "", phone: "", topic: 0, message: "" });
  const [err, setErr] = useState({});
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (f.name.trim().length < 2) x.name = t("contact.errName");
    if (f.phone.replace(/\D/g, "").length < 8) x.phone = t("contact.errPhone");
    if (f.message.trim().length < 5) x.message = t("contact.errMsg");
    setErr(x);
    if (!Object.keys(x).length) setSent(true);
  };

  const bind = (k) => ({ id: k, value: f[k], "aria-invalid": !!err[k], onChange: (e) => setF({ ...f, [k]: e.target.value }) });
  const msg = (k) => err[k] && <p role="alert" className="mt-1 text-base text-red-600">{err[k]}</p>;

  return (
    <div className="mx-auto max-w-6xl px-6 pb-16 pt-6">
      <h1 className="font-display text-5xl font-extrabold tracking-tight">{t("contact.title")}</h1>
      <div className="mt-10 grid gap-12 lg:grid-cols-2">
        <div>
          <div className="rounded-3xl bg-coral p-6 text-night">
            <p className="font-display text-2xl font-bold">{t("contact.painTitle")}</p>
            <p className="mt-1">{t("contact.painText")}</p>
            <p className="mt-1 font-bold"><Ltr>{clinic.phone}</Ltr></p>
          </div>
          <dl className="mt-8 grid gap-4 text-base">
            <div><dt className="font-bold">{t("contact.address")}</dt><dd>{clinic.address}</dd></div>
            <div><dt className="font-bold">{t("contact.phoneWa")}</dt><dd><Ltr>{clinic.phone}</Ltr></dd></div>
            <div><dt className="font-bold">{t("contact.email")}</dt><dd><Ltr>{clinic.email}</Ltr></dd></div>
            <div><dt className="font-bold">{t("contact.hours")}</dt>{clinic.hours.map(([d, h]) => <dd key={d}>{d}: {h}</dd>)}</div>
          </dl>

          {sent ? (
            <div className="mt-10 rounded-3xl bg-mint p-6" role="status">
              <p className="font-display text-2xl font-bold">{t("contact.sentTitle")}</p>
              <p className="mt-1">{t("contact.sentText", { name: f.name.split(" ")[0] })}</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="mt-10 grid gap-4">
              <h2 className="font-display text-2xl font-bold">{t("contact.formTitle")}</h2>
              <div><label htmlFor="name">{t("contact.name")}</label><input {...bind("name")} />{msg("name")}</div>
              <div><label htmlFor="phone">{t("contact.phone")}</label><input type="tel" dir="ltr" className="text-start" {...bind("phone")} />{msg("phone")}</div>
              <div>
                <label htmlFor="topic">{t("contact.topic")}</label>
                <select id="topic" value={f.topic} onChange={(e) => setF({ ...f, topic: Number(e.target.value) })}>
                  {t("contact.topics").map((x, i) => <option key={x} value={i}>{x}</option>)}
                </select>
              </div>
              <div><label htmlFor="message">{t("contact.message")}</label><textarea rows="4" {...bind("message")} />{msg("message")}</div>
              <button className="w-fit rounded-full bg-ink px-8 py-3 font-bold text-pearl hover:bg-coral hover:text-night">{t("contact.send")}</button>
            </form>
          )}
        </div>

        <section aria-labelledby="faq">
          <h2 id="faq" className="font-display text-3xl font-bold">{t("contact.faqTitle")}</h2>
          <div className="mt-6 divide-y divide-line border-y border-line">
            {faqs.map((x) => (
              <details key={x.q} className="group py-4">
                <summary className="flex justify-between gap-4 font-bold">
                  {x.q}<span aria-hidden="true" className="text-coral group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2 text-base">{x.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
