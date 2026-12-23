// Telugu is the default and primary language. English is available on request.
// Telugu copy in the brief's starter list was used where it was readable in the
// source PDF; other strings were written for this build and should be reviewed by a
// Telugu-speaking farmer or extension worker before a pilot.

export type Lang = "te" | "en";

const S = {
  brand: { te: "అగ్రిసెన్స్", en: "AgriSense AI" },
  tagline: { te: "రైతు నిర్ణయాలకు తోడ్పాటు", en: "Support for farmers' decisions" },
  langSwitch: { te: "English", en: "తెలుగు" },
  langLabel: { te: "భాష మార్చండి", en: "Change language" },

  heroEyebrow: { te: "ఆంధ్రప్రదేశ్ వ్యవసాయానికి AI సహాయం", en: "AI decision support for Andhra Pradesh farms" },
  heroTitle: { te: "మీ నేలను అర్థం చేసుకోండి. సరైన పంటను ఎంచుకోండి.", en: "Understand your soil. Choose a suitable crop." },
  heroBody: {
    te: "మీ జిల్లా, నేల వివరాలు, సాగు కాలం ఆధారంగా స్పష్టమైన పంటల సూచనలు పొందండి. ఏది తెలియదో అదీ మేము స్పష్టంగా చెబుతాం.",
    en: "Get clear crop suggestions from your district, soil details and growing season. We also show what we don't know.",
  },
  startCta: { te: "నా పొలం విశ్లేషించండి", en: "Analyse my farm" },
  scopeNote: { te: "ప్రస్తుతం ఆంధ్రప్రదేశ్ మాత్రమే", en: "Currently Andhra Pradesh only" },

  stepsTitle: { te: "మూడు సులభమైన దశలు", en: "Three simple steps" },
  step1: { te: "ప్రాంతం", en: "Location" },
  step1Body: { te: "జిల్లా, మండలం, గ్రామం", en: "District, mandal and village" },
  step2: { te: "నేల వివరాలు", en: "Soil details" },
  step2Body: { te: "ఫోటో, మట్టి పరీక్ష విలువలు (ఉంటే)", en: "Photo and soil-test values, if you have them" },
  step3: { te: "పంట సూచనలు", en: "Crop suggestions" },
  step3Body: { te: "ఎందుకు, ఏ ప్రమాదాలు, ఏ సమాచారం లేదు", en: "Why, what risks, and what is missing" },

  limitsTitle: { te: "మేము ఏమి చెప్పలేం", en: "What we cannot tell you" },
  limit1: { te: "నేల ఫోటో నుంచి pH, N-P-K లేదా తేమ కొలవలేము.", en: "A soil photo cannot measure pH, N-P-K or moisture." },
  limit2: { te: "నమ్మదగిన డేటా లేనప్పుడు దిగుబడి సంఖ్యలు చూపము.", en: "We show no yield number unless reliable yield data supports it." },
  limit3: { te: "ఇది సలహా సాధనం; స్థానిక వ్యవసాయ అధికారిని సంప్రదించండి.", en: "This is decision support. Check with your local agriculture officer." },

  // Wizard
  wizardTitle: { te: "మీ పొలం వివరాలు", en: "Your farm details" },
  stepLabel: { te: "దశ", en: "Step" },
  of: { te: "లో", en: "of" },
  back: { te: "వెనక్కి", en: "Back" },
  next: { te: "తదుపరి", en: "Next" },
  submit: { te: "పంట సూచనలు పొందండి", en: "Get crop suggestions" },
  loading: { te: "విశ్లేషిస్తోంది…", en: "Analysing…" },
  required: { te: "ఈ వివరం అవసరం", en: "This field is required" },

  location: { te: "పొలం ప్రాంతం", en: "Farm location" },
  state: { te: "రాష్ట్రం", en: "State" },
  district: { te: "జిల్లా", en: "District" },
  selectDistrict: { te: "జిల్లాను ఎంచుకోండి", en: "Choose a district" },
  mandal: { te: "మండలం", en: "Mandal" },
  village: { te: "గ్రామం", en: "Village" },
  typedNote: {
    te: "మండలం, గ్రామం పేర్లను మీరే టైప్ చేయండి. ధృవీకరించబడిన జాబితా ఇంకా అందుబాటులో లేదు, కాబట్టి ఈ పేర్లు 'రైతు నమోదు'గా మాత్రమే గుర్తించబడతాయి.",
    en: "Type your mandal and village. A verified list is not yet connected, so these names are labelled as farmer-entered.",
  },

  soil: { te: "నేల వివరాలు", en: "Soil details" },
  photoTitle: { te: "నేల ఫోటో (ఐచ్ఛికం)", en: "Soil photo (optional)" },
  photoHelp: {
    te: "పగటి వెలుతురులో, నేల ఉపరితలం స్పష్టంగా కనిపించేలా ఫోటో తీయండి.",
    en: "Take the photo in daylight with the soil surface clearly visible.",
  },
  photoLimit: {
    te: "ఈ ఫోటో విశ్లేషించబడదు మరియు సర్వర్‌కు పంపబడదు. ఫోటో నుంచి pH, N-P-K లేదా తేమ తెలుసుకోలేం.",
    en: "This photo is not analysed or uploaded. A photo cannot reveal pH, N-P-K or moisture.",
  },
  photoChoose: { te: "ఫోటో ఎంచుకోండి", en: "Choose photo" },
  photoReplace: { te: "ఫోటో మార్చండి", en: "Replace photo" },
  photoRemove: { te: "తీసివేయండి", en: "Remove" },
  soilType: { te: "నేల రకం (మీకు తెలిసినంత)", en: "Soil type (as far as you know)" },
  soilTestTitle: { te: "మట్టి పరీక్ష వివరాలు (ఉంటే మాత్రమే)", en: "Soil-test values (only if you have them)" },
  soilTestHelp: {
    te: "తెలియకపోతే ఖాళీగా వదలండి. మేము విలువలను ఊహించి నింపము.",
    en: "Leave blank if unknown. We never guess these values.",
  },
  ph: { te: "pH", en: "pH" },
  phHint: { te: "0 నుంచి 14", en: "0 to 14" },
  nitrogen: { te: "నత్రజని (N)", en: "Nitrogen (N)" },
  phosphorus: { te: "భాస్వరం (P)", en: "Phosphorus (P)" },
  potassium: { te: "పొటాష్ (K)", en: "Potassium (K)" },
  kgHa: { te: "కిలో/హెక్టారు", en: "kg/ha" },
  moisture: { te: "నేల తేమ (ఐచ్ఛికం)", en: "Soil moisture (optional)" },
  percent: { te: "శాతం", en: "%" },

  season: { te: "పంట కాలం", en: "Growing season" },
  seasonHelp: { te: "మీరు ఏ కాలంలో సాగు చేయాలనుకుంటున్నారో ఎంచుకోండి.", en: "Choose the season you plan to sow in." },
  climate: { te: "వాతావరణ సమాచారం", en: "Climate information" },
  climateHelp: {
    te: "మూడు రకాల సమాచారం వేర్వేరుగా చూపబడుతుంది. అందుబాటులో లేని భాగం ఖాళీగా ఉంటుంది.",
    en: "Three kinds of information are shown separately. Anything unavailable is left empty.",
  },
  historical: { te: "గత వాతావరణ ధోరణి", en: "Past climate trend" },
  current: { te: "ప్రస్తుత పరిస్థితి", en: "Current conditions" },
  forecast: { te: "రాబోయే రోజుల అంచనా", en: "Short-range forecast" },
  unavailable: { te: "ఈ సమాచారం ప్రస్తుతం అందుబాటులో లేదు", en: "This information is not available right now" },
  climateNoProvider: {
    te: "వాతావరణ మూలం ఇంకా కనెక్ట్ కాలేదు. తప్పుడు విలువలు చూపడం లేదు.",
    en: "No weather source is connected yet. We show no made-up values.",
  },
  climateChecking: { te: "వాతావరణ స్థితిని తనిఖీ చేస్తోంది…", en: "Checking climate status…" },
  retry: { te: "మళ్లీ ప్రయత్నించండి", en: "Try again" },
  climateFailed: { te: "వాతావరణ సమాచారం తెచ్చుకోలేకపోయాం.", en: "Could not load climate information." },

  // Results
  resultsTitle: { te: "పంట సూచనలు", en: "Crop suggestions" },
  resultsIntro: { te: "మీ ఇచ్చిన వివరాల ఆధారంగా మొదటి మూడు పంటలు:", en: "Top three crops based on the details you gave:" },
  modeNote: {
    te: "ఈ సూచనలు సరళ నియమాల ఆధారిత ప్రదర్శన నమూనా నుంచి వచ్చాయి. ఇది శిక్షణ పొందిన AI మోడల్ కాదు, ఇంకా ధృవీకరించబడలేదు.",
    en: "These come from a simple rule-based demonstration. It is not a trained AI model and is not yet validated.",
  },
  sourcesNote: {
    te: "ఈ పంటల వివరాల మూలాలు ఇంకా ధృవీకరించబడలేదు. స్థానిక అధికారిని నిర్ధారించుకోండి.",
    en: "Sources for these crop details are not yet verified. Confirm with a local officer.",
  },
  fit: { te: "అనుకూలత", en: "Fit" },
  fitStrong: { te: "బాగా సరిపోతుంది", en: "Good fit" },
  fitModerate: { te: "మధ్యస్థంగా సరిపోతుంది", en: "Moderate fit" },
  fitLimited: { te: "పరిమిత అనుకూలత", en: "Limited fit" },
  whyTitle: { te: "ఈ పంట ఎందుకు సూచించబడింది?", en: "Why this crop?" },
  risksTitle: { te: "గమనించాల్సిన అంశాలు", en: "Things to watch" },
  missingTitle: { te: "తప్పిపోయిన సమాచారం", en: "Missing information" },
  noRisks: { te: "మీరు ఇచ్చిన వివరాల్లో ప్రధాన ప్రమాదం కనిపించలేదు.", en: "No major risk among the details you gave." },
  waterNeed: { te: "నీటి అవసరం", en: "Water need" },
  water_low: { te: "తక్కువ", en: "Low" },
  water_medium: { te: "మధ్యస్థం", en: "Medium" },
  water_high: { te: "ఎక్కువ", en: "High" },
  scoreLabel: { te: "స్కోరు", en: "Score" },

  yieldTitle: { te: "అంచనా దిగుబడి", en: "Estimated yield" },
  yieldUnavailable: { te: "ఈ సమాచారం ప్రస్తుతం అందుబాటులో లేదు", en: "This information is not available right now" },
  yieldReason: {
    te: "నమ్మదగిన స్థానిక దిగుబడి డేటా మరియు ధృవీకరించబడిన మోడల్ లేనందున సంఖ్యా అంచనా చూపడం లేదు.",
    en: "No number is shown because reliable local yield data and a validated model are not available.",
  },
  inputsTitle: { te: "మీరు ఇచ్చిన వివరాలు", en: "Details you gave" },
  villageFarmer: { te: "రైతు నమోదు", en: "Farmer-entered" },
  photoNotAnalysed: { te: "నేల ఫోటో విశ్లేషించబడలేదు.", en: "Soil photo was not analysed." },
  generatedAt: { te: "తయారు చేసిన సమయం", en: "Generated at" },
  newAnalysis: { te: "కొత్త విశ్లేషణ", en: "New analysis" },
  editInputs: { te: "వివరాలు సవరించండి", en: "Edit details" },
  disclaimer: {
    te: "ఇది నిర్ణయం తీసుకోవడానికి సహాయపడే సూచన మాత్రమే; ఖచ్చితమైన హామీ కాదు.",
    en: "This is decision support only, not a guarantee.",
  },

  // Errors
  errNetwork: { te: "సర్వర్‌కు కనెక్ట్ కాలేదు. మళ్లీ ప్రయత్నించండి.", en: "Cannot reach the server. Please try again." },
  errSubmit: { te: "విశ్లేషణ పూర్తి కాలేదు. వివరాలను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.", en: "Analysis did not complete. Check the details and try again." },
  errPhotoType: { te: "ఫోటో JPG, PNG లేదా WebP ఫార్మాట్‌లో ఉండాలి.", en: "The photo must be JPG, PNG or WebP." },
  errPhotoSize: { te: "ఫోటో 5 MB కంటే చిన్నదిగా ఉండాలి.", en: "The photo must be smaller than 5 MB." },
  errInvalid_district: { te: "జాబితా నుంచి జిల్లాను ఎంచుకోండి.", en: "Choose a district from the list." },
  errRequired: { te: "ఈ వివరం అవసరం", en: "This field is required" },
  errOut_of_range: { te: "విలువ అనుమతించిన పరిధిలో లేదు.", en: "The value is outside the allowed range." },
  errInvalid_season: { te: "సరైన పంట కాలాన్ని ఎంచుకోండి.", en: "Choose a valid season." },
  errInvalid_soil: { te: "సరైన నేల రకాన్ని ఎంచుకోండి.", en: "Choose a valid soil type." },
  errInvalid: { te: "విలువ సరిగా లేదు.", en: "The value is not valid." },
  errTooMany: { te: "వివరాలు చాలా పెద్దవిగా ఉన్నాయి.", en: "The details are too large." },
  errInvalidJson: { te: "వివరాలు సరిగా పంపబడలేదు. మళ్లీ ప్రయత్నించండి.", en: "The details were not sent correctly. Try again." },
  tryAgain: { te: "మళ్లీ ప్రయత్నించండి", en: "Try again" },
  loadingMeta: { te: "జిల్లాల జాబితా లోడ్ అవుతోంది…", en: "Loading district list…" },
  footerNote: { te: "నిర్ణయ సహాయం మాత్రమే. ఖచ్చితమైన హామీ కాదు.", en: "Decision support only. Not a guarantee." },
  footerAbout: {
    te: "ఆంధ్రప్రదేశ్ వ్యవసాయ సహాయ సాధనం. పరిమితులు ఎప్పుడూ స్పష్టంగా చూపబడతాయి.",
    en: "An Andhra Pradesh farm support tool. Limits are always shown.",
  },
} as const;

