import { t, type Lang } from "../lib/i18n";
import { ArrowRight, DropIcon } from "./Icons";

// Original illustration drawn for this app: furrows receding to a horizon.
// It is not a photograph. Replace with a licensed photo of an AP field when one
// is available, keeping the alt text accurate.
function FieldIllustration() {
  const rows = Array.from({ length: 9 }, (_, i) => {
    const y = 250 + i * i * 2.4 + i * 14;
    const inset = 18 + i * 6;
    return { y, inset, color: i % 2 === 0 ? "#8B6548" : "#A9BFA6" };
  });
  return (
    <svg viewBox="0 0 560 440" role="img" aria-label="Illustration of furrowed fields under a morning sky">
      <rect width="560" height="440" fill="#DCEAF0" />
      <circle cx="418" cy="118" r="46" fill="#D5A64A" />
      <path d="M0 210 C 90 176, 170 190, 240 206 S 420 226, 560 190 L560 240 L0 240 Z" fill="#B8CBB7" />
      <path d="M0 232 C 120 208, 260 222, 380 214 S 500 206, 560 214 L560 250 L0 250 Z" fill="#5E8060" />
      {rows.map((r, i) => (
        <path
          key={i}
          d={`M${r.inset} ${r.y} L${560 - r.inset} ${r.y}`}
          stroke={r.color}
          strokeWidth={3 + i * 0.6}
          strokeLinecap="round"
          opacity={0.9}
        />
      ))}
      <rect x="0" y="392" width="560" height="48" fill="#244B3B" />
    </svg>
  );
}

export function Landing({ lang, onStart, metaReady }: { lang: Lang; onStart: () => void; metaReady: boolean }) {
  const steps = [
    { n: "01", title: t(lang, "step1"), body: t(lang, "step1Body") },
    { n: "02", title: t(lang, "step2"), body: t(lang, "step2Body") },
    { n: "03", title: t(lang, "step3"), body: t(lang, "step3Body") },
  ];
  const limits = [t(lang, "limit1"), t(lang, "limit2"), t(lang, "limit3")];

  return (
    <div className="landing">
      <section className="hero">
        <div className="hero-copy fade-up">
          <p className="eyebrow">{t(lang, "heroEyebrow")}</p>
          <h1 lang={lang}>{t(lang, "heroTitle")}</h1>
          <p className="lede" lang={lang}>{t(lang, "heroBody")}</p>
          <div className="hero-actions">
            <button type="button" className="btn btn-primary" onClick={onStart} disabled={!metaReady}>
              {t(lang, "startCta")}
              <ArrowRight size={18} />
            </button>
            <span className="scope-tag">
              <span className="dot" aria-hidden="true" />
              {t(lang, "scopeNote")}
            </span>
          </div>
        </div>
        <div className="hero-art fade-up delay">
          <FieldIllustration />
        </div>
      </section>

      <section className="steps-section" aria-labelledby="steps-title">
        <h2 id="steps-title" className="section-title" lang={lang}>{t(lang, "stepsTitle")}</h2>
        <ol className="steps">
          {steps.map((s) => (
            <li key={s.n}>
              <span className="step-num">{s.n}</span>
              <h3 lang={lang}>{s.title}</h3>
              <p lang={lang}>{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="limits" aria-labelledby="limits-title">
        <div className="limits-head">
          <DropIcon size={22} />
          <h2 id="limits-title" lang={lang}>{t(lang, "limitsTitle")}</h2>
        </div>
        <ul>
          {limits.map((l) => (
            <li key={l} lang={lang}>{l}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
