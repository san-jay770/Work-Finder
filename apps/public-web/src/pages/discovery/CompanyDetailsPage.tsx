import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  Award,
  Briefcase,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Clock,
  ExternalLink,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { TopHeader } from '../../components/navigation/TopHeader';
import { BottomNavigation } from '../../components/navigation/BottomNavigation';
import { JobDiscoveryCard } from '../../components/discovery/JobDiscoveryCard';
import { useJob } from '../../context/JobContext';
import { useOwnerRegistration } from '../../context/OwnerRegistrationContext';
import { useAuth } from '../../context/AuthContext';
import { businessesApi } from '../../services/api';
import { resolveCompanyViewData } from '../../services/companyProfileService';

export const CompanyDetailsPage: React.FC = () => {
  const { companyId = '' } = useParams<{ companyId: string }>();
  const navigate = useNavigate();
  const { allJobs } = useJob();
  const { savedBusinessProfile } = useOwnerRegistration();
  const { user } = useAuth();

  const [remoteBusiness, setRemoteBusiness] = useState<any | null>(null);
  const [logoLoadError, setLogoLoadError] = useState(false);
  const [detailsExpanded, setDetailsExpanded] = useState(false);

  // Attempt fetching live backend business record when UUID / backend ID is used
  useEffect(() => {
    let active = true;
    setRemoteBusiness(null);
    setLogoLoadError(false);

    if (!companyId || companyId === 'owner-current') return;

    businessesApi
      .getBusinessById(companyId)
      .then((data) => {
        if (active && data && data.businessName) {
          setRemoteBusiness(data);
        }
      })
      .catch(() => {
        // Backend offline or local-only ID: handled seamlessly by local registry / job records
      });

    return () => {
      active = false;
    };
  }, [companyId]);

  const company = useMemo(
    () =>
      resolveCompanyViewData({
        companyId,
        allJobs,
        currentOwnerProfile: savedBusinessProfile,
        remoteBusiness,
      }),
    [companyId, allJobs, savedBusinessProfile, remoteBusiness]
  );

  if (!company) {
    return (
      <ResponsiveContainer>
        <TopHeader showRoleBadge subtitle="Company Profile" />
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-[#F7FAF8]">
          <div className="w-14 h-14 rounded-2xl bg-white border border-[#E1EAE5] flex items-center justify-center text-[#718078] mb-3">
            <AlertCircle className="w-7 h-7" />
          </div>
          <h1 className="text-base sm:text-lg font-black text-[#17231D]">Company Not Found</h1>
          <p className="text-xs sm:text-sm text-[#718078] mt-1 mb-5 max-w-sm">
            The requested company profile is unavailable or has been removed.
          </p>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-4 py-2.5 bg-[#008C52] hover:bg-[#006B40] text-white rounded-xl text-xs font-bold transition"
          >
            Go Back
          </button>
        </div>
        <BottomNavigation role={user?.role === 'owner' ? 'owner' : 'worker'} />
      </ResponsiveContainer>
    );
  }

  const showUploadedLogo = Boolean(company.logoImageUrl && !logoLoadError);
  const longDescriptionThreshold = 550;
  const hasLongDescription =
    Boolean(company.description) && company.description!.length > longDescriptionThreshold;

  return (
    <ResponsiveContainer>
      <TopHeader showRoleBadge subtitle="Company Profile" />

      <main className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 sm:space-y-5">
        {/* Breadcrumb Back Action */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#E1EAE5] text-xs font-bold text-[#17231D] hover:bg-[#F7FAF8] transition"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
          {company.category && (
            <span className="text-[11px] font-semibold text-[#718078] bg-white px-3 py-1 rounded-full border border-[#E1EAE5] truncate max-w-[220px]">
              {company.category}
            </span>
          )}
        </div>

        {/* HERO CARD: A. Company Image/Logo, B. Company Name, C. Total Active Vacancies */}
        <section className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E1EAE5] shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              {/* A. Company Image / Logo */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] flex items-center justify-center overflow-hidden shrink-0 shadow-2xs">
                {showUploadedLogo ? (
                  <img
                    src={company.logoImageUrl!}
                    alt={`${company.name} logo`}
                    onError={() => setLogoLoadError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Building2 className="w-8 h-8 sm:w-9 sm:h-9 text-[#718078]" aria-hidden="true" />
                )}
              </div>

              {/* B. Company Name */}
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-lg sm:text-2xl font-black text-[#17231D] tracking-tight break-words">
                    {company.name}
                  </h1>
                  {company.verified && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#008C52] bg-[#E7F6EE] px-2.5 py-0.5 rounded-full border border-[#13A66A]/25 shrink-0">
                      <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Verified</span>
                    </span>
                  )}
                </div>
                {(company.businessType || company.category) && (
                  <p className="text-xs sm:text-sm text-[#718078] font-medium">
                    {[company.businessType, company.category].filter(Boolean).join(' • ')}
                  </p>
                )}
              </div>
            </div>

            {/* C. Total Active Vacancies */}
            <div className="p-3.5 sm:px-5 sm:py-3 rounded-2xl bg-[#F1FAF5] border border-[#13A66A]/25 flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#006B40]">
                <Briefcase className="w-3.5 h-3.5 text-[#008C52]" aria-hidden="true" />
                <span>Active Vacancies</span>
              </div>
              <div className="text-right">
                <span className="text-xl sm:text-2xl font-black text-[#008C52] tabular-nums">
                  {company.totalActiveVacancies}
                </span>
                <span className="text-[11px] text-[#718078] block font-medium">
                  {company.activeJobs.length} active job{company.activeJobs.length === 1 ? '' : 's'}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* D. Company Details */}
        <section className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E1EAE5] shadow-xs space-y-2.5">
          <h2 className="text-sm sm:text-base font-black text-[#17231D]">Company Details</h2>
          {company.description ? (
            <div className="space-y-2">
              <p className="text-xs sm:text-sm text-[#4B5851] leading-relaxed whitespace-pre-line break-words">
                {hasLongDescription && !detailsExpanded
                  ? `${company.description.slice(0, longDescriptionThreshold)}...`
                  : company.description}
              </p>
              {hasLongDescription && (
                <button
                  type="button"
                  onClick={() => setDetailsExpanded((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#008C52] hover:underline"
                >
                  <span>{detailsExpanded ? 'Show less' : 'Read full details'}</span>
                  {detailsExpanded ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              )}
            </div>
          ) : (
            <p className="text-xs sm:text-sm text-[#718078] italic">Not Provided</p>
          )}
        </section>

        {/* E. Company Website (Immediately after Company Details) */}
        <section className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E1EAE5] shadow-xs space-y-2">
          <h2 className="text-sm sm:text-base font-black text-[#17231D] flex items-center gap-2">
            <Globe className="w-4 h-4 text-[#008C52]" aria-hidden="true" />
            <span>Company Website</span>
          </h2>
          {company.website ? (
            <a
              href={company.website.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#008C52] hover:text-[#006B40] hover:underline break-all"
            >
              <span>{company.website.display}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          ) : (
            <p className="text-xs sm:text-sm text-[#718078] font-medium">Not Provided</p>
          )}
        </section>

        {/* F. Contact Number, G. Email ID, H. Company Location / Address */}
        <section className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E1EAE5] shadow-xs space-y-4">
          <h2 className="text-sm sm:text-base font-black text-[#17231D]">
            Contact &amp; Location Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* F. Contact Number */}
            <div className="p-4 rounded-2xl bg-[#F8FBF9] border border-[#E1EAE5] space-y-1.5 min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#718078] flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#008C52]" aria-hidden="true" />
                <span>Contact Number</span>
              </div>
              {company.contactPhone ? (
                <a
                  href={company.contactPhone.href}
                  className="text-xs sm:text-sm font-bold text-[#008C52] hover:underline inline-block break-all"
                >
                  {company.contactPhone.display}
                </a>
              ) : (
                <p className="text-xs sm:text-sm text-[#718078] font-medium">Not Provided</p>
              )}
            </div>

            {/* G. Email ID */}
            <div className="p-4 rounded-2xl bg-[#F8FBF9] border border-[#E1EAE5] space-y-1.5 min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#718078] flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#008C52]" aria-hidden="true" />
                <span>Email ID</span>
              </div>
              {company.email ? (
                <a
                  href={company.email.href}
                  className="text-xs sm:text-sm font-bold text-[#008C52] hover:underline inline-block break-all"
                >
                  {company.email.display}
                </a>
              ) : (
                <p className="text-xs sm:text-sm text-[#718078] font-medium">Not Provided</p>
              )}
            </div>
          </div>

          {/* H. Company Location / Address */}
          <div className="p-4 rounded-2xl bg-[#F8FBF9] border border-[#E1EAE5] space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#718078] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#008C52]" aria-hidden="true" />
              <span>Company Location / Address</span>
            </div>
            {company.address ? (
              <p className="text-xs sm:text-sm font-semibold text-[#17231D] leading-relaxed break-words">
                {company.address}
              </p>
            ) : (
              <p className="text-xs sm:text-sm text-[#718078] font-medium">Not Provided</p>
            )}
          </div>
        </section>

        {/* I. Company Skills, Qualifications & Experience Requirements */}
        <section className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E1EAE5] shadow-xs space-y-4">
          <h2 className="text-sm sm:text-base font-black text-[#17231D]">
            Skills, Qualifications &amp; Experience Requirements
          </h2>

          <div className="space-y-4">
            {/* Skills */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#718078] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#008C52]" aria-hidden="true" />
                <span>Required Skills</span>
              </h3>
              {company.skills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {company.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full text-xs font-semibold bg-[#E7F6EE] text-[#006B40] border border-[#13A66A]/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-xs sm:text-sm text-[#718078] font-medium">Not Provided</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-[#E1EAE5]">
              {/* Qualifications */}
              <div className="space-y-2 min-w-0">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#718078] flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-[#008C52]" aria-hidden="true" />
                  <span>Qualifications</span>
                </h3>
                {company.qualifications.length > 0 ? (
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#17231D] font-medium">
                    {company.qualifications.map((qual) => (
                      <li key={qual} className="flex items-start gap-2">
                        <Award className="w-3.5 h-3.5 text-[#008C52] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{qual}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs sm:text-sm text-[#718078] font-medium">Not Provided</p>
                )}
              </div>

              {/* Experience Requirements */}
              <div className="space-y-2 min-w-0">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#718078] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#008C52]" aria-hidden="true" />
                  <span>Experience Requirements</span>
                </h3>
                {company.experienceRequirements.length > 0 ? (
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#17231D] font-medium">
                    {company.experienceRequirements.map((exp) => (
                      <li key={exp} className="flex items-start gap-2">
                        <Briefcase className="w-3.5 h-3.5 text-[#008C52] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{exp}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs sm:text-sm text-[#718078] font-medium">Not Provided</p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Active Job Openings at this Company */}
        <section className="space-y-3 pb-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm sm:text-base font-black text-[#17231D]">
              Active Openings ({company.activeJobs.length})
            </h2>
            <span className="text-xs text-[#718078] font-medium">
              {company.totalActiveVacancies} total vacanc{company.totalActiveVacancies === 1 ? 'y' : 'ies'}
            </span>
          </div>

          {company.activeJobs.length === 0 ? (
            <div className="p-6 rounded-2xl bg-white border border-[#E1EAE5] text-center text-xs sm:text-sm text-[#718078]">
              No active vacancies listed by this company right now.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {company.activeJobs.map((job) => (
                <JobDiscoveryCard key={job.id} job={job} />
              ))}
            </div>
          )}
        </section>
      </main>

      <BottomNavigation role={user?.role === 'owner' ? 'owner' : 'worker'} />
    </ResponsiveContainer>
  );
};
