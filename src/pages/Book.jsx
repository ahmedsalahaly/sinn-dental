import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useBooking } from "../BookingContext";
import { useI18n } from "../i18n";
import Ltr from "../components/Ltr";
import { upcomingDays, iso, fmtDay, fmtLong, slotsFor, fmtTime, priceLabel } from "../lib";

export default function Book() {
  const { booking, setBooking } = useBooking();
  const { t, lang, num, data } = useI18n();
  const { services, doctors, clinic } = data;
  const [step, setStep] = useState(booking.serviceId ? 1 : 0);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [err, setErr] = useState({});
  const [ref, setRef] = useState(null);
  const days = useMemo(() => upcomingDays(14), []);

  const service = services.find((s) => s.id === booking.serviceId);
  const doctor = doctors.find((d) => d.id === booking.doctorId);
  const eligible = service ? doctors.filter((d) => d.services.includes(service.id)) : doctors;
  const slots = booking.date && booking.doctorId ? slotsFor(booking.date, booking.doctorId) : [];
  const steps = t("book.steps");
  const when = booking.date && booking.time != null ? `${fmtLong(booking.date, lang)} · ${fmtTime(booking.time, lang)}` : null;

  const next = () => {
    const x = {};
    if (step === 0 && !service) x.service = t("book.errService");
    if (step === 1 && !booking.doctorId) x.doctor = t("book.errDoctor");
    if (step === 2 && (!booking.date || booking.time == null)) x.slot = t("book.errSlot");
    if (step === 3) {
      if (form.name.trim().length < 2) x.name = t("book.errName");
      if (form.phone.replace(/\D/g, "").length < 8) x.phone = t("book.errPhone");
      if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) x.email = t("book.errEmail");
    }
    setErr(x);
    if (Object.keys(x).length) return;
    if (step === 3) setRef("SN-" + Math.random().toString(36).slice(2, 8).toUpperCase());
    else setStep(step + 1);
  };

  if (ref) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-16">
        <h1 className="font-display text-5xl font-extrabold tracking-tight">{t("book.doneTitle")}</h1>
        <p className="mt-4">{t("book.thanks", { name: form.name.split(" ")[0] })} {t("book.refIs")} <strong><Ltr>{ref}</Ltr></strong></p>
        <dl className="mt-6 grid gap-1 rounded-3xl bg-mint p-6">
          <div><dt className="inline font-bold">{t("book.treatment")}: </dt><dd className="inline">{service.name}</dd></div>
          <div><dt className="inline font-bold">{t("book.dentist")}: </dt><dd className="inline">{doctor ? doctor.name : t("book.firstAvail")}</dd></div>
          <div><dt className="inline font-bold">{t("book.when")}: </dt><dd className="inline">{when}</dd></div>
          <div><dt className="inline font-bold">{t("book.where")}: </dt><dd className="inline">{clinic.address}</dd></div>
        </dl>
        <p className="mt-4 text-base">{t("book.nextMsg")} <Ltr>{clinic.phone}</Ltr></p>
        <Link to="/" className="mt-6 inline-block rounded-full bg-ink px-6 py-3 font-bold text-pearl hover:bg-coral hover:text-night">{t("book.backHome")}</Link>
      </div>
    );
  }

  const Msg = ({ k }) => (err[k] ? <p role="alert" className="mt-2 text-base text-red-600">{err[k]}</p> : null);
  const choice = (on) => `w-full rounded-2xl border p-4 text-start ${on ? "border-ink bg-lilac" : "border-line bg-card hover:border-ink"}`;

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-16 pt-6 lg:grid-cols-[1fr_20rem]">
      <div>
        <h1 className="font-display text-5xl font-extrabold tracking-tight">{t("book.title")}</h1>
        <ol className="mt-6 flex flex-wrap gap-2 text-base" aria-label={t("book.progress")}>
          {steps.map((s, i) => (
            <li key={s} aria-current={i === step ? "step" : undefined}
              className={`rounded-full px-4 py-1.5 font-medium ${i === step ? "bg-ink text-pearl" : i < step ? "bg-mint" : "bg-card text-ink/60"}`}>
              {num(i + 1)}. {s}
            </li>
          ))}
        </ol>

        <div className="mt-8">
          {step === 0 && (
            <fieldset>
              <legend className="font-display text-2xl font-bold">{t("book.whatNeed")}</legend>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {services.map((s) => (
                  <button key={s.id} type="button" aria-pressed={booking.serviceId === s.id} className={choice(booking.serviceId === s.id)}
                    onClick={() => setBooking({ serviceId: s.id, doctorId: doctors.find((d) => d.id === booking.doctorId && d.services.includes(s.id)) ? booking.doctorId : null })}>
                    <span className="block font-bold">{s.name}</span>
                    <span className="text-base text-ink/70">{t("common.mins", { n: num(s.minutes) })} &middot; {priceLabel(s.from, t, lang)}</span>
                  </button>
                ))}
              </div>
              <Msg k="service" />
            </fieldset>
          )}

          {step === 1 && (
            <fieldset>
              <legend className="font-display text-2xl font-bold">{t("book.whoSee")}</legend>
              <div className="mt-4 grid gap-3">
                <button type="button" className={choice(booking.doctorId === "any")} aria-pressed={booking.doctorId === "any"} onClick={() => setBooking({ doctorId: "any" })}>
                  <span className="block font-bold">{t("book.firstAvail")}</span>
                  <span className="text-base text-ink/70">{t("book.moreSlots")}</span>
                </button>
                {eligible.map((d) => (
                  <button key={d.id} type="button" className={choice(booking.doctorId === d.id)} aria-pressed={booking.doctorId === d.id} onClick={() => setBooking({ doctorId: d.id })}>
                    <span className="block font-bold">{d.name}</span>
                    <span className="text-base text-ink/70">{t("book.dentistInfo", { role: d.role, l: d.languages })}</span>
                  </button>
                ))}
              </div>
              <Msg k="doctor" />
            </fieldset>
          )}

          {step === 2 && (
            <div>
              <h2 className="font-display text-2xl font-bold">{t("book.pickDay")}</h2>
              <div className="mt-4 flex gap-2 overflow-x-auto pb-2" role="group" aria-label={t("book.days")}>
                {days.map((d) => (
                  <button key={iso(d)} type="button" aria-pressed={booking.date === iso(d)} onClick={() => setBooking({ date: iso(d), time: null })}
                    className={`shrink-0 rounded-2xl border px-4 py-3 text-base font-medium ${booking.date === iso(d) ? "border-ink bg-ink text-pearl" : "border-line bg-card hover:border-ink"}`}>
                    {fmtDay(d, lang)}
                  </button>
                ))}
              </div>
              {booking.date && (
                <>
                  <h2 className="mt-8 font-display text-2xl font-bold">{t("book.pickTime")}</h2>
                  <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5" role="group" aria-label={t("book.times")}>
                    {slots.map((s) => (
                      <button key={s.hour} type="button" disabled={s.taken} aria-pressed={booking.time === s.hour} onClick={() => setBooking({ time: s.hour })}
                        className={`rounded-xl border px-3 py-3 text-base font-medium disabled:cursor-not-allowed disabled:text-ink/30 disabled:line-through ${booking.time === s.hour ? "border-coral bg-coral text-night" : "border-line bg-card enabled:hover:border-ink"}`}>
                        {fmtTime(s.hour, lang)}
                      </button>
                    ))}
                  </div>
                </>
              )}
              <Msg k="slot" />
            </div>
          )}

          {step === 3 && (
            <div className="grid gap-4">
              <h2 className="font-display text-2xl font-bold">{t("book.almost")}</h2>
              <div><label htmlFor="n">{t("book.fullName")}</label><input id="n" value={form.name} aria-invalid={!!err.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /><Msg k="name" /></div>
              <div><label htmlFor="p">{t("book.phoneLabel")}</label><input id="p" type="tel" dir="ltr" className="text-start" value={form.phone} aria-invalid={!!err.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /><Msg k="phone" /></div>
              <div><label htmlFor="e">{t("book.emailLabel")}</label><input id="e" type="email" dir="ltr" className="text-start" value={form.email} aria-invalid={!!err.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /><Msg k="email" /></div>
              <p className="text-base">{t("book.payNote")}</p>
            </div>
          )}
        </div>

        <div className="mt-8 flex gap-3">
          {step > 0 && <button type="button" onClick={() => setStep(step - 1)} className="rounded-full border border-ink px-6 py-3 font-bold hover:bg-lilac">{t("book.back")}</button>}
          <button type="button" onClick={next} className="rounded-full bg-ink px-8 py-3 font-bold text-pearl hover:bg-coral hover:text-night">
            {step === 3 ? t("book.confirm") : t("book.cont")}
          </button>
        </div>
      </div>

      <aside aria-label={t("book.summaryAria")} className="h-fit rounded-3xl bg-lilac p-6">
        <h2 className="font-display text-2xl font-bold">{t("book.yourVisit")}</h2>
        <dl className="mt-4 grid gap-3 text-base">
          <div><dt className="font-bold">{t("book.treatment")}</dt><dd>{service ? `${service.name} (${t("common.mins", { n: num(service.minutes) })})` : t("book.notChosen")}</dd></div>
          <div><dt className="font-bold">{t("book.dentist")}</dt><dd>{booking.doctorId === "any" ? t("book.firstAvail") : doctor ? doctor.name : t("book.notChosen")}</dd></div>
          <div><dt className="font-bold">{t("book.when")}</dt><dd>{when || t("book.notChosen")}</dd></div>
          <div><dt className="font-bold">{t("book.price")}</dt><dd>{service ? priceLabel(service.from, t, lang) : "-"}. {t("book.finalPrice")}</dd></div>
        </dl>
      </aside>
    </div>
  );
}
