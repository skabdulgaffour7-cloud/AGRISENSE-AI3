export type Season = "kharif" | "rabi" | "summer";
export type SoilId = "black" | "red" | "sandy" | "alluvial" | "unknown";

export interface Meta {
  state: string;
  districts: string[];
  soils: SoilId[];
  seasons: Season[];
  crop_count: number;
}

export interface ReasonItem {
  code: string;
  season?: string;
  soil?: string;
  ph?: number;
  lo?: number;
  hi?: number;
}

export interface CropResult {
  id: string;
  name_en: string;
  name_te: string;
  score: number;
  max_score: number;
  fit_band: "strong" | "moderate" | "limited";
  reasons: ReasonItem[];
  risks: ReasonItem[];
  missing: string[];
  water_need: "low" | "medium" | "high";
  source_status: string;
}

export interface Analysis {
  mode: string;
  generated_at: string;
  input: {
    district: string;
    mandal: string;
    village: string;
    village_source: string;
    season: Season;
    soil_type: SoilId;
    soil_photo_analysed: boolean;
    ph: number | null;
    nitrogen: number | null;
    phosphorus: number | null;
    potassium: number | null;
    moisture_pct: number | null;
  };
  crops: CropResult[];
  yield_estimate: number | null;
  yield_status: string;
  notes: string[];
}

export interface ClimateResponse {
  status: string;
  reason: string;
  provider: string | null;
  historical: unknown | null;
  current: unknown | null;
  forecast: unknown | null;
}

export interface FormState {
  district: string;
  mandal: string;
  village: string;
  season: Season | "";
  soilType: SoilId | "";
  ph: string;
  nitrogen: string;
  phosphorus: string;
  potassium: string;
  moisture: string;
}

export type FieldErrors = Partial<Record<keyof FormState | "photo", string>>;
