import { Request, Response, NextFunction } from 'express';
import Dataset from '../models/Dataset';

// Get all datasets for logged in user
export const getDatasets = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req.user as any)._id;
    const datasets = await Dataset.find({ userId }).sort({ createdAt: -1 });
    res.json({ success: true, datasets });
  } catch (err) {
    next(err);
  }
};

// Import new dataset
export const importDataset = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req.user as any)._id;
    const { name, filesCount, rowsCount } = req.body;

    const dataset = new Dataset({
      userId,
      name: name || 'Uploaded Dataset File',
      records: rowsCount || 0,
      status: 'AI Ready',
      files: filesCount || 1,
      rows: rowsCount || 0,
      updated: new Date().toISOString().split('T')[0],
    });

    await dataset.save();
    res.status(201).json({ success: true, dataset });
  } catch (err) {
    next(err);
  }
};
