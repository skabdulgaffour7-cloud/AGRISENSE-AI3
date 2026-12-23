import { useCallback, useEffect, useState } from "react";
import { Landing } from "./components/Landing";
import { Results } from "./components/Results";
import { Wizard } from "./components/Wizard";
import { SproutIcon, GlobeIcon } from "./components/Icons";
import { analyse, getMeta } from "./lib/api";
import { t, type Lang } from "./lib/i18n";
import type { Analysis, FormState, Meta } from "./types";

type View = "landing" | "wizard" | "results";

const EMPTY_FORM: FormState = {
  district: "",
  mandal: "",
  village: "",
  season: "",
  soilType: "",
  ph: "",
  nitrogen: "",
  phosphorus: "",
  potassium: "",
  moisture: "",
};

function readStoredLang(): Lang {
  try {
    return localStorage.getItem("agrisense-lang") === "en" ? "en" : "te";
  } catch {
    return "te";
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(readStoredLang);
  const [view, setView] = useState<View>("landing");
  const [meta, setMeta] = useState<Meta | null>(null);
  const [metaFailed, setMetaFailed] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [photo, setPhoto] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);

  const loadMeta = useCallback(() => {
    setMetaFailed(false);
    getMeta()
      .then(setMeta)
      .catch(() => setMetaFailed(true));
  }, []);

  useEffect(loadMeta, [loadMeta]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = lang === "te" ? "అగ్రిసెన్స్ AI — పంట సూచనలు" : "AgriSense AI — Crop suggestions";
    try {
      localStorage.setItem("agrisense-lang", lang);
    } catch {
      /* storage may be blocked; the language still works for this visit */
    }
  }, [lang]);

  async function runAnalysis() {
    const result = await analyse(form);
    setAnalysis(result);
    setView("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startNew() {
    setForm(EMPTY_FORM);
    setPhoto(null);
    setAnalysis(null);
    setView("wizard");
  }

  return (
    <div className="app">
      <a className="skip-link" href="#main">{lang === "te" ? "ప్రధాన విషయానికి వెళ్లండి" : "Skip to content"}</a>
      <header className="site-header">
        <button type="button" className="brand" onClick={() => setView("landing")} aria-label={t(lang, "brand")}>
          <span className="brand-mark"><SproutIcon size={22} /></span>
          <span className="brand-text">
            <span className="brand-name" lang={lang}>{t(lang, "brand")}</span>
            <span className="brand-tag" lang={lang}>{t(lang, "tagline")}</span>
          </span>
        </button>
        <button
          type="button"
          className="lang-toggle"
          onClick={() => setLang(lang === "te" ? "en" : "te")}
          aria-label={t(lang, "langLabel")}
        >
          <GlobeIcon size={16} />
          <span>{t(lang, "langSwitch")}</span>
        </button>
      </header>

      <main id="main" className="main">
        {view === "landing" && (
          <Landing lang={lang} metaReady={!!meta} onStart={() => setView("wizard")} />
        )}

        {view === "wizard" && (
          <Wizard
            lang={lang}
            meta={meta}
            metaFailed={metaFailed}
            onRetryMeta={loadMeta}
            form={form}
            setForm={setForm}
            photo={photo}
            setPhoto={setPhoto}
            onSubmit={runAnalysis}
            onExit={() => setView("landing")}
          />
        )}

        {view === "results" && analysis && (
          <Results
            lang={lang}
            analysis={analysis}
            onEdit={() => setView("wizard")}
            onNew={startNew}
          />
        )}
      </main>

      <footer className="site-footer">
        <p lang={lang}><strong>{t(lang, "brand")}</strong> · {t(lang, "footerNote")}</p>
        <p className="small" lang={lang}>{t(lang, "footerAbout")}</p>
      </footer>
    </div>
  );
}
