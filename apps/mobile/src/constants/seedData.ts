import { Job, Business, BusinessCategory, EmploymentType, PayFrequency, WorkMode, Application, Interview, Message, UserRoleType } from '@workapp/shared-types';

export const INITIAL_BUSINESSES: Business[] = [
  {
    id: 'biz-rasipuram-tea',
    ownerId: 'user-arun-tea',
    name: 'Murugan Tea Stall & Evening Snacks',
    category: BusinessCategory.TEA_SHOP,
    type: 'Local Shop',
    description: 'Traditional authentic tea, fresh filter coffee, and hot evening snacks serving students and local patrons in Rasipuram.',
    address: 'Old Bus Stand Road, Near Clock Tower',
    city: 'Rasipuram',
    district: 'Namakkal',
    state: 'Tamil Nadu',
    pincode: '637408',
    latitude: 11.4589,
    longitude: 78.1882,
    contactMobile: '+91 98765 43210',
    contactEmail: 'murugantea.rasipuram@gmail.com',
    verification: {
      status: 'VERIFIED',
      documentType: 'FSSAI',
      verifiedAt: '2026-01-10T10:00:00Z',
    },
    createdAt: '2026-01-01T00:00:00Z',
  },
  {
    id: 'biz-rasipuram-supermarket',
    ownerId: 'user-arun-tea',
    name: 'Sri Venkateswara Supermarket',
    category: BusinessCategory.SUPERMARKET,
    type: 'Small Business',
    description: 'Premier grocery and retail supermarket in town center with modern barcode billing and customer delivery.',
    address: 'Bazaar Street, Opposite Town Hall',
    city: 'Rasipuram',
    district: 'Namakkal',
    state: 'Tamil Nadu',
    pincode: '637408',
    latitude: 11.4601,
    longitude: 78.1895,
    contactMobile: '+91 98765 43210',
    verification: {
      status: 'VERIFIED',
      documentType: 'GST',
      verifiedAt: '2026-01-15T12:00:00Z',
    },
    createdAt: '2026-01-05T00:00:00Z',
  },
  {
    id: 'biz-chennai-tech',
    ownerId: 'user-priya-tech',
    name: 'Nexus Digital Cloud Solutions',
    category: BusinessCategory.IT_COMPANY,
    type: 'Startup',
    description: 'High-growth technology firm building cloud infrastructure, Next.js web applications, and enterprise AI tools.',
    address: 'OMR Tech Corridor, Tidel Zone',
    city: 'Chennai',
    district: 'Chennai',
    state: 'Tamil Nadu',
    pincode: '600096',
    latitude: 12.9830,
    longitude: 80.2458,
    contactMobile: '+91 98765 43211',
    contactEmail: 'talent@nexustech.io',
    website: 'https://nexustech.io',
    verification: {
      status: 'VERIFIED',
      documentType: 'GST',
      verifiedAt: '2026-02-01T09:30:00Z',
    },
    createdAt: '2026-01-01T00:00:00Z',
  },
  {
    id: 'biz-salem-delivery',
    ownerId: 'user-salem-logistics',
    name: 'Express Route Logistics & Parcel Delivery',
    category: BusinessCategory.DELIVERY,
    type: 'Small Business',
    description: 'Fast last-mile parcel distribution across Salem and Namakkal districts.',
    address: 'Junction Main Road',
    city: 'Salem',
    district: 'Salem',
    state: 'Tamil Nadu',
    pincode: '636005',
    latitude: 11.6643,
    longitude: 78.1460,
    contactMobile: '+91 98765 43299',
    verification: {
      status: 'VERIFIED',
      documentType: 'UDYAM',
      verifiedAt: '2026-02-10T14:00:00Z',
    },
    createdAt: '2026-02-01T00:00:00Z',
  }
];

