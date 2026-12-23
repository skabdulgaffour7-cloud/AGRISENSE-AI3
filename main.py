"""AgriSense AI API.

Built on Starlette (the framework FastAPI is built on) so it runs with the
packages available in this build environment. Routes:

  GET  /api/health
  GET  /api/meta          districts, soil types, seasons (reference lists)
  POST /api/analysis      validated farm input -> ranked crop shortlist
  GET  /api/climate       climate status (no provider is connected yet)

No secrets are read or required. Set CLIMATE_PROVIDER and its key in the
environment only when a documented provider has been integrated and verified.
"""

from __future__ import annotations

import json
import os

from pydantic import ValidationError
from starlette.applications import Starlette
from starlette.middleware import Middleware
from starlette.middleware.cors import CORSMiddleware
from starlette.requests import Request
from starlette.responses import JSONResponse
from starlette.routing import Route

from data import DISTRICTS, SEASONS, SOILS, CROPS
from models import FarmInput, error_list
from ranking import build_analysis

MAX_BODY_BYTES = 16 * 1024


async def health(request: Request) -> JSONResponse:
    return JSONResponse({"status": "ok", "service": "AgriSense AI API"})


async def meta(request: Request) -> JSONResponse:
    return JSONResponse(
        {
            "state": "Andhra Pradesh",
            "districts": list(DISTRICTS),
            "soils": list(SOILS),
            "seasons": list(SEASONS),
            "crop_count": len(CROPS),
        }
    )


async def analysis(request: Request) -> JSONResponse:
    raw = await request.body()
    if len(raw) > MAX_BODY_BYTES:
        return JSONResponse({"errors": [{"field": "body", "code": "too_large"}]}, status_code=413)
    try:
        body = json.loads(raw or b"{}")
    except json.JSONDecodeError:
        return JSONResponse({"errors": [{"field": "body", "code": "invalid_json"}]}, status_code=400)
    if not isinstance(body, dict):
        return JSONResponse({"errors": [{"field": "body", "code": "invalid_json"}]}, status_code=400)

    try:
        farm = FarmInput.model_validate(body)
    except ValidationError as exc:
        return JSONResponse({"errors": error_list(exc)}, status_code=422)

    return JSONResponse(build_analysis(farm))


async def climate(request: Request) -> JSONResponse:
    provider = os.environ.get("CLIMATE_PROVIDER", "").strip()
    if not provider:
        return JSONResponse(
            {
                "status": "unavailable",
                "reason": "no_provider_configured",
                "provider": None,
                "historical": None,
                "current": None,
                "forecast": None,
            }
        )
    # A real provider adapter must be added and verified before this branch
    # returns data. Until then, never fabricate values.
    return JSONResponse(
        {
            "status": "unavailable",
            "reason": "provider_not_implemented",
            "provider": provider,
            "historical": None,
            "current": None,
            "forecast": None,
        }
    )


ALLOWED_ORIGINS = [
    o.strip()
    for o in os.environ.get(
        "ALLOWED_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173,http://127.0.0.1:4173",
    ).split(",")
    if o.strip()
]

app = Starlette(
    routes=[
        Route("/api/health", health, methods=["GET"]),
        Route("/api/meta", meta, methods=["GET"]),
        Route("/api/analysis", analysis, methods=["POST"]),
        Route("/api/climate", climate, methods=["GET"]),
    ],
    middleware=[
        # Explicit origins only; no credentials are used.
        Middleware(
            CORSMiddleware,
            allow_origins=ALLOWED_ORIGINS,
            allow_methods=["GET", "POST"],
            allow_headers=["Content-Type"],
        ),
    ],
)
