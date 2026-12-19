import mongoose, { Schema, Document } from 'mongoose';

export interface IEstimateItem {
  id?: string;
  item: string;
  description: string;
  qty: number;
  unit: string;
  unitPrice: number;
  discount: number;
  tax: number;
}

export interface IEstimate extends Document {
  userId: mongoose.Types.ObjectId;
  companyName: string;
  estimateNumber: string;
  customerName: string;
  date: string;
  grandTotal: number;
  itemsCount: number;
  status: 'Draft' | 'Sent' | 'Approved';
  items: IEstimateItem[];
}

const EstimateItemSchema = new Schema({
  item: { type: String, required: true },
  description: { type: String },
  qty: { type: Number, required: true },
  unit: { type: String, required: true },
  unitPrice: { type: Number, required: true },
  discount: { type: Number, default: 0 },
  tax: { type: Number, default: 0 },
});

const EstimateSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    companyName: { type: String, required: true },
    estimateNumber: { type: String, required: true },
    customerName: { type: String, required: true },
    date: { type: String, required: true },
    grandTotal: { type: Number, required: true },
    itemsCount: { type: Number, required: true },
    status: { type: String, enum: ['Draft', 'Sent', 'Approved'], default: 'Draft' },
    items: [EstimateItemSchema],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IEstimate>('Estimate', EstimateSchema);
