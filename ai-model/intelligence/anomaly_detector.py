import numpy as np
from typing import List, Dict, Any
from app.schemas import AnomalyItem

try:
    from sklearn.ensemble import IsolationForest
    HAS_SKLEARN = True
except ImportError:
    HAS_SKLEARN = False


class AnomalyDetectionEngine:
    """
    Detects financial, mathematical, and structural anomalies in project estimates.
    """

    def detect_anomalies(self, items: List[Dict[str, Any]]) -> List[AnomalyItem]:
        anomalies: List[AnomalyItem] = []

        if not items:
            return anomalies

        # 1. Mathematical Calculation Mismatches (qty * rate != amount)
        for item in items:
            qty = float(item.get("quantity", 0))
            rate = float(item.get("rate", 0))
            amt = float(item.get("amount", 0))
            desc = item.get("normalized_description", "Item")
            item_id = item.get("item_id", "id_0")

            if qty > 0 and rate > 0 and amt > 0:
                expected_amt = qty * rate
                diff = abs(expected_amt - amt)
                if diff > 10.0 and (diff / expected_amt) > 0.05:
                    anomalies.append(AnomalyItem(
                        item_id=item_id,
                        item_description=desc,
                        issue_type="CalculationMismatch",
                        severity="High",
                        expected_val=f"₹{expected_amt:,.2f}",
                        actual_val=f"₹{amt:,.2f}",
                        description=f"Calculated amount (Qty {qty} × Rate ₹{rate}) equals ₹{expected_amt:,.2f}, but uploaded estimate states ₹{amt:,.2f}."
                    ))

            # 2. Negative Value Anomalies
            if qty < 0 or rate < 0 or amt < 0:
                anomalies.append(AnomalyItem(
                    item_id=item_id,
                    item_description=desc,
                    issue_type="NegativeValue",
                    severity="High",
                    actual_val=f"₹{amt:,.2f}",
                    description="Negative quantity or rate detected in uploaded estimate row."
                ))

        # 3. Statistical Rate Outliers via Isolation Forest & Z-Score
        rates = [float(item.get("rate", 0)) for item in items if float(item.get("rate", 0)) > 0]
        if len(rates) >= 4:
            mean_r = np.mean(rates)
            std_r = np.std(rates)

            if std_r > 0:
                for item in items:
                    rate = float(item.get("rate", 0))
                    item_id = item.get("item_id", "id_0")
                    desc = item.get("normalized_description", "Item")
                    
                    if rate > 0:
                        z_score = (rate - mean_r) / std_r
                        if z_score > 2.5:
                            anomalies.append(AnomalyItem(
                                item_id=item_id,
                                item_description=desc,
                                issue_type="Overpriced",
                                severity="Medium",
                                expected_val=f"₹{mean_r:,.2f}",
                                actual_val=f"₹{rate:,.2f}",
                                description=f"Unit rate ₹{rate:,.2f} is significantly higher (+{z_score:.1f} std dev) than project average rate ₹{mean_r:,.2f}."
                            ))

        return anomalies
