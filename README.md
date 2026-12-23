# AgriSense AI

Telugu-first, Andhra Pradesh crop suggestions with visible data limits.

## What works
- Three-step farmer flow: location (AP district, typed mandal and village), soil details, season.
- Soil photo: choose, preview, replace, remove. Validated type and size. The photo is **not** analysed or uploaded.
- Soil-test values (pH, N, P, K, optional moisture) with range validation. Blank means unknown; nothing is guessed.
- Ranked top three crops with fit band, reasons, risks, missing data, and water need.
- Climate panel for past trend, current conditions and forecast, shown as unavailable until a verified provider is connected.
- Telugu by default, English switch (remembered in the browser).

## What is deliberately not claimed
- The ranking is a **transparent rule-based demonstration**, not a trained AI model. Its points come only from season, soil and pH matches.
- The crop catalogue is a **draft**. Seasons, soils and pH ranges must be verified against ANGRAU, AP agriculture resources and district advisories. Each crop is marked `pending_verification`.
- Mandal and village are farmer-entered. No village list is invented.
- No yield number is shown: there is no validated yield model or yield dataset.
- No soil photo classifier and no weather provider are connected.

## Run it
Requirements: Node.js 20+, Python 3.10+.

Terminal 1, backend:
```bash
cd backend
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
# macOS/Linux:        source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
python -m pytest -q          # backend tests
```

Terminal 2, frontend (repository root):
```bash
npm install
npm run dev                  # http://localhost:5173
npm run build                # type-check + production build
```

## Layout
- `backend/main.py` routes (Starlette; FastAPI can be swapped in with the same handlers).
- `backend/models.py` input validation with stable error codes.
- `backend/ranking.py` explainable rule baseline.
- `backend/data.py` districts, crop draft catalogue.
- `src/App.tsx` shell and language; `src/components/` screens; `src/lib/i18n.ts` Telugu/English copy.

## Known limits before any farmer pilot
- Verify the 26-district list and build a verified mandal/village source.
- Verify the crop catalogue and add sources and dates per crop.
- Have a Telugu-speaking farmer or extension worker review all Telugu copy.
- Add a real weather provider with terms, attribution and timestamps.
- Train a yield regressor only with credible local yield labels.
- Add a soil-image classifier only with validated classes and data.
- Authentication, storage and saved history are not built; nothing is persisted.
- Replace the illustration with a licensed photograph of an AP field.
