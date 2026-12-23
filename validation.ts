import type { FieldErrors, FormState } from "../types";

// Client-side checks mirror the server rules so farmers see problems before
// submitting. The server remains the authority.

export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const PHOTO_MAX_BYTES = 5 * 1024 * 1024;

export const LIMITS = {
  ph: [0, 14] as const,
  nutrient: [0, 1000] as const,
  moisture: [0, 100] as const,
};

function numberInRange(raw: string, [min, max]: readonly [number, number]): string | null {
  if (raw.trim() === "") return null; // blank = unknown, which is allowed
  const n = Number(raw);
  if (!Number.isFinite(n)) return "invalid";
  if (n < min || n > max) return "out_of_range";
  return null;
}

export function validateLocation(form: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.district) errors.district = "invalid_district";
  if (!form.mandal.trim()) errors.mandal = "required";
  if (!form.village.trim()) errors.village = "required";
  return errors;
}

export function validateSoil(form: FormState): FieldErrors {
  const errors: FieldErrors = {};
  const ph = numberInRange(form.ph, LIMITS.ph);
  if (ph) errors.ph = ph;
  for (const key of ["nitrogen", "phosphorus", "potassium"] as const) {
    const e = numberInRange(form[key], LIMITS.nutrient);
    if (e) errors[key] = e;
  }
  const m = numberInRange(form.moisture, LIMITS.moisture);
  if (m) errors.moisture = m;
  return errors;
}

export function validateSeason(form: FormState): FieldErrors {
  return form.season ? {} : { season: "invalid_season" };
}

export function validatePhoto(file: File): string | null {
  if (!PHOTO_TYPES.includes(file.type)) return "errPhotoType";
  if (file.size > PHOTO_MAX_BYTES) return "errPhotoSize";
  return null;
}

export function hasErrors(e: FieldErrors): boolean {
  return Object.keys(e).length > 0;
}
