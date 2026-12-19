export interface PriceBreakdown {
  company: string;
  basePrice: number;
  discount: number;
  gst: number;
  installation: number;
  transportation: number;
  finalCost: number;
}

export interface ComparisonItem {
  id: string;
  name: string;
  category: string;
  status: 'Completed' | 'Analyzing' | 'Needs Review' | 'Failed';
  date: string;
  companiesCount: number;
  bestValueCompany: string;
  savings: number;
  score: number;
  confidence: number;
  description: string;
  prices: PriceBreakdown[];
  details: {
    rowName: string;
    category: string;
    companyA: string;
    companyB: string;
    companyC: string;
    companyD: string;
    bestOption: string; // 'A' | 'B' | 'C' | 'D' | 'Same'
    type: 'Better' | 'Higher' | 'Lower' | 'Same' | 'Missing' | 'Warning';
  }[];
  hiddenCosts: {
    id: string;
    company: string;
    costName: string;
    amount: number;
    description: string;
  }[];
  risks: {
    id: string;
    company: string;
    topic: string;
    level: 'Low' | 'Medium' | 'High';
    description: string;
  }[];
  recommendation: {
    winner: string;
    summary: string;
    pros: string[];
    cons: string[];
  };
}

export const mockComparisons: ComparisonItem[] = [
  {
    id: 'comp-modular-kitchen',
    name: '3-Bedroom Modular Kitchen Construction',
    category: 'Home Renovation',
    status: 'Completed',
    date: '2026-08-19',
    companiesCount: 4,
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
        installation: 0, // Not included originally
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
        rowName: 'Transportation Charges',
        category: 'Logistics',
        companyA: '₹200 (Local only)',
        companyB: '₹1,300',
        companyC: '₹680',
        companyD: '₹2,800 (Outstation)',
        bestOption: 'Company A',
        type: 'Lower'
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
      },
      {
        rowName: 'Chimney and Hob',
        category: 'Specifications',
        companyA: 'Faber 60cm 1100m3/h',
        companyB: 'Glen 60cm 1200m3/h',
        companyC: 'Elica 90cm 1420m3/h auto-clean',
        companyD: 'Faber 90cm 1200m3/h auto-clean',
        bestOption: 'Company C',
        type: 'Better'
      },
      {
        rowName: 'Delivery Timeline',
        category: 'Timeline',
        companyA: '45 Working Days',
        companyB: '30 Working Days',
        companyC: '25 Working Days',
        companyD: '35 Working Days',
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
  },
  {
    id: 'comp-it-procurement',
    name: 'Office IT Hardware Procurement',
    category: 'Office IT',
    status: 'Completed',
    date: '2026-08-12',
    companiesCount: 3,
    bestValueCompany: 'Lakeside Tech Distribution',
    savings: 184500,
    score: 87,
    confidence: 91,
    description: 'Evaluation of 50 enterprise workstations, monitors, keyboards, and server room equipment.',
    prices: [
      {
        company: 'SysTech Solutions',
        basePrice: 1540000,
        discount: 50000,
        gst: 268200,
        installation: 15000,
        transportation: 5000,
        finalCost: 1778200,
      },
      {
        company: 'Lakeside Tech Distribution',
        basePrice: 1420000,
        discount: 30000,
        gst: 250200,
        installation: 0,
        transportation: 3500,
        finalCost: 1643700,
      },
      {
        company: 'Global Enterprise Partners',
        basePrice: 1650000,
        discount: 80000,
        gst: 282600,
        installation: 20000,
        transportation: 8000,
        finalCost: 1880600,
      }
    ],
    details: [],
    hiddenCosts: [],
    risks: [],
    recommendation: {
      winner: 'Lakeside Tech Distribution',
      summary: 'Lakeside Tech represents a net savings of ₹1,34,500 over SysTech and provides equivalent RAM/SSD spec guarantees.',
      pros: [],
      cons: []
    }
  },
  {
    id: 'comp-office-fitout',
    name: 'Commercial Office Space Fitout',
    category: 'Commercial',
    status: 'Analyzing',
    date: '2026-08-22',
    companiesCount: 2,
    bestValueCompany: 'Calculating...',
    savings: 0,
    score: 0,
    confidence: 0,
    description: 'Extracting drywall layouts, HVAC systems routing, ceiling lights grids, and partition walls quotes.',
    prices: [],
    details: [],
    hiddenCosts: [],
    risks: [],
    recommendation: {
      winner: 'Calculating...',
      summary: 'AI is reading structural sheets and lighting layouts. Extracted 42 line items so far.',
      pros: [],
      cons: []
    }
  }
];

