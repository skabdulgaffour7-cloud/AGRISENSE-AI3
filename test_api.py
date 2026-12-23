"""Backend tests. Run from backend/: python -m pytest -q

Calls the Starlette ASGI app directly so no HTTP client package is needed.
"""
import asyncio
import json
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from main import app  # noqa: E402
from data import CROPS, DISTRICTS  # noqa: E402


def call(method, path, body=None, raw=None):
    payload = raw if raw is not None else (json.dumps(body).encode() if body is not None else b"")
    messages = []
    scope = {
        "type": "http", "http_version": "1.1", "method": method, "path": path,
        "raw_path": path.encode(), "root_path": "", "scheme": "http",
        "query_string": b"", "server": ("test", 80), "client": ("test", 1),
        "headers": [(b"content-type", b"application/json"), (b"host", b"test"),
                    (b"origin", b"http://localhost:5173")],
    }
    sent_body = {"done": False}

    async def receive():
        if not sent_body["done"]:
            sent_body["done"] = True
            return {"type": "http.request", "body": payload, "more_body": False}
        return {"type": "http.disconnect"}

    async def send(message):
        messages.append(message)

    asyncio.run(app(scope, receive, send))
    status = next(m["status"] for m in messages if m["type"] == "http.response.start")
    headers = dict(next(m["headers"] for m in messages if m["type"] == "http.response.start"))
    data = b"".join(m.get("body", b"") for m in messages if m["type"] == "http.response.body")
    return status, headers, json.loads(data) if data else None


VALID = {
    "district": "Guntur", "mandal": "Tadikonda", "village": "Velagapudi",
    "season": "kharif", "soil_type": "black", "ph": 6.8,
    "nitrogen": None, "phosphorus": None, "potassium": None, "moisture_pct": None,
}


def test_health():
    status, _, body = call("GET", "/api/health")
    assert status == 200 and body["status"] == "ok"


def test_meta_lists_26_ap_districts():
    status, _, body = call("GET", "/api/meta")
    assert status == 200
    assert body["state"] == "Andhra Pradesh"
    assert len(body["districts"]) == 26 == len(DISTRICTS)


def test_valid_analysis_returns_three_ranked_crops_without_yield():
    status, _, body = call("POST", "/api/analysis", VALID)
    assert status == 200
    assert body["mode"] == "rule_baseline_demo"
    assert len(body["crops"]) == 3
    scores = [c["score"] for c in body["crops"]]
    assert scores == sorted(scores, reverse=True)
    assert body["yield_estimate"] is None
    assert body["yield_status"] == "no_validated_yield_model"
    assert body["input"]["soil_photo_analysed"] is False
    assert body["input"]["village_source"] == "farmer_entered"


def test_scores_only_reflect_supplied_factors():
    # Unknown soil and pH: only season can score, so max is 2.
    body_in = dict(VALID, soil_type="unknown", ph=None)
    _, _, body = call("POST", "/api/analysis", body_in)
    assert all(c["score"] <= 2 for c in body["crops"])
    assert all("soil_type" in c["missing"] and "ph" in c["missing"] for c in body["crops"])


def test_reasons_match_catalogue_for_known_crop():
    # Black soil + pH 6.8 + kharif: red gram fits all three factors.
    _, _, body = call("POST", "/api/analysis", dict(VALID, season="kharif", soil_type="black", ph=6.8))
    top = body["crops"][0]
    codes = {r["code"] for r in top["reasons"]}
    assert codes <= {"season_match", "soil_match", "soil_partial", "ph_match"}
    assert top["score"] == 6 and top["fit_band"] == "strong"


def test_ph_out_of_range_is_a_risk_not_a_silent_drop():
    _, _, body = call("POST", "/api/analysis", dict(VALID, ph=4.2))
    allcodes = [r["code"] for c in body["crops"] for r in c["risks"]]
    assert "ph_mismatch" in allcodes