export type Key = keyof typeof S;

export function t(lang: Lang, key: Key): string {
  return S[key][lang];
}

export const DISTRICT_TE: Record<string, string> = {
  Srikakulam: "శ్రీకాకుళం",
  "Parvathipuram Manyam": "పార్వతీపురం మన్యం",
  "Alluri Sitharama Raju": "అల్లూరి సీతారామరాజు",
  Vizianagaram: "విజయనగరం",
  Visakhapatnam: "విశాఖపట్నం",
  Anakapalli: "అనకాపల్లి",
  Kakinada: "కాకినాడ",
  "East Godavari": "తూర్పు గోదావరి",
  "Dr. B. R. Ambedkar Konaseema": "డాక్టర్ బి.ఆర్. అంబేడ్కర్ కోనసీమ",
  "West Godavari": "పశ్చిమ గోదావరి",
  Eluru: "ఏలూరు",
  Krishna: "కృష్ణా",
  NTR: "ఎన్టీఆర్",
  Guntur: "గుంటూరు",
  Palnadu: "పల్నాడు",
  Bapatla: "బాపట్ల",
  Prakasam: "ప్రకాశం",
  Nellore: "నెల్లూరు",
  Tirupati: "తిరుపతి",
  Chittoor: "చిత్తూరు",
  Annamayya: "అన్నమయ్య",
  "YSR Kadapa": "వైఎస్ఆర్ కడప",
  Kurnool: "కర్నూలు",
  Nandyal: "నంద్యాల",
  Anantapur: "అనంతపురం",
  "Sri Sathya Sai": "శ్రీ సత్యసాయి",
};