export const INITIAL_JOBS: Job[] = [
  {
    id: 'job-tea-shop-assistant',
    businessId: 'biz-rasipuram-tea',
    businessName: 'Murugan Tea Stall & Evening Snacks',
    businessCategory: BusinessCategory.TEA_SHOP,
    isVerifiedEmployer: true,
    title: 'Tea Shop Assistant & Evening Service',
    description: 'Looking for 2 energetic workers to assist with our evening peak hours. Responsibilities include counter service, packing evening snacks, serving tea/beverages, and keeping the customer counter clean and organized. Perfect for local college students.',
    responsibilities: [
      'Assist tea master with beverage orders and counter delivery',
      'Manage evening parcel orders for snacks and tea',
      'Maintain clean and hygienic customer service area',
      'Handle cash/UPI billing politely'
    ],
    qualifications: [
      'School or college students welcome',
      'Polite communication skills in Tamil',
      'Punctual and reliable during evening shifts'
    ],
    benefits: [
      'Daily direct cash / UPI payout',
      'Complimentary evening tea and snacks',
      'Flexible college schedule alignment'
    ],
    employmentType: EmploymentType.PART_TIME,
    workMode: WorkMode.ON_SITE,
    postingMode: 'QUICK',
    locationName: 'Old Bus Stand Road',
    city: 'Rasipuram',
    district: 'Namakkal',
    state: 'Tamil Nadu',
    pincode: '637408',
    latitude: 11.4589,
    longitude: 78.1882,
    distanceKm: 0.8,
    salaryMin: 350,
    salaryMax: 350,
    currency: '₹',
    payFrequency: PayFrequency.DAILY,
    isNegotiable: false,
    workTiming: '5:00 PM – 10:00 PM',
    workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    vacancies: 2,
    minExperienceYears: 0,
    minAgeRequired: 18,
    requiredSkills: ['Counter Service', 'Customer Greeting', 'Basic Math'],
    status: 'ACTIVE',
    postedAt: '2026-11-12T10:00:00Z',
    applicantCount: 4,
    matchScore: 96,
    matchReasons: [
      'Matches your evening availability (5 PM - 10 PM)',
      'Located within 1 km in Rasipuram',
      'Daily payout of ₹350 meets your expectation',
      'No prior experience required'
    ]
  },
  {
    id: 'job-supermarket-cashier',
    businessId: 'biz-rasipuram-supermarket',
    businessName: 'Sri Venkateswara Supermarket',
    businessCategory: BusinessCategory.SUPERMARKET,
    isVerifiedEmployer: true,
    title: 'Supermarket Billing & Cashier Desk',
    description: 'Seeking a reliable cashier for the evening retail rush. Will operate barcode scanning machine, verify cart items, collect UPI/cash payments, and assist with inventory shelf count at closing.',
    responsibilities: [
      'Operate barcode POS billing machine with accuracy',
      'Collect UPI and cash payments and print receipts',
      'Assist evening customers with cart inquiries'
    ],
    qualifications: [
      'Basic computer literacy',
      'Honesty, precision, and friendly attitude'
    ],
    benefits: [
      'Overtime incentive bonuses',
      'Staff grocery discount (10%)'
    ],
    employmentType: EmploymentType.PART_TIME,
    workMode: WorkMode.ON_SITE,
    postingMode: 'QUICK',
    locationName: 'Bazaar Street',
    city: 'Rasipuram',
    district: 'Namakkal',
    state: 'Tamil Nadu',
    pincode: '637408',
    latitude: 11.4601,
    longitude: 78.1895,
    distanceKm: 1.2,
    salaryMin: 400,
    salaryMax: 450,
    currency: '₹',
    payFrequency: PayFrequency.DAILY,
    isNegotiable: true,
    workTiming: '4:30 PM – 9:30 PM',
    workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    vacancies: 1,
    minExperienceYears: 0,
    minAgeRequired: 18,
    requiredSkills: ['POS Billing', 'Cash Handling', 'Computer Basics'],
    status: 'ACTIVE',
    postedAt: '2026-11-10T14:30:00Z',
    applicantCount: 3,
    matchScore: 91,
    matchReasons: [
      'Fits your evening schedule',
      'Only 1.2 km away from town center',
      'Daily pay meets criteria'
    ]
  },
  {
    id: 'job-frontend-engineer',
    businessId: 'biz-chennai-tech',
    businessName: 'Nexus Digital Cloud Solutions',
    businessCategory: BusinessCategory.IT_COMPANY,
    isVerifiedEmployer: true,
    title: 'Senior React Native / Mobile Architect',
    description: 'We are expanding our product engineering team to build enterprise mobile platforms. You will architect cross-platform mobile apps using React Native, Expo Router, TypeScript, and real-time WebSockets.',
    responsibilities: [
      'Design clean, scalable architecture with Expo and TypeScript',
      'Integrate REST/GraphQL APIs and PostGIS geolocation services',
      'Optimize 60 FPS UI performance and micro-interactions'
    ],
    qualifications: [
      'B.E / B.Tech or equivalent degree',
      '2+ years experience in React Native and TypeScript',
      'Strong knowledge of state management and offline synchronization'
    ],
    benefits: [
      'Comprehensive health insurance (₹5 Lakhs)',
      'Hybrid work flexibility (2 days office, 3 days WFH)',
      'Annual learning allowance and MacBook Pro'
    ],
    employmentType: EmploymentType.FULL_TIME,
    workMode: WorkMode.HYBRID,
    postingMode: 'ADVANCED',
    locationName: 'OMR Tech Corridor',
    city: 'Chennai',
    district: 'Chennai',
    state: 'Tamil Nadu',
    pincode: '600096',
    latitude: 12.9830,
    longitude: 80.2458,
    distanceKm: 310,
    salaryMin: 750000,
    salaryMax: 1200000,
    currency: '₹',
    payFrequency: PayFrequency.ANNUAL_CTC,
    isNegotiable: true,
    workTiming: '9:30 AM – 6:30 PM',
    workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    vacancies: 3,
    minExperienceYears: 2,
    minAgeRequired: 21,
    requiredSkills: ['React Native', 'TypeScript', 'Expo', 'REST APIs', 'State Management'],
    preferredSkills: ['PostGIS', 'WebSockets', 'Tailwind/UI Design'],
    status: 'ACTIVE',
    postedAt: '2026-11-08T09:00:00Z',
    applicantCount: 18,
    matchScore: 88,
    matchReasons: [
      'Strong match for TypeScript & React Native skills',
      'Annual CTC aligns with senior software market standards',
      'Hybrid work arrangement'
    ]
  },
  {
    id: 'job-delivery-rider',
    businessId: 'biz-salem-delivery',
    businessName: 'Express Route Logistics',
    businessCategory: BusinessCategory.DELIVERY,
    isVerifiedEmployer: true,
    title: 'E-Commerce Delivery Associate (Bike/EV)',
    description: 'Deliver e-commerce parcels in designated postal clusters. Flexible shift options with fuel allowance and per-parcel completion incentives.',
    responsibilities: [
      'Safely deliver 30-45 parcels per day in assigned area',
      'Collect customer digital signatures and OTP confirmations'
    ],
    qualifications: [
      'Valid driving license and two-wheeler',
      'Familiarity with local street routes'
    ],
    benefits: [
      'Daily fuel allowance ₹150',
      'Performance delivery incentives'
    ],
    employmentType: EmploymentType.PART_TIME,
    workMode: WorkMode.ON_SITE,
    postingMode: 'QUICK',
    locationName: 'Junction Road',
    city: 'Salem',
    district: 'Salem',
    state: 'Tamil Nadu',
    pincode: '636005',
    latitude: 11.6643,
    longitude: 78.1460,
    distanceKm: 24,
    salaryMin: 550,
    salaryMax: 700,
    currency: '₹',
    payFrequency: PayFrequency.DAILY,
    isNegotiable: false,
    workTiming: 'Flexible (Morning or Evening)',
    workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    vacancies: 5,
    minExperienceYears: 0,
    minAgeRequired: 18,
    requiredSkills: ['Navigation', 'Driving', 'Smartphone Usage'],
    status: 'ACTIVE',
    postedAt: '2026-11-11T11:00:00Z',
    applicantCount: 9,
    matchScore: 78,
    matchReasons: [
      'High daily compensation',
      'Flexible shifts'
    ]
  }
];

