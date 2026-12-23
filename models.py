"""Input validation for the analysis endpoint (Pydantic v2)."""

from __future__ import annotations

from pydantic import BaseModel, ConfigDict, Field, field_validator

from data import DISTRICTS, SEASONS, SOILS


class FarmInput(BaseModel):
    model_config = ConfigDict(extra="forbid")

    district: str = Field(min_length=1, max_length=80)
    mandal: str = Field(min_length=1, max_length=80)
    village: str = Field(min_length=1, max_length=80)
    season: str
    soil_type: str = "unknown"
    ph: float | None = Field(default=None, ge=0, le=14)
    nitrogen: float | None = Field(default=None, ge=0, le=1000)
    phosphorus: float | None = Field(default=None, ge=0, le=1000)
    potassium: float | None = Field(default=None, ge=0, le=1000)
    moisture_pct: float | None = Field(default=None, ge=0, le=100)

    @field_validator("district")
    @classmethod
    def _district(cls, v: str) -> str:
        if v not in DISTRICTS:
            raise ValueError("invalid_district")
        return v

    @field_validator("mandal", "village")
    @classmethod
    def _free_text(cls, v: str) -> str:
        v = v.strip()
        if not v:
            raise ValueError("required")
        return v

    @field_validator("season")
    @classmethod
    def _season(cls, v: str) -> str:
        if v not in SEASONS:
            raise ValueError("invalid_season")
        return v

    @field_validator("soil_type")
    @classmethod
    def _soil(cls, v: str) -> str:
        if v not in SOILS:
            raise ValueError("invalid_soil")
        return v


def error_list(exc) -> list[dict]:
    """Convert Pydantic errors into stable, client-friendly codes."""
    out = []
    for err in exc.errors():
        field = str(err["loc"][0]) if err.get("loc") else "body"
        err_type = err.get("type", "")
        if err_type == "value_error":
            code = err["msg"].removeprefix("Value error, ").strip()
        elif err_type in ("missing", "string_too_short"):
            code = "required"
        elif err_type.startswith(("greater_than", "less_than")):
            code = "out_of_range"
        else:
            code = "invalid"
        out.append({"field": field, "code": code})
    return out
