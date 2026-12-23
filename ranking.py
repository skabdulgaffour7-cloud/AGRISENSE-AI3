"""Transparent, rule-based crop shortlist.

This is a DEMONSTRATION BASELINE. It is not a trained model and it does not
predict yield. Each crop gets points only for factors the farmer actually
supplied and that match the draft catalogue. Every point is returned as a
named reason code so the result can be explained.

Scoring (maximum 6):
  season matches selected season ...... +2
  reported soil: best-fit +2, acceptable +1
  pH inside suggested range ........... +2
N/P/K and moisture are reported as missing if absent, but are not scored
because the catalogue holds no nutrient targets yet.
"""

from __future__ import annotations

from datetime import datetime, timezone

from data import CROPS
from models import FarmInput

MAX_SCORE = 6
MODEL_MODE = "rule_baseline_demo"


def _fit_band(score: int) -> str:
    if score >= 5:
        return "strong"
    if score >= 3:
        return "moderate"
    return "limited"


def evaluate_crop(crop: dict, farm: FarmInput) -> dict:
    score = 0
    reasons: list[dict] = []
    risks: list[dict] = []
    missing: list[str] = []

    # Season
    if farm.season in crop["seasons"]:
        score += 2
        reasons.append({"code": "season_match", "season": farm.season})
    else:
        risks.append({"code": "season_mismatch", "season": farm.season})

    # Soil
    if farm.soil_type == "unknown":
        missing.append("soil_type")
    elif farm.soil_type in crop["best_soils"]:
        score += 2
        reasons.append({"code": "soil_match", "soil": farm.soil_type})
    elif farm.soil_type in crop["soils"]:
        score += 1
        reasons.append({"code": "soil_partial", "soil": farm.soil_type})
    else:
        risks.append({"code": "soil_mismatch", "soil": farm.soil_type})

    # pH
    if farm.ph is None:
        missing.append("ph")
    else:
        lo, hi = crop["ph"]
        if lo <= farm.ph <= hi:
            score += 2
            reasons.append({"code": "ph_match", "ph": farm.ph, "lo": lo, "hi": hi})
        else:
            risks.append({"code": "ph_mismatch", "ph": farm.ph, "lo": lo, "hi": hi})

    # Unscored inputs: report absence honestly
    if None in (farm.nitrogen, farm.phosphorus, farm.potassium):
        missing.append("npk")
    if farm.moisture_pct is None:
        missing.append("moisture")

    return {
        "id": crop["id"],
        "name_en": crop["name_en"],
        "name_te": crop["name_te"],
        "score": score,
        "max_score": MAX_SCORE,
        "fit_band": _fit_band(score),
        "reasons": reasons,
        "risks": risks,
        "missing": missing,
        "water_need": crop["water"],
        "source_status": "pending_verification",
        "_index": CROPS.index(crop),
    }


def build_analysis(farm: FarmInput, top_n: int = 3) -> dict:
    evaluated = [evaluate_crop(c, farm) for c in CROPS]
    evaluated.sort(key=lambda r: (-r["score"], r["_index"]))
    top = []
    for row in evaluated[:top_n]:
        row.pop("_index")
        top.append(row)

    return {
        "mode": MODEL_MODE,
        "generated_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "input": {
            "district": farm.district,
            "mandal": farm.mandal,
            "village": farm.village,
            "village_source": "farmer_entered",
            "season": farm.season,
            "soil_type": farm.soil_type,
            "soil_photo_analysed": False,
            "ph": farm.ph,
            "nitrogen": farm.nitrogen,
            "phosphorus": farm.phosphorus,
            "potassium": farm.potassium,
            "moisture_pct": farm.moisture_pct,
        },
        "crops": top,
        "yield_estimate": None,
        "yield_status": "no_validated_yield_model",
        "notes": ["npk_not_scored", "catalogue_unverified"],
    }
