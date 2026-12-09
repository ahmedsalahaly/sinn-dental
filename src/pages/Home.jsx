import { Link, useNavigate } from "react-router-dom";
import NervousTooth from "../components/NervousTooth";
import { useBooking } from "../BookingContext";
import { useI18n } from "../i18n";
import { priceLabel } from "../lib";

export default function Home() {
  const { setBooking } = useBooking();
  const { t, lang, data } = useI18n();
  const navigate = useNavigate();
  const { services, steps, testimonials } = data;
  const featured = ["calm", "checkup", "whitening", "implant"].map((id) => services.find((s) => s.id === id));

  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-8 md:grid-cols-[1.1fr_1fr] md:items-center">
        <div>
          <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">{t("home.h1")}</h1>
          <p className="mt-6 max-w-[40ch]">{t("home.sub")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/book" className="rounded-full bg-ink px-7 py-3.5 font-bold text-pearl hover:bg-coral hover:text-night">{t("home.bookVisit")}</Link>
            <Link to="/smile-map" className="rounded-full border border-ink px-7 py-3.5 font-bold hover:bg-lilac">{t("home.exploreMap")}</Link>
          </div>
        </div>
        <NervousTooth />
      </section>

      <section className="bg-lilac">
        <dl className="mx-auto grid max-w-6xl gap-8 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {t("home.facts").map((f) => (
            <div key={f.t}>
              <dt className="font-display text-2xl font-bold">{f.t}</dt>
              <dd className="mt-1 text-base">{f.d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-4xl font-bold tracking-tight">{t("home.startTitle")}</h2>
          <Link to="/services" className="shrink-0 text-base underline underline-offset-4">{t("home.allServices")}</Link>
        </div>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {featured.map((s) => (
            <li key={s.id} className="grid gap-3 py-6 md:grid-cols-[1fr_2fr_auto] md:items-center md:gap-8">
              <h3 className="font-display text-2xl font-bold">{s.name}</h3>
              <p>{s.text}</p>
              <div className="flex items-center gap-4 md:flex-col md:items-end md:gap-2">
                <span className="font-bold">{priceLabel(s.from, t, lang)}</span>
                <button onClick={() => { setBooking({ serviceId: s.id }); navigate("/book"); }}
                  className="rounded-full border border-ink px-5 py-2 text-base font-medium hover:bg-ink hover:text-pearl">{t("home.book")}</button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <h2 className="font-display text-4xl font-bold tracking-tight">{t("home.firstTitle")}</h2>
        <ol className="mt-10 grid gap-0 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="border-s-4 border-coral py-2 ps-5 md:pe-6" style={{ marginTop: i % 2 ? "1.5rem" : 0 }}>
              <h3 className="font-display text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-base">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-mint">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[2fr_1fr_1fr]">
          {testimonials.map((q, i) => (
            <figure key={q.name}>
              <blockquote className={`font-display font-bold leading-snug ${i === 0 ? "text-3xl" : "text-xl"}`}>&ldquo;{q.quote}&rdquo;</blockquote>
              <figcaption className="mt-3 text-base">{q.name}, {q.detail}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{t("home.ctaTitle")}</h2>
        <p className="mx-auto mt-3 max-w-[40ch]">{t("home.ctaSub")}</p>
        <Link to="/book" className="mt-8 inline-block rounded-full bg-coral px-8 py-4 font-bold text-night hover:bg-ink hover:text-pearl">{t("home.ctaBtn")}</Link>
      </section>
    </>
  );
}
