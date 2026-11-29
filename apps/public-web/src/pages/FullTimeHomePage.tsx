import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  MapPin,
  Sparkles,
  Navigation,
  Clock,
  Briefcase,
  ChevronRight,
  Filter,
} from 'lucide-react';
import { ResponsiveContainer } from '../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../components/common/DevicePreviewToggle';
import { TopHeader } from '../components/navigation/TopHeader';
import { BottomNavigation } from '../components/navigation/BottomNavigation';
import { JobCard } from '../components/jobs/JobCard';
import { CompanyCard } from '../components/jobs/CompanyCard';
import { JobDetailsModal } from '../components/jobs/JobDetailsModal';
import { LocationModal } from '../components/navigation/LocationModal';
import { NotificationPanel } from '../components/navigation/NotificationPanel';
import { NearbyMapModal } from '../components/navigation/NearbyMapModal';
import { AIRecommendedJobsSection } from '../components/ai/AIRecommendedJobsSection';
import { FULL_TIME_COMPANIES } from '../data/fullTimeJobs';
import { useApp } from '../context/AppContext';
import { useRegistration } from '../context/RegistrationContext';
import { useJob } from '../context/JobContext';
import { useHiring } from '../context/HiringContext';
import { useChat } from '../context/ChatContext';
import { Edit3, Calendar, MessageSquare } from 'lucide-react';

