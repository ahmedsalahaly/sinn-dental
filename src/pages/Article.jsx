import { Link, useParams } from "react-router-dom";
import { useI18n } from "../i18n";

export default function Article() {
  const { slug } = useParams();
  const { t, num, data } = useI18n();
  const a = data.articles.find((x) => x.slug === slug);

  if (!a) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="font-display text-4xl font-bold">{t("journal.notFound")}</h1>
        <Link to="/journal" className="mt-4 inline-block underline underline-offset-4">{t("journal.back")}</Link>
      </div>
    );
  }
  return (
    <article className="mx-auto max-w-3xl px-6 pb-16 pt-6">
      <Link to="/journal" className="text-base underline underline-offset-4">{t("journal.title")}</Link>
      <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{a.title}</h1>
      <p className="mt-2 text-base text-ink/60">{t("journal.read", { n: num(a.minutes) })}</p>
      <div className="mt-8 space-y-5">{a.body.map((p, i) => <p key={i}>{p}</p>)}</div>
      <div className="mt-12 rounded-3xl bg-lilac p-6">
        <p className="font-display text-2xl font-bold">{t("journal.ctaQ")}</p>
        <Link to="/book" className="mt-3 inline-block rounded-full bg-ink px-6 py-3 font-bold text-pearl hover:bg-coral hover:text-night">{t("journal.ctaBtn")}</Link>
      </div>
    </article>
  );
}
