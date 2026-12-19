import mongoose, { Schema, Document } from 'mongoose';

export interface PriceBreakdown {
  company: string;
  basePrice: number;
  discount: number;
  gst: number;
  installation: number;
  transportation: number;
  finalCost: number;
}

export interface DetailItem {
  rowName: string;
  category: string;
  companyA: string;
  companyB: string;
  companyC?: string;
  companyD?: string;
  bestOption: string;
  type: 'Better' | 'Higher' | 'Lower' | 'Same' | 'Missing' | 'Warning';
}

export interface HiddenCostItem {
  id: string;
  company: string;
  costName: string;
  amount: number;
  description: string;
}

export interface RiskItem {
  id: string;
  company: string;
  topic: string;
  level: 'Low' | 'Medium' | 'High';
  description: string;
}

export interface IComparison extends Document {
  userId: mongoose.Types.ObjectId;
  name: string;
  category: string;
  status: string;
  date: string;
  companiesCount: number;
  bestValueCompany: string;
  savings: number;
  score: number;
  confidence: number;
  description: string;
  prices: PriceBreakdown[];
  details: DetailItem[];
  hiddenCosts: HiddenCostItem[];
  risks: RiskItem[];
  recommendation: {
    winner: string;
    summary: string;
    pros: string[];
    cons: string[];
  };
}

const ComparisonSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    status: { type: String, default: 'Analyzing' },
    date: { type: String, required: true },
    companiesCount: { type: Number, required: true },
    bestValueCompany: { type: String, default: 'Calculating...' },
    savings: { type: Number, default: 0 },
    score: { type: Number, default: 0 },
    confidence: { type: Number, default: 0 },
    description: { type: String },
    prices: { type: Array, default: [] },
    details: { type: Array, default: [] },
    hiddenCosts: { type: Array, default: [] },
    risks: { type: Array, default: [] },
    recommendation: {
      winner: { type: String, default: 'Calculating...' },
      summary: { type: String, default: 'AI is analyzing items...' },
      pros: { type: [String], default: [] },
      cons: { type: [String], default: [] },
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IComparison>('Comparison', ComparisonSchema);
