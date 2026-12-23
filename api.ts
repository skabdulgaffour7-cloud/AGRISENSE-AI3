import type { Analysis, ClimateResponse, FormState, Meta } from "../types";

// The browser talks only to the AgriSense API. Third-party weather or data
// keys must stay on the server, never in this file.
export const API_URL: string = (import.meta.env?.VITE_API_URL as string | undefined) ?? "http://127.0.0.1:8000";

export class ApiError extends Error {
  kind: "network" | "validation" | "server";
  errors: { field: string; code: string }[];
  constructor(kind: ApiError["kind"], message = "", errors: { field: string; code: string }[] = []) {
    super(message || kind);
    this.kind = kind;
    this.errors = errors;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, init);
  } catch {
    throw new ApiError("network");
  }
  if (res.status === 422) {
    const body = (await res.json().catch(() => ({ errors: [] }))) as { errors?: { field: string; code: string }[] };
    throw new ApiError("validation", "validation", body.errors ?? []);
  }
  if (!res.ok) throw new ApiError("server", String(res.status));
  return (await res.json()) as T;
}

export function getMeta(): Promise<Meta> {
  return request<Meta>("/api/meta");
}

export function getClimate(): Promise<ClimateResponse> {
  return request<ClimateResponse>("/api/climate");
}

export function toPayload(form: FormState) {
  const num = (v: string) => (v.trim() === "" ? null : Number(v));
  return {
    district: form.district,
    mandal: form.mandal.trim(),
    village: form.village.trim(),
    season: form.season,
    soil_type: form.soilType || "unknown",
    ph: num(form.ph),
    nitrogen: num(form.nitrogen),
    phosphorus: num(form.phosphorus),
    potassium: num(form.potassium),
    moisture_pct: num(form.moisture),
  };
}

export function analyse(form: FormState): Promise<Analysis> {
  return request<Analysis>("/api/analysis", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(toPayload(form)),
  });
}
