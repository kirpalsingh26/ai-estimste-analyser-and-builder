import os
import pandas as pd
from typing import List, Dict, Any
from app.schemas import NormalizedLineItem
from extraction.schema_detector import find_header_row, map_column_schema
from normalization.item_normalizer import normalize_item_description
from normalization.unit_normalizer import normalize_unit


def parse_excel_estimate(file_path: str, vendor_name: str = "Unknown Vendor") -> Dict[str, Any]:
    """
    Parses an Excel estimate file, automatically locates header rows, extracts items,
    normalizes descriptions & units, and returns line items.
    """
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"File not found: {file_path}")

    excel_file = pd.ExcelFile(file_path)
    all_extracted_items: List[NormalizedLineItem] = []
    warnings: List[str] = []

    for sheet_name in excel_file.sheet_names:
        try:
            df_raw = pd.read_excel(excel_file, sheet_name=sheet_name, header=None)
            if df_raw.empty or len(df_raw) < 2:
                continue

            header_idx = find_header_row(df_raw)
            if header_idx is None:
                warnings.append(f"Sheet '{sheet_name}' has no identifiable header row.")
                continue

            header_vals = df_raw.iloc[header_idx].values
            schema = map_column_schema(header_vals)

            desc_col = schema.get("description")
            qty_col = schema.get("quantity")
            unit_col = schema.get("unit")
            rate_col = schema.get("rate")
            amt_col = schema.get("amount")

            if desc_col is None:
                warnings.append(f"Sheet '{sheet_name}': Could not map Item Description column.")
                continue

            # Iterate data rows below header
            for row_idx in range(header_idx + 1, len(df_raw)):
                row = df_raw.iloc[row_idx]

                raw_desc = str(row[desc_col]).strip() if pd.notna(row[desc_col]) else ""
                if not raw_desc or raw_desc.upper() in ["TOTAL", "SUBTOTAL", "GRAND TOTAL", "NAN"]:
                    continue

                # Parse numeric fields safely
                qty = float(row[qty_col]) if qty_col is not None and pd.notna(row[qty_col]) and isinstance(row[qty_col], (int, float)) else 1.0
                rate = float(row[rate_col]) if rate_col is not None and pd.notna(row[rate_col]) and isinstance(row[rate_col], (int, float)) else 0.0
                amt = float(row[amt_col]) if amt_col is not None and pd.notna(row[amt_col]) and isinstance(row[amt_col], (int, float)) else (qty * rate)
                raw_unit = str(row[unit_col]).strip() if unit_col is not None and pd.notna(row[unit_col]) else "NOS"

                norm_desc = normalize_item_description(raw_desc)
                norm_unit = normalize_unit(raw_unit)

                item = NormalizedLineItem(
                    item_id=f"{os.path.basename(file_path)}_{sheet_name}_{row_idx}",
                    raw_description=raw_desc,
                    normalized_description=norm_desc["normalized_description"],
                    category=norm_desc["category"],
                    brand=norm_desc["brand"],
                    specification=norm_desc["specification"],
                    quantity=abs(qty),
                    unit=raw_unit,
                    normalized_unit=norm_unit["canonical_unit"],
                    unit_category=norm_unit["unit_category"],
                    rate=abs(rate),
                    amount=abs(amt),
                    vendor=vendor_name,
                    confidence=0.95
                )
                all_extracted_items.append(item)

        except Exception as e:
            warnings.append(f"Error parsing sheet '{sheet_name}': {str(e)}")

    return {
        "file_path": file_path,
        "sheet_count": len(excel_file.sheet_names),
        "total_items_extracted": len(all_extracted_items),
        "items": all_extracted_items,
        "warnings": warnings
    }
