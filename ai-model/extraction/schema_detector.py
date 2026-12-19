import re
from typing import List, Dict, Any, Optional
import pandas as pd


HEADER_KEYWORDS = {
    "description": ["ITEM", "PARTICULARS", "DESCRIPTION", "SPECIFICATION", "WORK", "MATERIAL", "DETAILS"],
    "quantity": ["QTY", "QUANTITY", "NOS", "NO", "COUNT", "VOL", "VOLUME", "AREA"],
    "unit": ["UNIT", "UOM", "MEASURE", "PER"],
    "rate": ["RATE", "UNIT PRICE", "PRICE", "UNIT RATE", "COST/UNIT"],
    "amount": ["AMOUNT", "TOTAL", "TOTAL COST", "VALUE", "NET AMOUNT", "SUM"]
}


def find_header_row(df: pd.DataFrame) -> Optional[int]:
    """
    Scans the first 25 rows of a dataframe to find the row containing header keywords.
    """
    max_scan = min(25, len(df))
    best_row = None
    max_score = 0

    for r in range(max_scan):
        row_vals = [str(val).upper().strip() for val in df.iloc[r].values if pd.notna(val)]
        row_text = " ".join(row_vals)

        score = 0
        for category, keywords in HEADER_KEYWORDS.items():
            if any(kw in row_text for kw in keywords):
                score += 1

        if score > max_score and score >= 2:
            max_score = score
            best_row = r

    return best_row


def map_column_schema(header_row: List[Any]) -> Dict[str, int]:
    """
    Maps column headers to standardized schema roles (description, quantity, unit, rate, amount).
    """
    schema: Dict[str, int] = {}
    
    for idx, col in enumerate(header_row):
        col_str = str(col).upper().strip()
        if not col_str or col_str.startswith("UNNAMED"):
            continue

        for role, keywords in HEADER_KEYWORDS.items():
            if role not in schema:
                if any(kw in col_str for kw in keywords):
                    schema[role] = idx

    return schema
