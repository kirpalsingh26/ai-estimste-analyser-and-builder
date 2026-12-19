from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field


class RawLineItem(BaseModel):
    sheet_name: str = "Sheet1"
    row_index: int
    raw_text: str
    item_description: Optional[str] = None
    quantity: Optional[float] = None
    unit: Optional[str] = None
    rate: Optional[float] = None
    amount: Optional[float] = None
    category: Optional[str] = None


class NormalizedLineItem(BaseModel):
    item_id: str
    raw_description: str
    normalized_description: str
    category: str = "General"
    subcategory: Optional[str] = "General"
    brand: Optional[str] = None
    model: Optional[str] = None
    specification: Optional[str] = None
    quantity: float = 0.0
    unit: str = "NOS"
    normalized_unit: str = "NOS"
    unit_category: str = "count"
    rate: float = 0.0
    amount: float = 0.0
    currency: str = "INR"
    tax: float = 0.0
    discount: float = 0.0
    vendor: str = "Unknown Vendor"
    confidence: float = 1.0


class EstimateParseRequest(BaseModel):
    file_path: str
    project_name: Optional[str] = "Construction Estimate"
    vendor_name: Optional[str] = "Default Vendor"


class EstimateParseResponse(BaseModel):
    file_path: str
    sheet_count: int
    total_items_extracted: int
    items: List[NormalizedLineItem]
    confidence_score: float
    warnings: List[str] = []


class PricePredictionRequest(BaseModel):
    item_description: str
    quantity: float = 1.0
    unit: str = "NOS"
    category: Optional[str] = "General"
    location: Optional[str] = "Default"
    vendor: Optional[str] = None


class PricePredictionResponse(BaseModel):
    item_description: str
    predicted_rate: float
    expected_range_min: float
    expected_range_max: float
    confidence: float
    historical_samples_count: int
    data_source: str = "ML Benchmark Model"
    explanation: str


class AnomalyItem(BaseModel):
    item_id: str
    item_description: str
    issue_type: str  # Overpriced, NegativeValue, CalculationMismatch, ImpossibleQuantity
    severity: str    # High, Medium, Low
    expected_val: Optional[str] = None
    actual_val: str
    description: str


class ComparisonRequest(BaseModel):
    comparison_id: str
    estimates: List[Dict[str, Any]]


class AlignedItem(BaseModel):
    canonical_name: str
    category: str
    unit: str
    vendor_rates: Dict[str, float]
    ai_benchmark_rate: float
    variance_percentage: Dict[str, float]
    recommended_vendor: str
    status: str  # Fair, Overpriced, Missing, Warning


class VendorScoreCard(BaseModel):
    vendor_name: str
    total_quoted_cost: float
    overall_score: float
    price_score: float
    quality_score: float
    risk_score: float
    pros: List[str] = []
    cons: List[str] = []


class ComparisonResponse(BaseModel):
    comparison_id: str
    overall_value_score: float
    recommended_vendor: str
    estimated_savings: float
    savings_percentage: float
    aligned_items: List[AlignedItem]
    anomalies: List[AnomalyItem]
    vendor_scorecards: List[VendorScoreCard]
    confidence: float
    model_version: str = "v1.0.0-production"
    warnings: List[str] = []


class LearningFeedbackPayload(BaseModel):
    source_item_id: str
    raw_description: str
    user_corrected_description: str
    user_corrected_category: str
    user_corrected_unit: str
    user_corrected_rate: float
    is_confirmed_match: bool = True
