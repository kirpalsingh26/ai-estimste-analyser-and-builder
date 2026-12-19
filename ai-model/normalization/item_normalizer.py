import re
from typing import Dict, Any, Optional

BRANDS = [
    "ULTRATECH", "AMBUJA", "ACC", "DALMIA", "SHREE CEMENT",
    "TATA TISCON", "JINDAL", "SAIL", "JSW", "KAMDHENU",
    "GREENLAM", "CENTURY", "ALSTONE", "MERINO", "HETTICH", "HAfeLE",
    "JAGUAR", "KOHLER", "CERA", "HINDWARE", "ASIAN PAINTS", "BERGER",
    "PHILIPS", "SCHNEIDER", "LEGRAND", "HAVELS", "POLYCAB", "FINOLEX"
]

CATEGORIES_KEYWORDS = {
    "Cement & Concrete": ["CEMENT", "OPC", "PPC", "CONCRETE", "RMC", "M20", "M25", "M30", "AGGREGATE"],
    "Steel & Reinforcement": ["STEEL", "TMT", "BAR", "REINFORCEMENT", "TOR", "FE500", "FE550", "BEAM", "COLUMN"],
    "Masonry & Earthwork": ["BRICK", "BLOCK", "AAC", "SAND", "EXCAVATION", "FILLING", "FOUNDATION", "PLASTER"],
    "Carpentry & Millwork": ["PLYWOOD", "LAMINATE", "BOARD", "WOOD", "TEAK", "HARDWARE", "HINGE", "HANDLE", "DRAWER"],
    "Flooring & Tiling": ["TILE", "MARBLE", "GRANITE", "VITRIFIED", "FLOORING", "SKIRTING", "GROUT"],
    "Plumbing & Sanitary": ["PIPE", "PVC", "CPVC", "SINK", "FAUCET", "TAP", "COMMODE", "DRAIN", "VALVE"],
    "Electrical": ["WIRE", "CABLE", "CONDUIT", "SWITCH", "SOCKET", "MCB", "LIGHT", "LED", "PANEL"],
    "Paint & Finishes": ["PAINT", "PRIMER", "PUTTY", "EMULSION", "ENAMEL", "POLISH", "TEXTURE"]
}


def normalize_item_description(raw_desc: str) -> Dict[str, Any]:
    """
    Cleans raw item description, extracts brand, specifications, and assigns category.
    """
    if not raw_desc:
        return {
            "normalized_description": "General Item",
            "brand": None,
            "specification": None,
            "category": "General"
        }

    clean = raw_desc.strip()
    clean_upper = clean.upper()

    # Extract Brand
    detected_brand: Optional[str] = None
    for brand in BRANDS:
        if brand in clean_upper:
            detected_brand = brand
            break

    # Extract Specifications (e.g. 12mm, 16mm, OPC 53, 19mm)
    specs = []
    spec_matches = re.findall(r'\b(\d+(?:\.\d+)?\s*(?:MM|CM|M|KG|GRADE|OPC|PPC|FE\d+))\b', clean_upper)
    if spec_matches:
        specs = list(set(spec_matches))

    # Category Detection
    detected_category = "General Construction"
    for category, keywords in CATEGORIES_KEYWORDS.items():
        if any(kw in clean_upper for kw in keywords):
            detected_category = category
            break

    # Standardize string spacing
    normalized_str = re.sub(r'\s+', ' ', clean)

    return {
        "normalized_description": normalized_str,
        "brand": detected_brand,
        "specification": ", ".join(specs) if specs else None,
        "category": detected_category
    }
