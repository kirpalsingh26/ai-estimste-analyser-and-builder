import { Request, Response, NextFunction } from 'express';
import Comparison from '../models/Comparison';

// Mock comparison payload for seeding database runs
const getRichMockDetails = () => ({
  bestValueCompany: 'Woodcraft Solutions (Company C)',
  savings: 22300,
  score: 91,
  confidence: 94,
  description: 'Comparison of module construction, premium laminates, soft-close hardware, and kitchen chimney installations.',
  prices: [
    {
      company: 'Apex Interiors (A)',
      basePrice: 195000,
      discount: 10000,
      gst: 33300,
      installation: 0,
      transportation: 200,
      finalCost: 218500,
    },
    {
      company: 'HomeStyle Decor (B)',
      basePrice: 180000,
      discount: 5000,
      gst: 31500,
      installation: 0,
      transportation: 1300,
      finalCost: 207800,
    },
    {
      company: 'Woodcraft Solutions (C)',
      basePrice: 172000,
      discount: 8000,
      gst: 29520,
      installation: 2000,
      transportation: 680,
      finalCost: 196200,
    },
    {
      company: 'FabSpace Kitchens (D)',
      basePrice: 205000,
      discount: 15000,
      gst: 34200,
      installation: 5000,
      transportation: 2800,
      finalCost: 232000,
    }
  ],
  details: [
    {
      rowName: 'Quoted Base Price',
      category: 'Pricing',
      companyA: '₹1,95,000',
      companyB: '₹1,80,000',
      companyC: '₹1,72,000',
      companyD: '₹2,05,000',
      bestOption: 'Company C',
      type: 'Lower'
    },
    {
      rowName: 'Cash Discount Offered',
      category: 'Pricing',
      companyA: '₹10,000',
      companyB: '₹5,000',
      companyC: '₹8,000',
      companyD: '₹15,000',
      bestOption: 'Company D',
      type: 'Higher'
    },
    {
      rowName: 'GST (18%)',
      category: 'Tax',
      companyA: '₹33,300',
      companyB: '₹31,500',
      companyC: '₹29,520',
      companyD: '₹34,200',
      bestOption: 'Company C',
      type: 'Lower'
    },
    {
      rowName: 'Installation Charges',
      category: 'Labor',
      companyA: 'Not Included (Hidden)',
      companyB: 'Not Included',
      companyC: '₹2,000 (Included)',
      companyD: '₹5,000 (Included)',
      bestOption: 'Company C',
      type: 'Better'
    },
    {
      rowName: 'Cabinet Core Material',
      category: 'Specifications',
      companyA: 'Commercial Ply (MR Grade)',
      companyB: 'BWR Grade Blockboard',
      companyC: 'BWP Grade Waterproof Ply',
      companyD: 'High Density Fiberboard (HDF)',
      bestOption: 'Company C',
      type: 'Better'
    },
    {
      rowName: 'Hinges and Drawers',
      category: 'Specifications',
      companyA: 'Standard local soft-close',
      companyB: 'Hettich Pro-Click systems',
      companyC: 'Blum Tandembox (Premium)',
      companyD: 'Hafele Matrix soft-close',
      bestOption: 'Company C',
      type: 'Better'
    },
    {
      rowName: 'Warranty Coverage',
      category: 'Support',
      companyA: '2 Years Manufacturer',
      companyB: '3 Years Limited',
      companyC: '5 Years Comprehensive',
      companyD: '10 Years (Core plywood only)',
      bestOption: 'Company C',
      type: 'Better'
    }
  ],
  hiddenCosts: [
    {
      id: 'hc-1',
      company: 'Apex Interiors (A)',
      costName: 'Installation and Leveling Fee',
      amount: 12000,
      description: 'Apex Interiors lists installation as "vendor scope" but does not quote a price. Professional local carpenter rates range around ₹12,000 for this layout.'
    },
    {
      id: 'hc-2',
      company: 'Apex Interiors (A)',
      costName: 'Granite Countertop Edge Profile Cutting',
      amount: 3500,
      description: 'Slab cost included, but dry cutting, molding, and sink under-cut cutting labor is excluded.'
    },
    {
      id: 'hc-3',
      company: 'HomeStyle Decor (B)',
      costName: 'Transportation & Lifter Charges',
      amount: 4500,
      description: 'Excludes elevator charges/stairs carriage fee to 4th floor and above, which averages ₹4,500 for heavy plywood crates.'
    }
  ],
  risks: [
    {
      id: 'rk-1',
      company: 'HomeStyle Decor (B)',
      topic: 'Payment Terms Schedule',
      level: 'High',
      description: 'Demands 70% advance payment prior to loading materials. This significantly reduces buyer leverage in case of manufacturing defects or delays.'
    },
    {
      id: 'rk-2',
      company: 'Apex Interiors (A)',
      topic: 'Delivery Delay Penalty',
      level: 'Medium',
      description: 'Does not state any compensation or delay clauses. Backlog reviews indicate an average 15-day overrun on their projects.'
    },
    {
      id: 'rk-3',
      company: 'Woodcraft Solutions (C)',
      topic: 'Installation Team Experience',
      level: 'Low',
      description: 'Standard local team, backed by robust 5-year comprehensive service warranty. Low overall risk due to warranty guarantees.'
    }
  ],
  recommendation: {
    winner: 'Woodcraft Solutions (Company C)',
    summary: 'Woodcraft Solutions (Company C) provides the strongest overall value, offering the lowest final price of ₹1,96,200 while delivering superior specifications (BWP Waterproof Ply, Blum Tandembox hardware, and a comprehensive 5-year warranty).',
    pros: [
      'Lowest overall fully-loaded cost (₹1,96,200 inclusive of GST and installation).',
      'Highest-spec hardware package (Blum Tandembox drawer sliders included).',
      'Comprehensive 5-year warranty covering both materials and labor.',
      'Fastest promised completion time of 25 working days.'
    ],
    cons: [
      'Countertop stone choices are slightly limited (only 3 premium granites available compared to Company D\'s 8 quartz options).'
    ]
  }
});

