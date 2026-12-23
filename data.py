"""Reference data for AgriSense AI.

IMPORTANT
- Districts: the 26-district structure of Andhra Pradesh (2022 reorganisation).
  Verify against an official administrative source before a pilot.
- Crop attributes (seasons, soils, pH ranges, water need) are a DRAFT catalogue
  written for this prototype. They are NOT yet verified against ANGRAU, the AP
  agriculture department or district advisories. Every crop carries
  source_status = "pending_verification" until that work is done.
- Mandals and villages are NOT stored here. Farmers type them and they are
  labelled as farmer-entered.
"""

SEASONS: tuple[str, ...] = ("kharif", "rabi", "summer")

SOILS: tuple[str, ...] = ("black", "red", "sandy", "alluvial", "unknown")

DISTRICTS: tuple[str, ...] = (
    "Srikakulam",
    "Parvathipuram Manyam",
    "Alluri Sitharama Raju",
    "Vizianagaram",
    "Visakhapatnam",
    "Anakapalli",
    "Kakinada",
    "East Godavari",
    "Dr. B. R. Ambedkar Konaseema",
    "West Godavari",
    "Eluru",
    "Krishna",
    "NTR",
    "Guntur",
    "Palnadu",
    "Bapatla",
    "Prakasam",
    "Nellore",
    "Tirupati",
    "Chittoor",
    "Annamayya",
    "YSR Kadapa",
    "Kurnool",
    "Nandyal",
    "Anantapur",
    "Sri Sathya Sai",
)

# Draft catalogue. Seasons, soils and pH ranges are research placeholders.
# "best_soils" is a subset of "soils": best-fit (+2) vs acceptable (+1).
CROPS: tuple[dict, ...] = (
    {"id": "paddy", "name_en": "Paddy (rice)", "name_te": "వరి",
     "best_soils": ("black", "alluvial"), "seasons": ("kharif", "rabi"), "soils": ("black", "alluvial"),
     "ph": (5.5, 7.5), "water": "high"},
    {"id": "maize", "name_en": "Maize", "name_te": "మొక్కజొన్న",
     "best_soils": ("alluvial",), "seasons": ("kharif", "rabi", "summer"), "soils": ("alluvial", "red", "black"),
     "ph": (5.8, 7.8), "water": "medium"},
    {"id": "groundnut", "name_en": "Groundnut", "name_te": "వేరుశనగ",
     "best_soils": ("sandy",), "seasons": ("kharif", "summer"), "soils": ("sandy", "red"),
     "ph": (5.5, 7.0), "water": "low"},
    {"id": "red_gram", "name_en": "Red gram (pigeon pea)", "name_te": "కంది",
     "best_soils": ("black",), "seasons": ("kharif",), "soils": ("black", "red"),
     "ph": (6.0, 7.5), "water": "low"},
    {"id": "black_gram", "name_en": "Black gram", "name_te": "మినుము",
     "best_soils": ("black",), "seasons": ("kharif", "rabi", "summer"), "soils": ("black", "alluvial"),
     "ph": (6.5, 7.5), "water": "low"},
    {"id": "green_gram", "name_en": "Green gram", "name_te": "పెసర",
     "best_soils": ("sandy",), "seasons": ("kharif", "summer"), "soils": ("sandy", "red", "alluvial"),
     "ph": (6.0, 7.5), "water": "low"},
    {"id": "chilli", "name_en": "Chilli", "name_te": "మిరప",
     "best_soils": ("black",), "seasons": ("kharif", "rabi"), "soils": ("black", "red", "alluvial"),
     "ph": (6.0, 7.5), "water": "medium"},
    {"id": "sunflower", "name_en": "Sunflower", "name_te": "పొద్దుతిరుగుడు",
     "best_soils": ("black", "red"), "seasons": ("rabi", "summer"), "soils": ("black", "red", "alluvial", "sandy"),
     "ph": (6.0, 8.0), "water": "medium"},
    {"id": "sorghum", "name_en": "Sorghum (jowar)", "name_te": "జొన్న",
     "best_soils": ("black", "red"), "seasons": ("kharif", "rabi"), "soils": ("black", "red", "sandy"),
     "ph": (5.5, 8.0), "water": "low"},
)