export const SOIL_LABEL: Record<string, { te: string; en: string }> = {
  black: { te: "నల్ల రేగడి", en: "Black soil" },
  red: { te: "ఎర్ర నేల", en: "Red soil" },
  sandy: { te: "ఇసుక నేల", en: "Sandy soil" },
  alluvial: { te: "ఒండ్రు నేల", en: "Alluvial soil" },
  unknown: { te: "నాకు తెలియదు", en: "I don't know" },
};

export const SEASON_LABEL: Record<string, { te: string; en: string; desc: { te: string; en: string } }> = {
  kharif: { te: "ఖరీఫ్", en: "Kharif", desc: { te: "వర్షాకాలం పంట", en: "Monsoon crop" } },
  rabi: { te: "రబీ", en: "Rabi", desc: { te: "శీతాకాలం పంట", en: "Winter crop" } },
  summer: { te: "వేసవి", en: "Summer", desc: { te: "ఎండాకాలం పంట", en: "Summer crop" } },
};

// Maps reason and risk codes from the API to user-facing text.
export function reasonText(
  lang: Lang,
  r: { code: string; season?: string; soil?: string; ph?: number; lo?: number; hi?: number },
): string {
  switch (r.code) {
    case "season_match":
      return lang === "te" ? "మీరు ఎంచుకున్న కాలంలో ఈ పంట సాధారణంగా సాగు చేస్తారు" : "Commonly grown in the season you selected";
    case "season_mismatch":
      return lang === "te" ? "మీరు ఎంచుకున్న కాలానికి ఈ పంట సాధారణంగా సరిపోదు" : "Not usually grown in your selected season";
    case "soil_match":
      return lang === "te" ? "మీరు చెప్పిన నేల రకానికి ఈ పంట అనుకూలం" : "Suits the soil type you reported";
    case "soil_partial":
      return lang === "te"
        ? "మీ నేల రకానికి ఈ పంట ఓ మాదిరిగా అనుకూలం (ఉత్తమ నేల కాదు)"
        : "Acceptable for the soil type you reported (not the best match)";
    case "soil_mismatch":
      return lang === "te" ? "మీరు చెప్పిన నేల రకంలో ఈ పంట తక్కువ అనుకూలం" : "Less suited to the soil type you reported";
    case "ph_match":
      return lang === "te"
        ? `మీ pH ${r.ph} ఈ పంటకు సూచించిన పరిధి (${r.lo}–${r.hi}) లోపే ఉంది`
        : `Your pH ${r.ph} is within the suggested range (${r.lo}–${r.hi})`;
    case "ph_mismatch":
      return lang === "te"
        ? `మీ pH ${r.ph} సూచించిన పరిధి (${r.lo}–${r.hi}) బయట ఉంది; సవరణ గురించి స్థానిక నిపుణుడిని అడగండి`
        : `Your pH ${r.ph} is outside the suggested range (${r.lo}–${r.hi}); ask a local expert about correction`;
    default:
      return r.code;
  }
}

export const MISSING_LABEL: Record<string, { te: string; en: string }> = {
  soil_type: { te: "నేల రకం", en: "Soil type" },
  ph: { te: "pH విలువ", en: "pH value" },
  npk: { te: "N / P / K విలువలు", en: "N / P / K values" },
  moisture: { te: "నేల తేమ", en: "Soil moisture" },
};

// Maps API error codes (e.g. "invalid_district") to Telugu/English messages.
export function errorText(lang: Lang, code: string): string {
  if (code === "too_large") return t(lang, "errTooMany");
  const key = `err${code.charAt(0).toUpperCase()}${code.slice(1)}` as Key;
  if (key in S) return t(lang, key);
  return t(lang, "errInvalid");
}
