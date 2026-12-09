import { useNavigate } from "react-router-dom";
import { useBooking } from "../BookingContext";
import { useI18n } from "../i18n";

const colors = ["#FF6B57", "#C9EEDF", "#E7E1F5", "#B9A8F0"];

export default function Team() {
  const { setBooking } = useBooking();
  const { t, num, data, lang } = useI18n();
  const navigate = useNavigate();
  return (
    <div className="mx-auto max-w-6xl px-6 pb-16 pt-6">
      <h1 className="font-display text-5xl font-extrabold tracking-tight">{t("team.title")}</h1>
      <p className="mt-3 max-w-[50ch]">{t("team.sub")}</p>

      <ul className="mt-10 divide-y divide-line border-y border-line">
        {data.doctors.map((d, i) => (
          <li key={d.id} className="grid gap-5 py-8 md:grid-cols-[6rem_1.3fr_1fr_auto] md:items-center md:gap-8">
            <div className="flex h-20 w-20 items-center justify-center rounded-full font-display text-2xl font-bold text-night"
              style={{ background: colors[i] }} aria-hidden="true">
              {d.name.split(" ").slice(1).map((w) => w[0]).join("")}
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold">{d.name}</h2>
              <p className="text-base font-medium text-coral">{d.role}</p>
              <p className="mt-2">{d.bio}</p>
            </div>
            <div className="text-base">
              <p>{t("team.years", { n: num(d.years) })}</p>
              <p>{t("team.langs", { l: d.languages })}</p>
              <p className="mt-2 text-ink/70">{d.services.slice(0, 4).map((id) => data.services.find((s) => s.id === id).name).join(lang === "ar" ? "، " : ", ")}</p>
            </div>
            <button onClick={() => { setBooking({ doctorId: d.id, serviceId: d.services[0] }); navigate("/book"); }}
              className="w-fit rounded-full border border-ink px-5 py-2.5 text-base font-medium hover:bg-ink hover:text-pearl">{t("team.bookWith", { name: d.short })}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
