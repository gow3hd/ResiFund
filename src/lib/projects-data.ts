
export type Project = {
  id: string;
  name: string;
  location: string;
  category: string;
  status: 'Funding' | 'Live' | 'Completed';
  imageUrl: string;
  galleryImages: string[];
  fundingGoal: number;
  fundingCurrent: number;
  investors: number;
  roi: number; // percentage
  co2Saved: number; // tons per year
  description: string;
  timeLeft: string;
  badges: string[];
  impactType: string[];
  totalTokensIssued: number;
  financials: {
    revenueSources: string;
    payouts: string;
  },
  milestones: { name: string; date: string }[];
};

export const projects: Project[] = [
  {
    id: 'p001',
    name: 'Coastal Mangrove Reforestation',
    location: 'Sunderbans, India',
    category: 'Conservation',
    status: 'Funding',
    imageUrl: 'https://images.unsplash.com/photo-1590622213387-a22a76f2b97c?q=80&w=1974&auto=format&fit=crop',
    galleryImages: [
        'https://images.unsplash.com/photo-1590622213387-a22a76f2b97c?q=80&w=1974&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1518446922393-068dbe217a38?q=80&w=2070&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=2070&auto=format&fit=crop'
    ],
    fundingGoal: 75000,
    fundingCurrent: 45000,
    investors: 120,
    roi: 8.5,
    co2Saved: 1500,
    totalTokensIssued: 1000000,
    description: 'Restoring vital mangrove forests to protect coastlines from erosion and create a carbon sink. This project also supports local biodiversity and provides sustainable livelihoods through eco-tourism and fisheries.',
    timeLeft: '22 days left',
    badges: ['High Impact', 'Community Owned'],
    impactType: ['CO2', 'Green Space'],
    financials: {
        revenueSources: 'Carbon Credits, Sustainable Fisheries',
        payouts: 'Quarterly dividends from revenue'
    },
    milestones: [
        { name: 'Site Preparation', date: '2024-06-01' },
        { name: 'Seedling Planting', date: '2024-07-15' },
        { name: 'Initial Growth Monitoring', date: '2024-10-01' },
        { name: 'First Carbon Credit Sale', date: '2025-06-01' },
    ]
  },
  {
    id: 'p002',
    name: 'Urban Solar Microgrid',
    location: 'Lagos, Nigeria',
    category: 'Solar',
    status: 'Funding',
    imageUrl: 'https://images.unsplash.com/photo-1508558936510-0af1e3498aa7?q=80&w=2070&auto=format&fit=crop',
    galleryImages: [
        'https://images.unsplash.com/photo-1508558936510-0af1e3498aa7?q=80&w=2070&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1558260112-9a58b67d5837?q=80&w=1962&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1621237198135-a7fc1f391a2a?q=80&w=2070&auto=format&fit=crop'
    ],
    fundingGoal: 250000,
    fundingCurrent: 180000,
    investors: 350,
    roi: 12.0,
    co2Saved: 3000,
    totalTokensIssued: 2500000,
    description: 'Providing clean, reliable energy to a dense urban community, reducing reliance on diesel generators and creating local jobs in installation and maintenance. Energy is sold back to the community at competitive rates.',
    timeLeft: '45 days left',
    badges: ['Verified Green'],
    impactType: ['CO2', 'Jobs'],
    financials: {
        revenueSources: 'Energy Sales to Community, Grid Balancing Services',
        payouts: 'Bi-Annual dividends from energy profits'
    },
    milestones: [
        { name: 'Equipment Procurement', date: '2024-08-01' },
        { name: 'Site Installation', date: '2024-11-01' },
        { name: 'Grid Connection', date: '2025-01-15' },
        { name: 'Full Operation', date: '2025-02-01' },
    ]
  },
  {
    id: 'p003',
    name: 'Smart Water Management System',
    location: 'Cape Town, South Africa',
    category: 'Water',
    status: 'Live',
    imageUrl: 'https://images.unsplash.com/photo-1559529889-11157c17d7fb?q=80&w=2070&auto=format&fit=crop',
    galleryImages: [
        'https://images.unsplash.com/photo-1559529889-11157c17d7fb?q=80&w=2070&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1500357222302-1406b9a89347?q=80&w=2072&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1569931727763-0c6114c0e665?q=80&w=1974&auto=format&fit=crop'
    ],
    fundingGoal: 120000,
    fundingCurrent: 120000,
    investors: 280,
    roi: 9.2,
    co2Saved: 500, // Water projects save CO2 via reduced energy for pumping/treatment
    totalTokensIssued: 1200000,
    description: 'Implementing IoT-based solutions for leak detection and efficient water distribution in a water-scarce region. This project aims to save millions of liters of water annually.',
    timeLeft: 'Funded',
    badges: ['High Impact', 'Verified Green'],
    impactType: ['Water', 'CO2'],
     financials: {
        revenueSources: 'Service Fees from Municipality, Data Licensing',
        payouts: 'Annual dividends from service contracts'
    },
    milestones: [
        { name: 'System Design', date: '2023-10-01' },
        { name: 'Sensor Deployment', date: '2024-01-20' },
        { name: 'Platform Integration', date: '2024-04-10' },
        { name: 'Live Monitoring', date: '2024-05-01' },
    ]
  },
  {
    id: 'p004',
    name: 'Green Roof Initiative for Urban Cooling',
    location: 'Medellín, Colombia',
    category: 'Urban Cooling',
    status: 'Funding',
    imageUrl: 'https://images.unsplash.com/photo-1622383402339-a7b0553c393d?q=80&w=1935&auto=format&fit=crop',
    galleryImages: [
        'https://images.unsplash.com/photo-1622383402339-a7b0553c393d?q=80&w=1935&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1556909211-136a01211b59?q=80&w=1974&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1560493836-542784b5552a?q=80&w=2070&auto=format&fit=crop'
    ],
    fundingGoal: 90000,
    fundingCurrent: 30000,
    investors: 95,
    roi: 7.8,
    co2Saved: 800,
    totalTokensIssued: 900000,
    description: 'Transforming rooftops into green spaces to combat the urban heat island effect, improve air quality, and manage stormwater runoff.',
    timeLeft: '31 days left',
    badges: ['Community Owned'],
    impactType: ['Green Space', 'CO2'],
     financials: {
        revenueSources: 'Maintenance Contracts, Stormwater Credits',
        payouts: 'Annual dividends'
    },
    milestones: [
        { name: 'Community Outreach', date: '2024-07-01' },
        { name: 'Building Selection', date: '2024-09-01' },
        { name: 'Installation Begins', date: '2025-02-01' },
        { name: 'Project Completion', date: '2025-08-01' },
    ]
  },
  {
    id: 'p005',
    name: 'Sustainable & Affordable Housing',
    location: 'Manila, Philippines',
    category: 'Housing',
    status: 'Completed',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop',
    galleryImages: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=2074&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=2070&auto=format&fit=crop'
    ],
    fundingGoal: 500000,
    fundingCurrent: 500000,
    investors: 800,
    roi: 10.5,
    co2Saved: 4500,
    totalTokensIssued: 5000000,
    description: 'Constructing affordable housing using locally-sourced, sustainable materials, designed to be resilient to typhoons and flooding.',
    timeLeft: 'Completed',
    badges: ['High Impact'],
    impactType: ['Jobs', 'Housing'],
    financials: {
        revenueSources: 'Rental Income, Government Subsidies',
        payouts: 'Quarterly dividends from rental income'
    },
    milestones: [
        { name: 'Land Acquisition', date: '2023-01-15' },
        { name: 'Construction Start', date: '2023-05-01' },
        { name: 'Construction End', date: '2024-03-01' },
        { name: 'Residents Move-in', date: '2024-04-15' },
    ]
  },
  {
    id: 'p006',
    name: 'Direct Air Capture Plant',
    location: 'Global',
    category: 'Technology',
    status: 'Funding',
    imageUrl: 'https://images.unsplash.com/photo-1664448009033-65e31a19371a?q=80&w=2070&auto=format&fit=crop',
    galleryImages: [
        'https://images.unsplash.com/photo-1664448009033-65e31a19371a?q=80&w=2070&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1611273656209-44e3e3b7b30f?q=80&w=1964&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1633649799298-75d383952f68?q=80&w=1932&auto=format&fit=crop'
    ],
    fundingGoal: 1000000,
    fundingCurrent: 250000,
    investors: 400,
    roi: 15.0,
    co2Saved: 10000,
    totalTokensIssued: 10000000,
    description: 'A large-scale technological solution to remove CO₂ directly from the atmosphere, contributing significantly to global decarbonization efforts.',
    timeLeft: '60 days left',
    badges: ['Verified Green'],
    impactType: ['CO2'],
     financials: {
        revenueSources: 'Sale of Captured CO₂, Carbon Removal Credits',
        payouts: 'Annual dividends from sales'
    },
    milestones: [
        { name: 'Feasibility Study', date: '2024-04-01' },
        { name: 'Site Selection', date: '2024-10-01' },
        { name: 'Construction Start', date: '2025-05-01' },
        { name: 'Operation Start', date: '2026-05-01' },
    ]
  }
];
