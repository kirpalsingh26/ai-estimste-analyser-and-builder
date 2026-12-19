import mongoose, { Schema, Document } from 'mongoose';

export interface IDataset extends Document {
  userId: mongoose.Types.ObjectId;
  name: string;
  records: number;
  status: string;
  files: number;
  rows: number;
  updated: string;
}

const DatasetSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    records: { type: Number, required: true },
    status: { type: String, default: 'AI Ready' },
    files: { type: Number, required: true },
    rows: { type: Number, required: true },
    updated: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IDataset>('Dataset', DatasetSchema);