def test_tie_break_is_stable_by_catalogue_order():
    a = call("POST", "/api/analysis", dict(VALID, soil_type="unknown", ph=None))[2]
    b = call("POST", "/api/analysis", dict(VALID, soil_type="unknown", ph=None))[2]
    assert [c["id"] for c in a["crops"]] == [c["id"] for c in b["crops"]]


def test_rejects_unknown_district():
    status, _, body = call("POST", "/api/analysis", dict(VALID, district="Hyderabad"))
    assert status == 422
    assert {"field": "district", "code": "invalid_district"} in body["errors"]


def test_rejects_missing_village_and_blank_mandal():
    status, _, body = call("POST", "/api/analysis", dict(VALID, village="", mandal="   "))
    assert status == 422
    codes = {(e["field"], e["code"]) for e in body["errors"]}
    assert ("village", "required") in codes and ("mandal", "required") in codes


def test_rejects_out_of_range_numbers():
    status, _, body = call("POST", "/api/analysis", dict(VALID, ph=15, nitrogen=-1, moisture_pct=101))
    assert status == 422
    fields = {e["field"]: e["code"] for e in body["errors"]}
    assert fields == {"ph": "out_of_range", "nitrogen": "out_of_range", "moisture_pct": "out_of_range"}


def test_rejects_bad_season_and_soil():
    status, _, body = call("POST", "/api/analysis", dict(VALID, season="monsoon", soil_type="gravel"))
    assert status == 422
    codes = {e["field"]: e["code"] for e in body["errors"]}
    assert codes["season"] == "invalid_season" and codes["soil_type"] == "invalid_soil"


def test_rejects_unknown_fields_and_bad_json():
    status, _, _ = call("POST", "/api/analysis", dict(VALID, yield_target=9999))
    assert status == 422
    status, _, body = call("POST", "/api/analysis", raw=b"{not json")
    assert status == 400 and body["errors"][0]["code"] == "invalid_json"
    status, _, _ = call("POST", "/api/analysis", raw=b"[1,2,3]")
    assert status == 400


def test_body_size_limit():
    status, _, _ = call("POST", "/api/analysis", raw=b"{" + b" " * (17 * 1024) + b"}")
    assert status == 413


def test_climate_is_honestly_unavailable_without_provider(monkeypatch):
    monkeypatch.delenv("CLIMATE_PROVIDER", raising=False)
    status, _, body = call("GET", "/api/climate")
    assert status == 200
    assert body["status"] == "unavailable"
    assert body["historical"] is None and body["current"] is None and body["forecast"] is None


def test_crop_catalogue_is_marked_unverified():
    _, _, body = call("POST", "/api/analysis", VALID)
    assert all(c["source_status"] == "pending_verification" for c in body["crops"])
    assert len(CROPS) == 9


def test_cors_allows_only_listed_origin():
    messages = []
    scope = {"type": "http", "http_version": "1.1", "method": "OPTIONS", "path": "/api/analysis",
             "raw_path": b"/api/analysis", "root_path": "", "scheme": "http", "query_string": b"",
             "server": ("test", 80), "client": ("test", 1),
             "headers": [(b"origin", b"http://evil.example"), (b"access-control-request-method", b"POST"),
                         (b"host", b"test")]}

    async def receive():
        return {"type": "http.request", "body": b"", "more_body": False}

    async def send(m):
        messages.append(m)

    asyncio.run(app(scope, receive, send))
    headers = dict(next(m["headers"] for m in messages if m["type"] == "http.response.start"))
    assert b"access-control-allow-origin" not in headers


def test_partial_soil_scores_one_point_not_two():
    # Groundnut: sandy is the best soil; red is only acceptable (+1, not +2).
    from data import CROPS
    from models import FarmInput
    from ranking import evaluate_crop

    farm = FarmInput.model_validate(dict(VALID, season="kharif", soil_type="red", ph=6.0))
    groundnut = evaluate_crop(next(c for c in CROPS if c["id"] == "groundnut"), farm)
    codes = [r["code"] for r in groundnut["reasons"]]
    assert "soil_partial" in codes and "soil_match" not in codes
    # season +2, soil +1, pH 6.0 inside 5.5-7.0 +2
    assert groundnut["score"] == 5
