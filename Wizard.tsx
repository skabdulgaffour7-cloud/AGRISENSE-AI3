import { useEffect, useId, useState } from "react";
import { ApiError } from "../lib/api";
import {
  DISTRICT_TE,
  SEASON_LABEL,
  SOIL_LABEL,
  errorText,
  t,
  type Lang,
} from "../lib/i18n";
import {
  hasErrors,
  validatePhoto,
  validateLocation,
  validateSeason,
  validateSoil,
} from "../lib/validation";
import type { FieldErrors, FormState, Meta, Season, SoilId } from "../types";
import { AlertIcon, ArrowLeft, ArrowRight, CheckIcon, InfoIcon, UploadIcon } from "./Icons";
import { Climate } from "./Climate";

type Props = {
  lang: Lang;
  meta: Meta | null;
  metaFailed: boolean;
  onRetryMeta: () => void;
  form: FormState;
  setForm: (next: FormState) => void;
  photo: File | null;
  setPhoto: (f: File | null) => void;
  onSubmit: () => Promise<void>;
  onExit: () => void;
};

const STEP_TITLES = ["location", "soil", "season"] as const;

// API field names differ from the form's field names in two places.
const SERVER_FIELD_TO_FORM: Record<string, string> = {
  moisture_pct: "moisture",
  soil_type: "soilType",
};

