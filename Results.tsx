import { DISTRICT_TE, MISSING_LABEL, SEASON_LABEL, SOIL_LABEL, reasonText, t, type Lang } from "../lib/i18n";
import type { Analysis, CropResult } from "../types";
import { AlertIcon, ArrowLeft, CheckIcon, DropIcon, InfoIcon } from "./Icons";

type Props = {
  lang: Lang;
  analysis: Analysis;
  onEdit: () => void;
  onNew: () => void;
};

const FIT_KEY = {
  strong: "fitStrong",
  moderate: "fitModerate",
  limited: "fitLimited",
} as const;

export function Results({ lang, analysis, onEdit, onNew }: Props) {
  const inp = analysis.input;
  const districtLabel = lang === "te" ? DISTRICT_TE[inp.district] ?? inp.district : inp.district;
  const seasonLabel = lang === "te" ? SEASON_LABEL[inp.season].te : SEASON_LABEL[inp.season].en;
  const soilLabel = lang === "te" ? SOIL_LABEL[inp.soil_type].te : SOIL_LABEL[inp.soil_type].en;
  const generated = new Date(analysis.generated_at).toLocaleString(lang === "te" ? "te-IN" : "en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <div className="results fade-up">
      <header className="results-head">
        <button type="button" className="btn btn-ghost" onClick={onEdit}>
          <ArrowLeft size={16} /> {t(lang, "editInputs")}
        </button>
        <h1 lang={lang}>{t(lang, "resultsTitle")}</h1>
        <p className="muted" lang={lang}>{t(lang, "resultsIntro")}</p>

        <dl className="summary">
          <div>
            <dt lang={lang}>{t(lang, "district")}</dt>
            <dd lang={lang}>{districtLabel}</dd>
          </div>
          <div>
            <dt lang={lang}>{t(lang, "mandal")} / {t(lang, "village")}</dt>
            <dd>
              {inp.mandal}, {inp.village}{" "}
              <span className="tag" lang={lang}>{t(lang, "villageFarmer")}</span>
            </dd>
          </div>
          <div>
            <dt lang={lang}>{t(lang, "season")}</dt>
            <dd lang={lang}>{seasonLabel}</dd>
          </div>
          <div>
            <dt lang={lang}>{t(lang, "soilType")}</dt>
            <dd lang={lang}>{soilLabel}</dd>
          </div>
          <div>
            <dt lang={lang}>{t(lang, "generatedAt")}</dt>
            <dd>{generated}</dd>
          </div>
        </dl>
      </header>

      <aside className="notice" role="note">
        <InfoIcon size={18} />
        <div>
          <p lang={lang}>{t(lang, "modeNote")}</p>
          <p className="small" lang={lang}>{t(lang, "photoNotAnalysed")}</p>
        </div>
      </aside>

      <ol className="ranked" aria-label={t(lang, "resultsTitle")}>
        {analysis.crops.map((crop, i) => (
          <CropRow key={crop.id} lang={lang} crop={crop} rank={i + 1} />
        ))}
      </ol>

      <p className="sources-note" lang={lang}>
        <AlertIcon size={16} /> {t(lang, "sourcesNote")}
      </p>

      <section className="yield" aria-labelledby="yield-title">
        <h2 id="yield-title" lang={lang}>{t(lang, "yieldTitle")}</h2>
        <p className="yield-state" lang={lang}>{t(lang, "yieldUnavailable")}</p>
        <p className="muted small" lang={lang}>{t(lang, "yieldReason")}</p>
      </section>

      <p className="disclaimer" lang={lang}>
        <AlertIcon size={16} /> {t(lang, "disclaimer")}
      </p>

      <footer className="results-actions">
        <button type="button" className="btn btn-primary" onClick={onNew}>
          {t(lang, "newAnalysis")}
        </button>
      </footer>
    </div>
  );
}

function CropRow({ lang, crop, rank }: { lang: Lang; crop: CropResult; rank: number }) {
  const name = lang === "te" ? crop.name_te : crop.name_en;
  const other = lang === "te" ? crop.name_en : crop.name_te;
  return (
    <li className="crop">
      <span className="rank" aria-hidden="true">{String(rank).padStart(2, "0")}</span>
      <div className="crop-body">
        <div className="crop-title">
          <h3 lang={lang}>{name}</h3>
          <p className="other-name" lang={lang === "te" ? "en" : "te"}>{other}</p>
        </div>

        <div className="fit" aria-label={`${t(lang, "fit")}: ${t(lang, FIT_KEY[crop.fit_band])}`}>
          <span className={`fit-label fit-${crop.fit_band}`} lang={lang}>{t(lang, FIT_KEY[crop.fit_band])}</span>
          <span className="fit-meter" aria-hidden="true">
            {Array.from({ length: crop.max_score }, (_, i) => (
              <span key={i} className={i < crop.score ? "on" : undefined} />
            ))}
          </span>
          <span className="score-text">
            {t(lang, "scoreLabel")} {crop.score}/{crop.max_score}
          </span>
        </div>

        <div className="crop-detail">
          <section>
            <h4 lang={lang}>{t(lang, "whyTitle")}</h4>
            {crop.reasons.length === 0 ? (
              <p className="muted small" lang={lang}>—</p>
            ) : (
              <ul className="check-list">
                {crop.reasons.map((r, idx) => (
                  <li key={idx} lang={lang}>
                    <CheckIcon size={15} /> {reasonText(lang, r)}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <h4 lang={lang}>{t(lang, "risksTitle")}</h4>
            {crop.risks.length === 0 ? (
              <p className="muted small" lang={lang}>{t(lang, "noRisks")}</p>
            ) : (
              <ul className="risk-list">
                {crop.risks.map((r, idx) => (
                  <li key={idx} lang={lang}>
                    <AlertIcon size={15} /> {reasonText(lang, r)}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {crop.missing.length > 0 && (
          <p className="missing" lang={lang}>
            <strong>{t(lang, "missingTitle")}:</strong>{" "}
            {crop.missing.map((m) => (lang === "te" ? MISSING_LABEL[m]?.te : MISSING_LABEL[m]?.en) ?? m).join(", ")}
          </p>
        )}

        <p className="water" lang={lang}>
          <DropIcon size={16} /> {t(lang, "waterNeed")}: <strong>{t(lang, `water_${crop.water_need}` as "water_low")}</strong>
        </p>
      </div>
    </li>
  );
}
