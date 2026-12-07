import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Eye,
  Edit,
  Copy,
  PauseCircle,
  PlayCircle,
  CheckCircle2,
  XCircle,
  Trash2,
  Users,
  Briefcase,
  AlertCircle,
  ChevronRight,
  ShieldCheck,
  Zap,
  Sparkles,
  Building2,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../../components/common/DevicePreviewToggle';
import { BottomNavigation } from '../../components/navigation/BottomNavigation';
import { useJob } from '../../context/JobContext';
import { useOwnerRegistration } from '../../context/OwnerRegistrationContext';
import { useApp } from '../../context/AppContext';
import { PublicationStatus, JobPost } from '../../types';

type FilterTab = 'ALL' | 'ACTIVE' | 'DRAFT' | 'PENDING' | 'PAUSED' | 'FILLED' | 'EXPIRED' | 'CLOSED';

export const OwnerMyJobsPage: React.FC = () => {
  const navigate = useNavigate();
  const { allJobs, updateJobStatus, duplicateJob, deleteJob } = useJob();
  const { verification } = useOwnerRegistration();
  const { showToast } = useApp();

  const [activeTab, setActiveTab] = useState<FilterTab>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMenuJobId, setActiveMenuJobId] = useState<string | null>(null);

  const verificationStatus = verification.status || 'NOT_SUBMITTED';

  // Filter jobs
  const filteredJobs = allJobs.filter((job: JobPost) => {
    // Tab filter
    if (activeTab === 'ACTIVE' && job.publicationStatus !== 'PUBLISHED') return false;
    if (activeTab === 'DRAFT' && job.publicationStatus !== 'DRAFT') return false;
    if (activeTab === 'PENDING' && job.publicationStatus !== 'PENDING_VERIFICATION') return false;
    if (activeTab === 'PAUSED' && job.publicationStatus !== 'PAUSED') return false;
    if (activeTab === 'FILLED' && job.publicationStatus !== 'FILLED') return false;
    if (activeTab === 'EXPIRED' && job.publicationStatus !== 'EXPIRED') return false;
    if (activeTab === 'CLOSED' && job.publicationStatus !== 'CLOSED') return false;

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = job.title?.toLowerCase().includes(q);
      const matchCategory = job.category?.toLowerCase().includes(q);
      const matchCity = job.city?.toLowerCase().includes(q);
      if (!matchTitle && !matchCategory && !matchCity) return false;
    }

    return true;
  });

  const getStatusBadge = (status: PublicationStatus) => {
    switch (status) {
      case 'PUBLISHED':
        return (
          <span className="text-[11px] font-bold text-[#008C52] bg-[#E7F6EE] px-2.5 py-0.5 rounded-full border border-[#13A66A]/20">
            Active / Live
          </span>
        );
      case 'DRAFT':
        return (
          <span className="text-[11px] font-bold text-gray-700 bg-gray-100 px-2.5 py-0.5 rounded-full">
            Draft
          </span>
        );
      case 'PENDING_VERIFICATION':
        return (
          <span className="text-[11px] font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full">
            Pending Verification
          </span>
        );
      case 'PAUSED':
        return (
          <span className="text-[11px] font-bold text-orange-700 bg-orange-100 px-2.5 py-0.5 rounded-full">
            Paused
          </span>
        );
      case 'FILLED':
        return (
          <span className="text-[11px] font-bold text-blue-700 bg-blue-100 px-2.5 py-0.5 rounded-full">
            Filled
          </span>
        );
      case 'CLOSED':
        return (
          <span className="text-[11px] font-bold text-red-700 bg-red-100 px-2.5 py-0.5 rounded-full">
            Closed
          </span>
        );
      case 'EXPIRED':
        return (
          <span className="text-[11px] font-bold text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full">
            Expired
          </span>
        );
      default:
        return null;
    }
  };

  const handleDuplicate = (jobId: string) => {
    const copy = duplicateJob(jobId);
    if (copy) {
      showToast('Job duplicated as Draft!');
      setActiveMenuJobId(null);
    }
  };

  const handleTogglePause = (job: JobPost) => {
    if (job.publicationStatus === 'PUBLISHED') {
      updateJobStatus(job.id, 'PAUSED');
      showToast('Job listing paused.');
    } else if (job.publicationStatus === 'PAUSED') {
      updateJobStatus(job.id, 'PUBLISHED');
      showToast('Job listing resumed to live.');
    }
    setActiveMenuJobId(null);
  };

  const handleCloseJob = (jobId: string) => {
    updateJobStatus(jobId, 'CLOSED');
    showToast('Job closed.');
    setActiveMenuJobId(null);
  };

  const handleDelete = (jobId: string) => {
    if (confirm('Are you sure you want to delete this job posting?')) {
      deleteJob(jobId);
      showToast('Job posting deleted.');
      setActiveMenuJobId(null);
    }
  };

  return (
    <ResponsiveContainer>
      <DevicePreviewToggle />

      <div className="flex-1 flex flex-col bg-[#F7FAF8]">
        {/* Sticky Top Header */}
        <div className="sticky top-0 z-30 bg-white border-b border-[#E1EAE5] px-4 py-3 flex items-center justify-between shadow-xs">
          <div>
            <h1 className="text-base font-black text-[#17231D]">My Job Postings</h1>
            <p className="text-xs text-[#718078]">
              {allJobs.length} total listing(s) managed
            </p>
          </div>

          <button
            onClick={() => navigate('/owner/jobs/create')}
            className="flex items-center gap-1.5 bg-[#008C52] text-white px-3 py-2 rounded-xl text-xs font-bold hover:bg-[#006B40] transition shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Post Job</span>
          </button>
        </div>

        {/* Verification Status Warning if not verified */}
        {verificationStatus !== 'VERIFIED' && (
          <div className="mx-4 mt-3 p-3 bg-amber-50 border border-amber-200 rounded-2xl flex items-center justify-between text-xs text-amber-900">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <div>
                <span className="font-bold">Verification Needed</span>
                <p className="text-[11px] text-amber-700">
                  Verify business to unlock instant live candidate broadcasting.
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate('/owner-registration/verification')}
              className="text-[11px] font-bold text-amber-900 underline shrink-0 ml-2"
            >
              Verify Now
            </button>
          </div>
        )}

        {/* Search Bar */}
        <div className="p-4 pb-2">
          <div className="relative">
            <Search className="w-4 h-4 text-[#718078] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by job title, category or city..."
              className="w-full pl-9 pr-4 py-2 bg-white rounded-xl border border-[#E1EAE5] text-xs font-medium text-[#17231D] focus:outline-none focus:border-[#008C52]"
            />
          </div>
        </div>

        {/* 8 Filter Tabs */}
        <div className="px-4 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar text-xs font-semibold">
          {[
            { id: 'ALL', label: 'All' },
            { id: 'ACTIVE', label: 'Active' },
            { id: 'DRAFT', label: 'Draft' },
            { id: 'PENDING', label: 'Pending Review' },
            { id: 'PAUSED', label: 'Paused' },
            { id: 'FILLED', label: 'Filled' },
            { id: 'CLOSED', label: 'Closed' },
          ].map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as FilterTab)}
                className={`px-3 py-1.5 rounded-full whitespace-nowrap transition ${
                  isSelected
                    ? 'bg-[#008C52] text-white shadow-xs font-bold'
                    : 'bg-white border border-[#E1EAE5] text-[#718078] hover:text-[#17231D]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Job Listings */}
        <div className="flex-1 p-4 pb-24 space-y-3 overflow-y-auto">
          {filteredJobs.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-3xl border border-[#E1EAE5] space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#F1FAF5] text-[#008C52] flex items-center justify-center mx-auto">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-[#17231D]">No Job Postings Found</h3>
              <p className="text-xs text-[#718078]">
                {searchQuery
                  ? 'No jobs match your search keywords.'
                  : 'You have not created any jobs in this category yet.'}
              </p>
              <button
                onClick={() => navigate('/owner/jobs/create')}
                className="mt-2 px-4 py-2 bg-[#008C52] text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Create New Job</span>
              </button>
            </div>
          ) : (
            filteredJobs.map((job: JobPost) => {
              const isMenuOpen = activeMenuJobId === job.id;
              const isQuick = job.postingMode === 'QUICK_HIRE';

              return (
                <div
                  key={job.id}
                  className="bg-white rounded-2xl p-4 border border-[#E1EAE5] shadow-xs relative space-y-3 hover:border-[#13A66A]/40 transition"
                >
                  {/* Top line: Tags & Status */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md inline-flex items-center gap-1 ${
                          isQuick
                            ? 'bg-[#E7F6EE] text-[#006B40]'
                            : 'bg-blue-50 text-blue-700'
                        }`}
                      >
                        {isQuick ? (
                          <>
                            <Zap className="w-3 h-3 shrink-0" aria-hidden="true" />
                            <span>Quick Hire</span>
                          </>
                        ) : (
                          <>
                            <Building2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                            <span>Advanced Hire</span>
                          </>
                        )}
                      </span>
                      <span className="text-[10px] text-[#718078] bg-gray-100 px-2 py-0.5 rounded-md">
                        {job.employmentType}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {getStatusBadge(job.publicationStatus)}

                      {/* Dropdown Menu Trigger */}
                      <button
                        onClick={() =>
                          setActiveMenuJobId(isMenuOpen ? null : job.id)
                        }
                        className="p-1 rounded-lg text-[#718078] hover:bg-gray-100"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Actions Dropdown */}
                  {isMenuOpen && (
                    <div className="absolute right-4 top-11 z-20 w-44 bg-white rounded-xl border border-[#E1EAE5] shadow-xl py-1 text-xs font-semibold animate-fadeIn">
                      <button
                        onClick={() => navigate(`/owner/jobs/preview/${job.id}`)}
                        className="w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-[#F7FAF8] text-[#17231D]"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#008C52]" />
                        <span>Preview Job</span>
                      </button>
                      <button
                        onClick={() =>
                          navigate(
                            isQuick ? '/owner/jobs/quick-hire' : '/owner/jobs/advanced-hire'
                          )
                        }
                        className="w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-[#F7FAF8] text-[#17231D]"
                      >
                        <Edit className="w-3.5 h-3.5 text-blue-600" />
                        <span>Edit Details</span>
                      </button>
                      <button
                        onClick={() => handleDuplicate(job.id)}
                        className="w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-[#F7FAF8] text-[#17231D]"
                      >
                        <Copy className="w-3.5 h-3.5 text-amber-600" />
                        <span>Duplicate Post</span>
                      </button>
                      {(job.publicationStatus === 'PUBLISHED' ||
                        job.publicationStatus === 'PAUSED') && (
                        <button
                          onClick={() => handleTogglePause(job)}
                          className="w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-[#F7FAF8] text-orange-600"
                        >
                          {job.publicationStatus === 'PUBLISHED' ? (
                            <>
                              <PauseCircle className="w-3.5 h-3.5" />
                              <span>Pause Listing</span>
                            </>
                          ) : (
                            <>
                              <PlayCircle className="w-3.5 h-3.5" />
                              <span>Resume Listing</span>
                            </>
                          )}
                        </button>
                      )}
                      {job.publicationStatus !== 'CLOSED' && (
                        <button
                          onClick={() => handleCloseJob(job.id)}
                          className="w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-[#F7FAF8] text-gray-700"
                        >
                          <XCircle className="w-3.5 h-3.5 text-gray-500" />
                          <span>Mark as Closed</span>
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(job.id)}
                        className="w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-red-50 text-red-600 border-t border-[#E1EAE5]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete Post</span>
                      </button>
                    </div>
                  )}

                  {/* Title & Info */}
                  <div>
                    <h2 className="text-sm font-black text-[#17231D] leading-snug">
                      {job.title}
                    </h2>
                    <div className="flex items-center gap-2 text-xs text-[#718078] mt-1">
                      <span>{job.city}</span>
                      <span>•</span>
                      <span>
                        {job.salaryType === 'FIXED'
                          ? `₹${job.salaryAmount} / ${job.paymentFrequency}`
                          : job.salaryType === 'RANGE'
                          ? `₹${job.salaryMin}–₹${job.salaryMax}`
                          : 'Negotiable'}
                      </span>
                      <span>•</span>
                      <span>{job.vacancies} open</span>
                    </div>
                  </div>

                  {/* Live Metrics Row */}
                  <div className="pt-2 border-t border-[#E1EAE5] grid grid-cols-2 sm:grid-cols-4 gap-2 text-center bg-[#F7FAF8] p-2.5 rounded-xl text-xs">
                    <div>
                      <div className="text-[10px] text-[#718078]">Views</div>
                      <div className="font-extrabold text-[#17231D]">
                        {job.analytics?.views || 0}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-[#718078]">Interested</div>
                      <div className="font-extrabold text-[#008C52]">
                        {job.analytics?.interested || 0}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-[#718078]">Applied</div>
                      <div className="font-extrabold text-blue-700">
                        {job.analytics?.applications || 0}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-[#718078]">Hired</div>
                      <div className="font-extrabold text-emerald-800">
                        {job.analytics?.hired || 0}
                      </div>
                    </div>
                  </div>

                  {/* AI Candidate Matching Action */}
                  <div className="pt-2 flex items-center justify-between">
                    <button
                      onClick={() => navigate(`/owner/jobs/${job.id}/candidates`)}
                      className="text-xs font-bold text-[#008C52] hover:text-[#006B40] flex items-center gap-1.5 bg-[#E7F6EE] hover:bg-[#d5eedf] px-3 py-1.5 rounded-xl transition shadow-2xs"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#008C52]" />
                      <span>Smart Matches ({job.analytics?.applications || 0})</span>
                    </button>
                    <button
                      onClick={() => navigate('/owner/ai-hiring-assistant')}
                      className="text-xs font-semibold text-[#718078] hover:text-[#008C52] flex items-center gap-0.5"
                    >
                      <span>AI Assistant</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Bottom Nav */}
        <BottomNavigation />
      </div>
    </ResponsiveContainer>
  );
};
