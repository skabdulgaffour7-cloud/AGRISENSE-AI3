import { useCallback, useEffect, useState } from "react";
import { getClimate } from "../lib/api";
import { t, type Lang } from "../lib/i18n";
import type { ClimateResponse } from "../types";

type State =
  | { kind: "checking" }
  | { kind: "ready"; data: ClimateResponse }
  | { kind: "error" };

// Three separate layers: past trend, current conditions, short forecast.
// Nothing is drawn until a verified provider returns real values. Until then
// each layer says it is unavailable.
export function Climate({ lang }: { lang: Lang }) {
  const [state, setState] = useState<State>({ kind: "checking" });

  const load = useCallback(() => {
    setState({ kind: "checking" });
    getClimate()
      .then((data) => setState({ kind: "ready", data }))
      .catch(() => setState({ kind: "error" }));
  }, []);

  useEffect(load, [load]);

  const layers = [
    { key: "historical", label: t(lang, "historical") },
    { key: "current", label: t(lang, "current") },
    { key: "forecast", label: t(lang, "forecast") },
  ] as const;

  return (
    <section className="climate" aria-labelledby="climate-title">
      <div className="climate-head">
        <h3 id="climate-title" lang={lang}>{t(lang, "climate")}</h3>
        {state.kind === "ready" && (
          <button type="button" className="btn btn-ghost" onClick={load}>
            {t(lang, "retry")}
          </button>
        )}
      </div>
      <p className="muted" lang={lang}>{t(lang, "climateHelp")}</p>

      {state.kind === "checking" && (
        <p className="status" role="status" lang={lang}>{t(lang, "climateChecking")}</p>
      )}

      {state.kind === "error" && (
        <div className="inline-error" role="alert">
          <p lang={lang}>{t(lang, "climateFailed")}</p>
          <button type="button" className="btn btn-ghost" onClick={load}>
            {t(lang, "retry")}
          </button>
        </div>
      )}

      {state.kind === "ready" && (
        <>
          <ul className="climate-layers">
            {layers.map((layer) => (
              <li key={layer.key} className="layer">
                <h4 lang={lang}>{layer.label}</h4>
                <p className="layer-state" lang={lang}>{t(lang, "unavailable")}</p>
              </li>
            ))}
          </ul>
          <p className="muted small" lang={lang}>
            {t(lang, "climateNoProvider")}
          </p>
        </>
      )}
    </section>
  );
}
