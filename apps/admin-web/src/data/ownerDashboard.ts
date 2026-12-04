import { Applicant, PostedJobStat, HiringActivityItem } from '../types';

export const OWNER_STATISTICS = {
  activeJobs: 12,
  jobViews: 350,
  interestedWorkers: 48,
  totalApplicants: 28,
  applicants: 28,
  hiredCount: 5,
  hired: 5,
};

export const OWNER_DASHBOARD_STATS = OWNER_STATISTICS;

export const OWNER_POSTED_JOBS: PostedJobStat[] = [
  {
    id: 'op-1',
    title: 'Restaurant Staff',
    type: 'Part-Time',
    location: 'Rasipuram',
    salary: '₹450 / Day',
    status: 'Active',
    views: 120,
    interested: 18,
    applicants: 12,
    vacancies: 2,
  },
  {
    id: 'op-2',
    title: 'Cashier & POS Counter',
    type: 'Full-Time',
    location: 'Rasipuram',
    salary: '₹12,000 / Month',
    status: 'Active',
    views: 90,
    interested: 12,
    applicants: 8,
    vacancies: 1,
  },
  {
    id: 'op-3',
    title: 'Evening Kitchen Assistant',
    type: 'Part-Time',
    location: 'Rasipuram',
    salary: '₹400 / Day',
    status: 'Active',
    views: 140,
    interested: 18,
    applicants: 8,
    vacancies: 3,
  },
];

export const OWNER_APPLICANTS: Applicant[] = [
  {
    id: 'app-1',
    name: 'Kavya S',
    avatar: 'KS',
    avatarBg: 'bg-emerald-600',
    qualification: 'B.Sc Hotel Management',
    experience: '1 Year Experience',
    appliedJob: 'Restaurant Staff',
    appliedDate: 'Applied 2h ago',
    phone: '+91 98421 11029',
    email: 'kavya.s@example.com',
    shortlisted: true,
    status: 'Shortlisted',
  },
  {
    id: 'app-2',
    name: 'Rohit Kumar',
    avatar: 'RK',
    avatarBg: 'bg-blue-600',
    qualification: 'B.Com General',
    experience: 'Fresher (College Student)',
    appliedJob: 'Cashier & POS Counter',
    appliedDate: 'Applied 4h ago',
    phone: '+91 97890 44321',
    email: 'rohit.kumar@example.com',
    shortlisted: false,
    status: 'Pending',
  },
  {
    id: 'app-3',
    name: 'Priya S',
    avatar: 'PS',
    avatarBg: 'bg-purple-600',
    qualification: 'B.E Computer Science',
    experience: '2 Years Experience',
    appliedJob: 'Restaurant Staff',
    appliedDate: 'Applied 6h ago',
    phone: '+91 94432 87654',
    email: 'priya.s@example.com',
    shortlisted: true,
    status: 'Shortlisted',
  },
  {
    id: 'app-4',
    name: 'Karthik R',
    avatar: 'KR',
    avatarBg: 'bg-amber-600',
    qualification: 'Diploma in Mech',
    experience: 'Fresher',
    appliedJob: 'Evening Kitchen Assistant',
    appliedDate: 'Applied 1d ago',
    phone: '+91 99441 55210',
    email: 'karthik.r@example.com',
    shortlisted: false,
    status: 'Pending',
  },
];

export const RECENT_APPLICANTS: Applicant[] = OWNER_APPLICANTS;

export const OWNER_ACTIVITIES: HiringActivityItem[] = [
  {
    id: 'act-1',
    text: 'New application received from Kavya S for Restaurant Staff',
    time: '2h ago',
    type: 'application',
  },
  {
    id: 'act-2',
    text: 'Candidate Rohit Kumar marked interest in Cashier position',
    time: '3h ago',
    type: 'interest',
  },
  {
    id: 'act-3',
    text: 'Priya S was shortlisted for in-person briefing',
    time: '5h ago',
    type: 'shortlist',
  },
  {
    id: 'act-4',
    text: 'Interview scheduled with candidate Arun M for Kitchen Assistant',
    time: '1d ago',
    type: 'interview',
  },
  {
    id: 'act-5',
    text: 'Job "Evening Kitchen Assistant" reaching scheduled expiry in 4 days',
    time: '1d ago',
    type: 'expiry',
  },
];

export const BUSINESS_INSIGHTS = [
  { label: 'Best Performing Job', value: 'Restaurant Staff (12 Applicants)' },
  { label: 'Most Viewed Role', value: 'Evening Kitchen Assistant (140 Views)' },
  { label: 'Unfilled Vacancies', value: '6 Open Positions across 3 Listings' },
  { label: 'Hiring Conversion Rate', value: '17.8% (Above regional benchmark)' },
];
