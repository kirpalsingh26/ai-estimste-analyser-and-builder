import pytest
import sys
import os

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from normalization.unit_normalizer import normalize_unit
from normalization.item_normalizer import normalize_item_description
from intelligence.anomaly_detector import AnomalyDetectionEngine
from intelligence.price_predictor import PricePredictorEngine


def test_unit_normalization():
    res_cft = normalize_unit("CFT")
    assert res_cft["canonical_unit"] == "M3"
    assert res_cft["unit_category"] == "volume"

    res_sqft = normalize_unit("SQFT")
    assert res_sqft["canonical_unit"] == "SQFT"
    assert res_sqft["unit_category"] == "area"

    res_mt = normalize_unit("MT")
    assert res_mt["canonical_unit"] == "MT"
    assert res_mt["unit_category"] == "mass"


def test_item_normalization():
    res = normalize_item_description("UltraTech OPC 53 Grade Cement")
    assert res["brand"] == "ULTRATECH"
    assert res["category"] == "Cement & Concrete"
    assert "OPC 53" in res["specification"] or "53" in res["specification"] or "OPC" in res["specification"]


def test_anomaly_detection():
    engine = AnomalyDetectionEngine()
    items = [
        {"item_id": "1", "normalized_description": "Cement", "quantity": 100, "rate": 350, "amount": 45000}, # Calculation Mismatch (100x350 = 35000 != 45000)
    ]
    anomalies = engine.detect_anomalies(items)
    assert len(anomalies) > 0
    assert anomalies[0].issue_type == "CalculationMismatch"


def test_price_predictor():
    engine = PricePredictorEngine()
    pred = engine.predict_price("UltraTech OPC 53 Cement", category="Cement & Concrete", unit="BAG", quantity=100)
    assert pred.predicted_rate > 0
    assert pred.expected_range_min < pred.predicted_rate
    assert pred.expected_range_max > pred.predicted_rate
