import { Link } from "react-router-dom";
import { useI18n } from "../i18n";

export default function Journal() {
  const { t, num, data } = useI18n();
  return (
    <div className="mx-auto max-w-4xl px-6 pb-16 pt-6">
      <h1 className="font-display text-5xl font-extrabold tracking-tight">{t("journal.title")}</h1>
      <p className="mt-3">{t("journal.sub")}</p>
      <ul className="mt-10 divide-y divide-line border-y border-line">
        {data.articles.map((a) => (
          <li key={a.slug} className="py-7">
            <Link to={`/journal/${a.slug}`} className="group block">
              <p className="text-base text-ink/60">{t("journal.read", { n: num(a.minutes) })}</p>
              <h2 className="font-display text-3xl font-bold group-hover:text-coral">{a.title}</h2>
              <p className="mt-2 max-w-[56ch]">{a.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
