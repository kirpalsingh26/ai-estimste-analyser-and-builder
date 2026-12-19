import { Request, Response, NextFunction } from 'express';
import Estimate from '../models/Estimate';

// Get all estimates for logged-in user
export const getEstimates = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req.user as any)._id;
    const estimates = await Estimate.find({ userId }).sort({ createdAt: -1 });
    res.json({ success: true, estimates });
  } catch (err) {
    next(err);
  }
};

// Get a single estimate
export const getEstimate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req.user as any)._id;
    const { id } = req.params;

    const estimate = await Estimate.findOne({ _id: id, userId });
    if (!estimate) {
      res.status(404);
      return next(new Error('Estimate not found.'));
    }

    res.json({ success: true, estimate });
  } catch (err) {
    next(err);
  }
};

// Save a new estimate
export const saveEstimate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req.user as any)._id;
    const { companyName, estimateNumber, customerName, date, grandTotal, itemsCount, status, items } = req.body;

    const estimate = new Estimate({
      userId,
      companyName,
      estimateNumber,
      customerName,
      date,
      grandTotal,
      itemsCount,
      status: status || 'Draft',
      items: items || [],
    });

    await estimate.save();

    res.status(201).json({ success: true, estimate });
  } catch (err) {
    next(err);
  }
};
