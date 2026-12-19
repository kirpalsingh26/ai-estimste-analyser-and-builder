from typing import Tuple, Dict, Any

# Dimensional categories mapping
UNIT_DICTIONARY: Dict[str, Tuple[str, str, float]] = {
    # Volume: Canonical unit M3
    "M3": ("M3", "volume", 1.0),
    "CUM": ("M3", "volume", 1.0),
    "CU.M": ("M3", "volume", 1.0),
    "CU M": ("M3", "volume", 1.0),
    "CUBIC METER": ("M3", "volume", 1.0),
    "CFT": ("M3", "volume", 0.0283168),
    "CUFT": ("M3", "volume", 0.0283168),
    "FT3": ("M3", "volume", 0.0283168),
    "CUBIC FEET": ("M3", "volume", 0.0283168),
    "LITRE": ("LITRE", "volume", 0.001),
    "LTR": ("LITRE", "volume", 0.001),

    # Area: Canonical unit SQM
    "SQM": ("SQM", "area", 1.0),
    "SQ.M": ("SQM", "area", 1.0),
    "SQ M": ("SQM", "area", 1.0),
    "SQUARE METER": ("SQM", "area", 1.0),
    "SQFT": ("SQFT", "area", 1.0),  # SQFT remains common in interior work
    "SFT": ("SQFT", "area", 1.0),
    "SQ.FT": ("SQFT", "area", 1.0),
    "SQUARE FEET": ("SQFT", "area", 1.0),

    # Mass: Canonical unit KG
    "KG": ("KG", "mass", 1.0),
    "KGS": ("KG", "mass", 1.0),
    "KILOGRAM": ("KG", "mass", 1.0),
    "MT": ("MT", "mass", 1000.0),
    "TON": ("MT", "mass", 1000.0),
    "TONNE": ("MT", "mass", 1000.0),
    "METRIC TON": ("MT", "mass", 1000.0),
    "BAG": ("BAG", "mass", 50.0),  # Standard cement bag = 50kg

    # Length: Canonical unit RMT / MTR
    "MTR": ("MTR", "length", 1.0),
    "M": ("MTR", "length", 1.0),
    "RMT": ("MTR", "length", 1.0),
    "RUNNING METER": ("MTR", "length", 1.0),
    "FT": ("RFT", "length", 1.0),
    "RFT": ("RFT", "length", 1.0),
    "RUNNING FEET": ("RFT", "length", 1.0),

    # Count / Item: Canonical unit NOS
    "NOS": ("NOS", "count", 1.0),
    "NO.": ("NOS", "count", 1.0),
    "NO": ("NOS", "count", 1.0),
    "NUMBER": ("NOS", "count", 1.0),
    "NUMBERS": ("NOS", "count", 1.0),
    "PCS": ("NOS", "count", 1.0),
    "PAIR": ("NOS", "count", 2.0),
    "SET": ("SET", "count", 1.0),
    "LOT": ("LOT", "service", 1.0),
    "LS": ("LS", "service", 1.0),
    "LUMSUM": ("LS", "service", 1.0),
    "JOB": ("JOB", "service", 1.0)
}


def normalize_unit(raw_unit: str) -> Dict[str, Any]:
    """
    Normalizes a raw unit string into its canonical unit, dimensional category,
    and conversion multiplier.
    """
    if not raw_unit:
        return {"canonical_unit": "NOS", "unit_category": "count", "conversion_factor": 1.0}
    
    clean_u = raw_unit.strip().upper().replace('.', '').replace('/', '')
    
    if clean_u in UNIT_DICTIONARY:
        canonical, category, factor = UNIT_DICTIONARY[clean_u]
        return {
            "canonical_unit": canonical,
            "unit_category": category,
            "conversion_factor": factor
        }
    
    # Fallback partial matching
    for key, (canonical, category, factor) in UNIT_DICTIONARY.items():
        if key in clean_u:
            return {
                "canonical_unit": canonical,
                "unit_category": category,
                "conversion_factor": factor
            }
            
    return {
        "canonical_unit": clean_u if clean_u else "NOS",
        "unit_category": "count",
        "conversion_factor": 1.0
    }