export function Wizard(props: Props) {
  const { lang, meta, form, setForm, photo, setPhoto } = props;
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string>("");
  const [submitError, setSubmitError] = useState<string>("");
  const [busy, setBusy] = useState(false);
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;

  // Object URL for the preview. Revoked on replace, remove and unmount.
  useEffect(() => {
    if (!photo) {
      setPhotoUrl(null);
      return;
    }
    const url = URL.createObjectURL(photo);
    setPhotoUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [photo]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm({ ...form, [key]: value });
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  function onPickPhoto(file: File | undefined) {
    if (!file) return;
    const problem = validatePhoto(file);
    if (problem) {
      setPhotoError(problem);
      return;
    }
    setPhotoError("");
    setPhoto(file);
  }

  function goNext() {
    const check = [validateLocation, validateSoil, validateSeason][step];
    const stepErrors = check(form);
    if (hasErrors(stepErrors)) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setSubmitError("");
    setStep((s) => Math.min(s + 1, STEP_TITLES.length - 1));
  }

  function goBack() {
    setErrors({});
    if (step === 0) props.onExit();
    else setStep((s) => s - 1);
  }

  async function submit() {
    const e = validateSeason(form);
    if (hasErrors(e)) {
      setErrors(e);
      return;
    }
    setBusy(true);
    setSubmitError("");
    try {
      await props.onSubmit();
    } catch (err) {
      setBusy(false);
      if (err instanceof ApiError && err.kind === "validation") {
        const mapped: FieldErrors = {};
        for (const item of err.errors) {
          const key = SERVER_FIELD_TO_FORM[item.field] ?? item.field;
          mapped[key as keyof FormState] = item.code;
        }
        setErrors(mapped);
        // Jump to the first step that contains an error, keeping the entered values.
        const soilFields = ["ph", "nitrogen", "phosphorus", "potassium", "moisture", "soilType"];
        const locFields = ["district", "mandal", "village"];
        if (Object.keys(mapped).some((k) => locFields.includes(k))) setStep(0);
        else if (Object.keys(mapped).some((k) => soilFields.includes(k))) setStep(1);
        else setStep(2);
        return;
      }
      setSubmitError(err instanceof ApiError && err.kind === "network" ? t(lang, "errNetwork") : t(lang, "errSubmit"));
    }
  }

  if (!meta) {
    return (
      <div className="wizard wizard-centered">
        {props.metaFailed ? (
          <div className="inline-error" role="alert">
            <p lang={lang}>{t(lang, "errNetwork")}</p>
            <button type="button" className="btn btn-primary" onClick={props.onRetryMeta}>
              {t(lang, "tryAgain")}
            </button>
          </div>
        ) : (
          <p className="status" role="status" lang={lang}>{t(lang, "loadingMeta")}</p>
        )}
        <button type="button" className="btn btn-ghost" onClick={props.onExit}>
          <ArrowLeft size={16} /> {t(lang, "back")}
        </button>
      </div>
    );
  }

  const progress = ((step + 1) / STEP_TITLES.length) * 100;

  return (
    <div className="wizard fade-up">
      <header className="wizard-head">
        <p className="eyebrow" lang={lang}>
          {t(lang, "stepLabel")} {step + 1} {t(lang, "of")} {STEP_TITLES.length}
        </p>
        <h1 lang={lang}>{t(lang, "wizardTitle")}</h1>
        <ol className="progress" aria-label="Progress">
          {STEP_TITLES.map((key, i) => (
            <li key={key} className={i <= step ? "done" : undefined} aria-current={i === step ? "step" : undefined}>
              <span className="progress-dot">{i < step ? <CheckIcon size={14} /> : i + 1}</span>
              <span lang={lang}>{t(lang, key)}</span>
            </li>
          ))}
        </ol>
        <div className="progress-bar" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>
      </header>

      {step === 0 && (
        <section className="panel" aria-labelledby={id("loc")}>
          <h2 id={id("loc")} lang={lang}>{t(lang, "location")}</h2>
          <p className="muted" lang={lang}>
            {t(lang, "state")}: <strong>Andhra Pradesh</strong>
          </p>

          <div className="field">
            <label htmlFor={id("district")} lang={lang}>{t(lang, "district")}</label>
            <select
              id={id("district")}
              value={form.district}
              aria-invalid={!!errors.district}
              aria-describedby={errors.district ? id("district-err") : undefined}
              onChange={(e) => set("district", e.target.value)}
            >
              <option value="">{t(lang, "selectDistrict")}</option>
              {meta.districts.map((d) => (
                <option key={d} value={d}>
                  {lang === "te" ? `${DISTRICT_TE[d] ?? d}` : d}
                </option>
              ))}
            </select>
            <FieldError id={id("district-err")} lang={lang} code={errors.district} />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor={id("mandal")} lang={lang}>{t(lang, "mandal")}</label>
              <input
                id={id("mandal")}
                type="text"
                value={form.mandal}
                maxLength={80}
                autoComplete="off"
                aria-invalid={!!errors.mandal}
                aria-describedby={errors.mandal ? id("mandal-err") : undefined}
                onChange={(e) => set("mandal", e.target.value)}
              />
              <FieldError id={id("mandal-err")} lang={lang} code={errors.mandal} />
            </div>
            <div className="field">
              <label htmlFor={id("village")} lang={lang}>{t(lang, "village")}</label>
              <input
                id={id("village")}
                type="text"
                value={form.village}
                maxLength={80}
                autoComplete="off"
                aria-invalid={!!errors.village}
                aria-describedby={errors.village ? id("village-err") : undefined}
                onChange={(e) => set("village", e.target.value)}
              />
              <FieldError id={id("village-err")} lang={lang} code={errors.village} />
            </div>
          </div>
          <p className="note" lang={lang}>
            <InfoIcon size={16} /> {t(lang, "typedNote")}
          </p>
        </section>
      )}

      {step === 1 && (
        <section className="panel" aria-labelledby={id("soil")}>
          <h2 id={id("soil")} lang={lang}>{t(lang, "soil")}</h2>

          <div className="photo-block">
            <h3 lang={lang}>{t(lang, "photoTitle")}</h3>
            <p className="muted" lang={lang}>{t(lang, "photoHelp")}</p>
            {photoUrl ? (
              <div className="photo-preview">
                <img src={photoUrl} alt="" />
                <div className="photo-actions">
                  <label className="btn btn-ghost" htmlFor={id("photo")}>
                    {t(lang, "photoReplace")}
                  </label>
                  <button type="button" className="btn btn-ghost danger" onClick={() => setPhoto(null)}>
                    {t(lang, "photoRemove")}
                  </button>
                </div>
              </div>
            ) : (
              <label className="photo-drop" htmlFor={id("photo")}>
                <UploadIcon size={22} />
                <span lang={lang}>{t(lang, "photoChoose")}</span>
              </label>
            )}
            <input
              id={id("photo")}
              className="visually-hidden"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => {
                onPickPhoto(e.target.files?.[0]);
                e.currentTarget.value = "";
              }}
            />
            {photoError && (
              <p className="field-error" role="alert" lang={lang}>
                <AlertIcon size={15} /> {photoError === "errPhotoType" ? t(lang, "errPhotoType") : t(lang, "errPhotoSize")}
              </p>
            )}
            <p className="note" lang={lang}>
              <InfoIcon size={16} /> {t(lang, "photoLimit")}
            </p>
          </div>

          <div className="field">
            <label htmlFor={id("soiltype")} lang={lang}>{t(lang, "soilType")}</label>
            <select
              id={id("soiltype")}
              value={form.soilType}
              aria-invalid={!!errors.soilType}
              aria-describedby={errors.soilType ? id("soiltype-err") : undefined}
              onChange={(e) => set("soilType", e.target.value as SoilId | "")}
            >
              <option value="">{lang === "te" ? "ఎంచుకోండి" : "Choose"}</option>
              {(meta.soils as SoilId[]).map((s) => (
                <option key={s} value={s}>
                  {lang === "te" ? SOIL_LABEL[s].te : SOIL_LABEL[s].en}
                </option>
              ))}
            </select>
            <FieldError id={id("soiltype-err")} lang={lang} code={errors.soilType} />
          </div>

          <h3 className="soil-test-title" lang={lang}>{t(lang, "soilTestTitle")}</h3>
          <p className="muted" lang={lang}>{t(lang, "soilTestHelp")}</p>
          <div className="grid-fields">
            <NumberField
              id={id("ph")}
              label={t(lang, "ph")}
              hint={t(lang, "phHint")}
              value={form.ph}
              step="0.1"
              min={0}
              max={14}
              onChange={(v) => set("ph", v)}
              error={errors.ph}
              lang={lang}
            />
            <NumberField
              id={id("n")}
              label={t(lang, "nitrogen")}
              hint={t(lang, "kgHa")}
              value={form.nitrogen}
              step="1"
              min={0}
              max={1000}
              onChange={(v) => set("nitrogen", v)}
              error={errors.nitrogen}
              lang={lang}
            />
            <NumberField
              id={id("p")}
              label={t(lang, "phosphorus")}
              hint={t(lang, "kgHa")}
              value={form.phosphorus}
              step="1"
              min={0}
              max={1000}
              onChange={(v) => set("phosphorus", v)}
              error={errors.phosphorus}
              lang={lang}
            />
            <NumberField
              id={id("k")}
              label={t(lang, "potassium")}
              hint={t(lang, "kgHa")}
              value={form.potassium}
              step="1"
              min={0}
              max={1000}
              onChange={(v) => set("potassium", v)}
              error={errors.potassium}
              lang={lang}
            />
            <NumberField
              id={id("moist")}
              label={t(lang, "moisture")}
              hint={t(lang, "percent")}
              value={form.moisture}
              step="0.1"
              min={0}
              max={100}
              onChange={(v) => set("moisture", v)}
              error={errors.moisture}
              lang={lang}
            />
          </div>
        </section>
      )}

      {step === 2 && (
        <section className="panel" aria-labelledby={id("season")}>
          <h2 id={id("season")} lang={lang}>{t(lang, "season")}</h2>
          <p className="muted" lang={lang}>{t(lang, "seasonHelp")}</p>
          <div className="season-group" role="group" aria-label={t(lang, "season")}>
            {(meta.seasons as Season[]).map((s) => {
              const chosen = form.season === s;
              return (
                <button
                  key={s}
                  type="button"
                  className={`season-option${chosen ? " chosen" : ""}`}
                  aria-pressed={chosen}
                  onClick={() => set("season", s)}
                >
                  <span className="season-name" lang={lang}>{lang === "te" ? SEASON_LABEL[s].te : SEASON_LABEL[s].en}</span>
                  <span className="season-desc" lang={lang}>{lang === "te" ? SEASON_LABEL[s].desc.te : SEASON_LABEL[s].desc.en}</span>
                </button>
              );
            })}
          </div>
          <FieldError id={id("season-err")} lang={lang} code={errors.season} />

          <Climate lang={lang} />
        </section>
      )}

      {submitError && (
        <p className="field-error block" role="alert" lang={lang}>
          <AlertIcon size={15} /> {submitError}
        </p>
      )}

      <footer className="wizard-actions">
        <button type="button" className="btn btn-ghost" onClick={goBack} disabled={busy}>
          <ArrowLeft size={16} /> {t(lang, "back")}
        </button>
        {step < STEP_TITLES.length - 1 ? (
          <button type="button" className="btn btn-primary" onClick={goNext}>
            {t(lang, "next")} <ArrowRight size={16} />
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={submit} disabled={busy} aria-busy={busy}>
            {busy ? t(lang, "loading") : t(lang, "submit")} {!busy && <ArrowRight size={16} />}
          </button>
        )}
      </footer>
    </div>
  );
}

function FieldError({ id, lang, code }: { id: string; lang: Lang; code?: string }) {
  if (!code) return null;
  return (
    <p id={id} className="field-error" role="alert" lang={lang}>
      <AlertIcon size={15} /> {errorText(lang, code)}
    </p>
  );
}

function NumberField(props: {
  id: string;
  label: string;
  hint: string;
  value: string;
  step: string;
  min: number;
  max: number;
  onChange: (v: string) => void;
  error?: string;
  lang: Lang;
}) {
  const errId = `${props.id}-err`;
  return (
    <div className="field">
      <label htmlFor={props.id}>
        <span lang={props.lang}>{props.label}</span>
        <span className="hint-inline" lang={props.lang}>{props.hint}</span>
      </label>
      <input
        id={props.id}
        type="number"
        inputMode="decimal"
        step={props.step}
        min={props.min}
        max={props.max}
        value={props.value}
        placeholder="—"
        aria-invalid={!!props.error}
        aria-describedby={props.error ? errId : undefined}
        onChange={(e) => props.onChange(e.target.value)}
      />
      <FieldError id={errId} lang={props.lang} code={props.error} />
    </div>
  );
}