export const FullTimeHomePage: React.FC = () => {
  const navigate = useNavigate();
  const { setActiveModalJob, showToast } = useApp();
  const { savedProfile } = useRegistration();
  const { publishedFullTimeJobs, publishedPartTimeJobs } = useJob();
  const { getInterviewsForWorker } = useHiring();
  const { getUnreadMessagesCount } = useChat();

  const workerInterviews = getInterviewsForWorker();
  const upcomingInterview = workerInterviews.find(
    (i) => i.status !== 'COMPLETED' && i.status !== 'CANCELLED' && i.status !== 'DECLINED'
  );
  const unreadMsgCount = getUnreadMessagesCount('worker');

  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'recommended' | 'nearby' | 'part-time' | 'full-time'>('recommended');

  const workerName = savedProfile?.personalDetails.fullName || 'Sanjay';
  const targetRole = savedProfile?.fullTimeProfessionalDetails?.preferredRole || 'Software Developer';
  const targetSkills = savedProfile?.fullTimeProfessionalDetails?.skills || [];

  const allJobs = [...publishedFullTimeJobs, ...publishedPartTimeJobs];

  const filteredJobs = allJobs.filter((job) => {
    const matchesSearch =
      searchTerm === '' ||
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.business.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (job.skills && job.skills.some((s: string) => s.toLowerCase().includes(searchTerm.toLowerCase())));

    if (activeTab === 'part-time') return matchesSearch && job.jobType === 'Part-Time';
    if (activeTab === 'full-time') return matchesSearch && job.jobType === 'Full-Time';
    if (activeTab === 'nearby') return matchesSearch && (job.distance?.includes('km') || job.location.includes('Coimbatore'));
    return matchesSearch;
  });

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        {/* Top Header */}
        <TopHeader showLocation showRoleBadge />

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto pb-6">
          <div className="p-4 sm:p-5 space-y-5">
            {/* Registered Worker Profile Header */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#008C52] text-white flex items-center justify-center font-bold text-xs">
                  {workerName.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#17231D]">
                    Welcome back, {workerName}!
                  </h4>
                  <p className="text-[11px] text-[#718078] flex items-center gap-1">
                    <span>{targetRole}</span>
                    {targetSkills.length > 0 && (
                      <span className="text-[#008C52] font-semibold">• {targetSkills.slice(0, 2).join(', ')}</span>
                    )}
                  </p>
                </div>
              </div>

              <button
                onClick={() => navigate('/worker/register/review')}
                className="text-[11px] font-bold text-[#008C52] bg-[#E7F6EE] px-2.5 py-1 rounded-lg hover:bg-[#D1EFE0] transition flex items-center gap-1"
              >
                <Edit3 className="w-3 h-3" /> Profile
              </button>
            </div>

            {/* Upcoming Interview Alert Banner */}
            {upcomingInterview && (
              <div className="p-3 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-teal-700 shrink-0" />
                  <div>
                    <span className="font-bold text-teal-950 block">
                      Interview Scheduled: {upcomingInterview.scheduledDate} at {upcomingInterview.startTime}
                    </span>
                    <p className="text-[11px] text-teal-800">
                      {upcomingInterview.businessName} • {upcomingInterview.jobTitle}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => navigate('/worker/interviews')}
                  className="text-xs font-bold text-teal-800 hover:underline shrink-0"
                >
                  View Details →
                </button>
              </div>
            )}

            {/* Search Input Bar */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    navigate(`/worker/search?q=${encodeURIComponent(searchTerm)}`);
                  }
                }}
                placeholder="Search jobs, companies, or skills..."
                className="w-full h-11 pl-10 pr-10 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] focus:bg-white focus:border-[#008C52] focus:ring-1 focus:ring-[#008C52] outline-none transition"
              />
              <button
                onClick={() => navigate('/worker/search/filters')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#718078] hover:text-[#008C52]"
                title="Open Advanced Filters"
              >
                <Filter className="w-4 h-4" />
              </button>
            </div>

            {/* Green Hero Banner matching Reference Image Screen 7 */}
            <div className="rounded-2xl bg-gradient-to-r from-[#008C52] to-[#006B40] text-white p-5 shadow-sm relative overflow-hidden flex items-center justify-between">
              {/* Decorative shapes */}
              <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/10 pointer-events-none" />
              <div className="absolute right-12 top-2 w-16 h-16 rounded-full bg-[#13A66A]/20 pointer-events-none" />

              <div className="relative z-10 max-w-[220px] sm:max-w-xs space-y-1.5">
                <h2 className="text-base sm:text-lg font-black tracking-tight leading-snug">
                  Your next opportunity is here!
                </h2>
                <p className="text-[11px] text-[#E7F6EE] leading-relaxed">
                  Explore jobs that match your skills, experience and goals.
                </p>
                <button
                  onClick={() => setActiveTab('recommended')}
                  className="mt-2 text-[11px] font-bold px-3 py-1 bg-white text-[#006B40] rounded-lg shadow-xs hover:bg-[#F1FAF5] transition"
                >
                  Explore Top Matches
                </button>
              </div>

              {/* Graphic character badge */}
              <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/15 backdrop-blur-xs flex items-center justify-center text-3xl shadow-inner border border-white/20">
                👨‍💻
              </div>
            </div>

            {/* 4 Quick Category Tabs matching Reference Image */}
            <div className="grid grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('recommended')}
                className={`py-2 px-1 rounded-xl text-center border text-[11px] font-bold transition flex flex-col items-center justify-center gap-1 ${
                  activeTab === 'recommended'
                    ? 'border-[#008C52] bg-[#E7F6EE] text-[#006B40]'
                    : 'border-[#E1EAE5] bg-white text-[#718078] hover:border-[#13A66A]/40'
                }`}
              >
                <Sparkles className="w-4 h-4 text-[#008C52]" />
                <span>Recommended</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/worker/nearby')}
                className={`py-2 px-1 rounded-xl text-center border text-[11px] font-bold transition flex flex-col items-center justify-center gap-1 ${
                  activeTab === 'nearby'
                    ? 'border-[#008C52] bg-[#E7F6EE] text-[#006B40]'
                    : 'border-[#E1EAE5] bg-white text-[#718078] hover:border-[#13A66A]/40'
                }`}
              >
                <Navigation className="w-4 h-4 text-[#008C52]" />
                <span>Nearby</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('part-time');
                  navigate('/home/worker/part-time');
                }}
                className={`py-2 px-1 rounded-xl text-center border text-[11px] font-bold transition flex flex-col items-center justify-center gap-1 ${
                  activeTab === 'part-time'
                    ? 'border-[#008C52] bg-[#E7F6EE] text-[#006B40]'
                    : 'border-[#E1EAE5] bg-white text-[#718078] hover:border-[#13A66A]/40'
                }`}
              >
                <Clock className="w-4 h-4 text-[#008C52]" />
                <span>Part-Time</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('full-time')}
                className={`py-2 px-1 rounded-xl text-center border text-[11px] font-bold transition flex flex-col items-center justify-center gap-1 ${
                  activeTab === 'full-time'
                    ? 'border-[#008C52] bg-[#E7F6EE] text-[#006B40]'
                    : 'border-[#E1EAE5] bg-white text-[#718078] hover:border-[#13A66A]/40'
                }`}
              >
                <Briefcase className="w-4 h-4 text-[#008C52]" />
                <span>Full-Time</span>
              </button>
            </div>

            {/* AI Recommended Jobs Section */}
            <AIRecommendedJobsSection employmentType="Full-Time" maxJobs={3} />

            {/* Featured Jobs Section Header */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-black text-[#17231D] tracking-tight">
                  Featured Jobs
                </h3>
                <button
                  onClick={() => navigate('/worker/search')}
                  className="text-xs font-bold text-[#008C52] hover:text-[#006B40] flex items-center gap-0.5"
                >
                  View All <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Job Cards */}
              <div className="space-y-3">
                {filteredJobs.slice(0, 4).map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    onPress={() => navigate(`/worker/jobs/${job.id}`)}
                  />
                ))}
              </div>
            </div>

            {/* Top Hiring Companies Section */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-black text-[#17231D] tracking-tight">
                  Top Employers & Companies
                </h3>
                <span className="text-xs font-semibold text-[#718078]">Verified</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FULL_TIME_COMPANIES.slice(0, 2).map((comp) => (
                  <CompanyCard key={comp.id} company={comp} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Modals */}
        <JobDetailsModal />
        <LocationModal />
        <NotificationPanel />
        <NearbyMapModal />

        {/* Bottom Navigation */}
        <BottomNavigation role="worker" />
      </ResponsiveContainer>
    </>
  );
};