export interface EstimateTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  items: {
    item: string;
    description: string;
    qty: number;
    unit: string;
    unitPrice: number;
    discount?: number;
    tax: number; // percentage
  }[];
}

export const mockEstimateTemplates: EstimateTemplate[] = [
  {
    id: 'tpl-modular-kitchen',
    name: 'Standard Modular Kitchen Estimate',
    description: '3-bedroom apartment modular kitchen configuration with drawers, wall cabinets, and chimney provision.',
    category: 'Interior Design',
    items: [
      {
        item: 'Base Cabinet Modules',
        description: 'BWP grade plywood construction, soft close hinges, multi-compartment shelving',
        qty: 6,
        unit: 'Pcs',
        unitPrice: 12500,
        discount: 500,
        tax: 18
      },
      {
        item: 'Wall-mounted Cabinets',
        description: 'Hydraulic lift up glass-front shutters with soft close mechanisms',
        qty: 4,
        unit: 'Pcs',
        unitPrice: 8500,
        tax: 18
      },
      {
        item: 'Blum Tandembox Drawers',
        description: 'Premium soft close slides with drawer dividers and organizers',
        qty: 3,
        unit: 'Sets',
        unitPrice: 9500,
        tax: 18
      },
      {
        item: 'Elica Auto-Clean Chimney',
        description: '90cm suction filterless chimney, black glass touch control panel',
        qty: 1,
        unit: 'Pc',
        unitPrice: 22000,
        discount: 2000,
        tax: 18
      },
      {
        item: 'Kitchen Hob',
        description: 'Faber 3-burner gas stove, glass countertop with auto-ignition',
        qty: 1,
        unit: 'Pc',
        unitPrice: 14500,
        tax: 18
      },
      {
        item: 'Installation and Leveling',
        description: 'On-site carpentry installation, aligning modules, cutouts for sink & hob',
        qty: 1,
        unit: 'Job',
        unitPrice: 12000,
        tax: 18
      }
    ]
  },
  {
    id: 'tpl-office-cabling',
    name: 'Office LAN Cabling and Networking',
    description: 'Full layout wiring, switches racking, and setup configuration for medium offices.',
    category: 'IT Services',
    items: [
      {
        item: 'CAT6 Ethernet Cable',
        description: 'D-Link CAT6 UTP copper cable, spooling, conduit installation',
        qty: 15,
        unit: 'Mtr',
        unitPrice: 120,
        tax: 18
      },
      {
        item: '24-Port Gigabit Switch',
        description: 'Cisco Smart Managed rackmount switch, layer 2 configuration',
        qty: 2,
        unit: 'Pc',
        unitPrice: 18500,
        discount: 500,
        tax: 18
      },
      {
        item: 'Network Rack Cabinets',
        description: '9U wall mount network enclosure, fan cooling, power strip module',
        qty: 1,
        unit: 'Pc',
        unitPrice: 8500,
        tax: 18
      },
      {
        item: 'Installation & Terminations',
        description: 'Crimping, patch panel wiring, structured cable tagging, and testing',
        qty: 24,
        unit: 'Ports',
        unitPrice: 350,
        tax: 18
      }
    ]
  }
];

export const mockDatasets = [
  {
    id: 'ds-1',
    name: 'APEX Group Historic Quotes 2024-2025',
    records: 12450,
    status: 'AI Ready',
    files: 42,
    rows: 12450,
    updated: '2026-08-15',
  },
  {
    id: 'ds-2',
    name: 'Vendor Base Catalog Specifications',
    records: 8400,
    status: 'AI Ready',
    files: 12,
    rows: 8400,
    updated: '2026-08-20',
  },
  {
    id: 'ds-3',
    name: 'Hardware & Cable Pricing Benchmark Dec-2025',
    records: 3970,
    status: 'AI Ready',
    files: 5,
    rows: 3970,
    updated: '2026-07-28',
  }
];