// Get all comparisons for logged in user
export const getComparisons = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req.user as any)._id;
    
    // Seed initial records if user has none, to provide a beautiful experience
    let comparisons = await Comparison.find({ userId }).sort({ createdAt: -1 });
    
    if (comparisons.length === 0) {
      const richDetails = getRichMockDetails();
      const defaultComp = new Comparison({
        userId,
        name: '3-Bedroom Modular Kitchen Construction',
        category: 'Home Renovation',
        status: 'Completed',
        date: '2026-08-19',
        companiesCount: 4,
        ...richDetails,
      });
      await defaultComp.save();
      comparisons = [defaultComp];
    }
    
    res.json({ success: true, comparisons });
  } catch (err) {
    next(err);
  }
};

// Get a single comparison
export const getComparison = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req.user as any)._id;
    const { id } = req.params;

    const comparison = await Comparison.findOne({ _id: id, userId });
    if (!comparison) {
      res.status(404);
      return next(new Error('Comparison run not found.'));
    }

    res.json({ success: true, comparison });
  } catch (err) {
    next(err);
  }
};

// Create a new comparison
export const createComparison = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req.user as any)._id;
    const { name, category, filesCount } = req.body;
    const richDetails = getRichMockDetails();

    const comparison = new Comparison({
      userId,
      name: name || 'New Comparison Run',
      category: category || 'General Procurement',
      status: 'Analyzing',
      date: new Date().toISOString().split('T')[0],
      companiesCount: filesCount || 0,
      ...richDetails,
    });

    await comparison.save();
    res.status(201).json({ success: true, comparison });
  } catch (err) {
    next(err);
  }
};

// Update a comparison
export const updateComparison = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req.user as any)._id;
    const { id } = req.params;

    const comparison = await Comparison.findOneAndUpdate(
      { _id: id, userId },
      { $set: req.body },
      { new: true }
    );

    if (!comparison) {
      res.status(404);
      return next(new Error('Comparison run not found.'));
    }

    res.json({ success: true, comparison });
  } catch (err) {
    next(err);
  }
};

// Delete a comparison
export const deleteComparison = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req.user as any)._id;
    const { id } = req.params;

    const comparison = await Comparison.findOneAndDelete({ _id: id, userId });
    if (!comparison) {
      res.status(404);
      return next(new Error('Comparison run not found.'));
    }

    res.json({ success: true, message: 'Comparison deleted successfully.' });
  } catch (err) {
    next(err);
  }
};
