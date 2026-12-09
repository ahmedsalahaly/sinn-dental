import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "../BookingContext";
import { useI18n } from "../i18n";

// The tooth's face changes with the slider
export default function NervousTooth() {
  const [n, setN] = useState(3);
  const { setBooking } = useBooking();
  const { t, num } = useI18n();
  const navigate = useNavigate();
  const k = 26 - n * 4.2;
  const band = n <= 3 ? 0 : n <= 6 ? 1 : 2;
  const message = [t("nerv.low"), t("nerv.mid"), t("nerv.high")][band];
  const serviceId = band === 2 ? "calm" : "checkup";
  const cta = band === 2 ? t("nerv.bookCalm") : t("nerv.bookCheckup");

  return (
    <div className="rounded-3xl border border-line bg-card p-6">
      <svg viewBox="0 0 200 220" className="mx-auto h-56 w-auto" role="img" aria-label={t("nerv.alt")}>
        <path d="M100 20 C70 5 30 15 28 60 C26 100 50 120 55 160 C58 190 62 205 72 205 C84 205 86 170 100 170 C114 170 116 205 128 205 C138 205 142 190 145 160 C150 120 174 100 172 60 C170 15 130 5 100 20Z"
          fill="#F7F5FA" stroke="#1B1530" strokeWidth="5" strokeLinejoin="round" />
        <circle className="blink" cx="80" cy="88" r="6" fill="#1B1530" />
        <circle className="blink" cx="120" cy="88" r="6" fill="#1B1530" />
        {n >= 6 && (
          <g stroke="#1B1530" strokeWidth="4" strokeLinecap="round">
            <path d="M68 74 L90 78" /><path d="M132 74 L110 78" />
          </g>
        )}
        <path d={`M76 122 Q100 ${122 + k} 124 122`} fill="none" stroke="#FF6B57" strokeWidth="6" strokeLinecap="round" />
        {n >= 8 && <path d="M150 62 q8 12 0 18 q-8 -6 0 -18Z" fill="#C9EEDF" stroke="#1B1530" strokeWidth="2.5" />}
      </svg>

      <label htmlFor="nerv" className="mt-4 flex justify-between gap-4 font-bold">
        <span>{t("nerv.q")}</span>
        <span aria-live="polite" className="shrink-0">{t("nerv.of", { n: num(n), max: num(10) })}</span>
      </label>
      <input id="nerv" type="range" min="0" max="10" value={n} onChange={(e) => setN(Number(e.target.value))}
        className="!border-0 !bg-transparent !p-0 accent-[#FF6B57]" />
      <p className="mt-3 min-h-[3.5rem]">{message}</p>
      <button onClick={() => { setBooking({ serviceId }); navigate("/book"); }}
        className="mt-3 rounded-full bg-coral px-6 py-3 font-bold text-night hover:bg-ink hover:text-pearl">
        {cta}
      </button>
    </div>
  );
}
