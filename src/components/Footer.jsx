import { Link } from "react-router-dom";
import { useI18n } from "../i18n";
import Ltr from "./Ltr";

export default function Footer() {
  const { t, data } = useI18n();
  const { clinic } = data;
  return (
    <footer className="mt-10 border-t border-line bg-deep text-ondeep">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 text-base md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-2xl font-extrabold">{clinic.name}</p>
          <p className="mt-2 max-w-[36ch]">{t("footer.tagline")}</p>
        </div>
        <div>
          <p className="font-bold">{t("footer.visit")}</p>
          <p className="mt-2">{clinic.address}</p>
          {clinic.hours.map(([d, h]) => <p key={d}>{d}: {h}</p>)}
        </div>
        <div>
          <p className="font-bold">{t("footer.talk")}</p>
          <p className="mt-2"><Ltr>{clinic.phone}</Ltr></p>
          <p><Ltr>{clinic.email}</Ltr></p>
          <p className="mt-3"><Link to="/book" className="underline underline-offset-4">{t("footer.bookOnline")}</Link></p>
        </div>
      </div>
    </footer>
  );
}
