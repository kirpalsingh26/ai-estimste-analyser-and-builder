import { Request, Response, NextFunction } from 'express';

const PYTHON_AI_URL = process.env.PYTHON_AI_URL || 'http://127.0.0.1:8000';

export const getAIHealth = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const response = await fetch(`${PYTHON_AI_URL}/health`);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(503).json({
      status: 'unavailable',
      message: 'Python AI Engine is offline or initializing.',
      error: error instanceof Error ? error.message : String(error)
    });
  }
};

export const parseEstimateAI = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const response = await fetch(`${PYTHON_AI_URL}/parse`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body)
    });
    const data = await response.json();
    res.json(data);
  } catch (error) {
    next(error);
  }
};

export const predictPriceAI = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const response = await fetch(`${PYTHON_AI_URL}/predict-price`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body)
    });
    const data = await response.json();
    res.json(data);
  } catch (error) {
    next(error);
  }
};

export const compareEstimatesAI = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const response = await fetch(`${PYTHON_AI_URL}/compare`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body)
    });
    const data = await response.json();
    res.json(data);
  } catch (error) {
    next(error);
  }
};

export const submitFeedbackAI = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const response = await fetch(`${PYTHON_AI_URL}/feedback`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body)
    });
    const data = await response.json();
    res.json(data);
  } catch (error) {
    next(error);
  }
};

export const getAIMetrics = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const response = await fetch(`${PYTHON_AI_URL}/metrics`);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    next(error);
  }
};