export const INITIAL_APPLICATIONS: Application[] = [
  {
    id: 'app-001',
    jobId: 'job-tea-shop-assistant',
    workerId: 'worker-karthik',
    businessId: 'biz-rasipuram-tea',
    status: 'SHORTLISTED' as any,
    jobTitle: 'Tea Shop Assistant & Evening Service',
    companyName: 'Murugan Tea Stall & Evening Snacks',
    workerName: 'Karthik S',
    workerSkills: ['Customer Greeting', 'Counter Service', 'Basic Math'],
    matchScore: 96,
    coverNote: 'I am a 3rd year college student living in Rasipuram. Available every evening from 5 PM to 10 PM. Ready to start immediately.',
    appliedAt: '2026-11-13T16:20:00Z',
    events: [
      { id: 'ev-1', status: 'APPLIED' as any, timestamp: '2026-11-13T16:20:00Z', note: 'Application submitted successfully' },
      { id: 'ev-2', status: 'VIEWED' as any, timestamp: '2026-11-13T17:05:00Z', note: 'Employer opened your profile' },
      { id: 'ev-3', status: 'SHORTLISTED' as any, timestamp: '2026-11-13T18:15:00Z', note: 'Shortlisted for in-person meeting' }
    ]
  }
];

export const INITIAL_INTERVIEWS: Interview[] = [
  {
    id: 'int-001',
    applicationId: 'app-001',
    jobId: 'job-tea-shop-assistant',
    workerId: 'worker-karthik',
    businessId: 'biz-rasipuram-tea',
    title: 'Evening Counter Walk-In Discussion',
    scheduledAt: '2026-11-15T17:30:00Z',
    mode: 'IN_PERSON',
    locationOrMeetingLink: 'Murugan Tea Stall, Old Bus Stand Road, Rasipuram',
    notes: 'Please bring college ID card or Aadhaar card for quick verification.',
    status: 'SCHEDULED' as any,
    createdAt: '2026-11-13T18:30:00Z'
  }
];

export const INITIAL_MESSAGES: Message[] = [
  {
    id: 'msg-001',
    conversationId: 'conv-001',
    senderId: 'user-arun-tea',
    receiverId: 'worker-karthik',
    senderRole: UserRoleType.OWNER,
    content: 'Vanakkam Karthik, your evening hours match our shop timing. Can you meet us tomorrow at 5:30 PM at the shop?',
    jobId: 'job-tea-shop-assistant',
    read: true,
    createdAt: '2026-11-13T18:35:00Z'
  },
  {
    id: 'msg-002',
    conversationId: 'conv-001',
    senderId: 'worker-karthik',
    receiverId: 'user-arun-tea',
    senderRole: UserRoleType.WORKER,
    content: 'Vanakkam sir, yes! I will be there tomorrow at 5:30 PM after my college classes.',
    jobId: 'job-tea-shop-assistant',
    read: true,
    createdAt: '2026-11-13T18:40:00Z'
  }
];
