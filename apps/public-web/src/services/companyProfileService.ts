import { FULL_TIME_COMPANIES } from '../data/fullTimeJobs';
import { BusinessProfile, JobPost } from '../types';

export const BUSINESS_REGISTRY_KEY = 'jobnest_businesses_registry';

export interface SafeWebsiteLink {
  display: string;
  href: string;
}

export interface SafeContactPhone {
  display: string;
  href: string;
}

export interface SafeEmailLink {
  display: string;
  href: string;
}

export interface CompanyViewData {
  id: string;
  ownerUserId?: string;
  logoImageUrl: string | null;
  name: string;
  verified: boolean;
  businessType?: string;
  category?: string;
  activeJobs: JobPost[];
  totalActiveVacancies: number;
  description: string | null;
  website: SafeWebsiteLink | null;
  contactPhone: SafeContactPhone | null;
  email: SafeEmailLink | null;
  address: string | null;
  skills: string[];
  qualifications: string[];
  experienceRequirements: string[];
  employeeCount?: string;
  establishedYear?: string;
}

/**
 * Checks whether a stored logo string is an actual uploaded image URL or Data URL
 * rather than 2-letter text initials.
 */
export function isUploadedImageUrl(value?: string | null): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  return (
    /^https?:\/\//i.test(trimmed) ||
    /^data:image\/[a-z0-9.+-]+;base64,/i.test(trimmed) ||
    /^\//.test(trimmed)
  );
}

/**
 * Validates and normalizes an owner-submitted website URL safely.
 * Rejects javascript:, data:, or malformed strings.
 */
export function sanitizeWebsiteUrl(raw?: string | null): SafeWebsiteLink | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || /\s/.test(trimmed)) return null;

  const lower = trimmed.toLowerCase();
  if (lower.startsWith('javascript:') || lower.startsWith('data:') || lower.startsWith('vbscript:')) {
    return null;
  }

  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    if (!parsed.hostname || !parsed.hostname.includes('.')) {
      return null;
    }
    return {
      display: trimmed,
      href: parsed.toString(),
    };
  } catch {
    return null;
  }
}

export function sanitizeTelLink(raw?: string | null): SafeContactPhone | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const digits = trimmed.replace(/[^\d+]/g, '');
  if (digits.replace(/\D/g, '').length < 7) return null;
  return {
    display: trimmed,
    href: `tel:${digits}`,
  };
}

export function sanitizeEmailLink(raw?: string | null): SafeEmailLink | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return null;
  return {
    display: trimmed,
    href: `mailto:${trimmed}`,
  };
}

export function getBusinessRegistry(): Record<string, BusinessProfile> {
  try {
    const raw = localStorage.getItem(BUSINESS_REGISTRY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return parsed;
      }
    }
  } catch {
    // ignore storage parse failure
  }
  return {};
}

export function saveBusinessToRegistry(profile: BusinessProfile): void {
  if (!profile?.id) return;
  try {
    const current = getBusinessRegistry();
    current[profile.id] = profile;
    localStorage.setItem(BUSINESS_REGISTRY_KEY, JSON.stringify(current));
  } catch {
    // ignore storage quota errors
  }
}

export function isActiveJobRecord(job: JobPost): boolean {
  return job.publicationStatus === 'PUBLISHED';
}

export function getCompanyActiveJobs(
  allJobs: JobPost[],
  companyId: string,
  ownerUserId?: string
): JobPost[] {
  return allJobs.filter((job) => {
    if (!isActiveJobRecord(job)) return false;
    if (job.businessId === companyId) return true;
    if (
      ownerUserId &&
      job.ownerUserId === ownerUserId &&
      (job.businessId === 'biz-current' || job.businessId === companyId)
    ) {
      return true;
    }
    return false;
  });
}

export function getCompanyJobsAllStatuses(
  allJobs: JobPost[],
  companyId: string,
  ownerUserId?: string
): JobPost[] {
  return allJobs.filter((job) => {
    if (job.businessId === companyId) return true;
    if (
      ownerUserId &&
      job.ownerUserId === ownerUserId &&
      (job.businessId === 'biz-current' || job.businessId === companyId)
    ) {
      return true;
    }
    return false;
  });
}

function formatOwnerAddress(profile: BusinessProfile): string | null {
  const loc = profile.location;
  if (!loc) return null;
  const parts = [
    loc.fullAddress,
    loc.areaLocality && !loc.fullAddress?.includes(loc.areaLocality) ? loc.areaLocality : '',
    loc.city && !loc.fullAddress?.includes(loc.city) ? loc.city : '',
    loc.district && !loc.fullAddress?.includes(loc.district) ? loc.district : '',
    loc.state && !loc.fullAddress?.includes(loc.state) ? loc.state : '',
    loc.pincode && !loc.fullAddress?.includes(loc.pincode) ? loc.pincode : '',
  ]
    .map((p) => (p || '').trim())
    .filter(Boolean);

  return parts.length > 0 ? parts.join(', ') : null;
}

export function resolveCompanyViewData(params: {
  companyId: string;
  allJobs: JobPost[];
  currentOwnerProfile?: BusinessProfile | null;
  remoteBusiness?: any | null;
}): CompanyViewData | null {
  const { companyId, allJobs, currentOwnerProfile, remoteBusiness } = params;

  const registry = getBusinessRegistry();

  // 1. Check current owner profile or registry strictly by ID
  let ownerProfile: BusinessProfile | null = null;
  if (
    currentOwnerProfile &&
    (currentOwnerProfile.id === companyId || companyId === 'owner-current')
  ) {
    ownerProfile = currentOwnerProfile;
  } else if (registry[companyId]) {
    ownerProfile = registry[companyId];
  }

  const resolvedId = ownerProfile?.id || remoteBusiness?.id || companyId;
  const resolvedOwnerUserId = ownerProfile?.userId || remoteBusiness?.ownerUserId;

  const activeJobs = getCompanyActiveJobs(allJobs, resolvedId, resolvedOwnerUserId);
  const companyJobs = getCompanyJobsAllStatuses(allJobs, resolvedId, resolvedOwnerUserId);

  const totalActiveVacancies =
    typeof remoteBusiness?.activeVacancies === 'number' && activeJobs.length === 0
      ? remoteBusiness.activeVacancies
      : activeJobs.reduce((sum, job) => sum + Math.max(1, Number(job.vacancies) || 1), 0);

  // Aggregate unique skills, qualifications, and experience strictly from this company's jobs
  const skillsSet = new Set<string>();
  const qualSet = new Set<string>();
  const expSet = new Set<string>();

  for (const job of companyJobs) {
    for (const sk of job.requiredSkills || []) {
      if (sk?.trim()) skillsSet.add(sk.trim());
    }
    for (const sk of job.preferredSkills || []) {
      if (sk?.trim()) skillsSet.add(sk.trim());
    }
    const qualParts = [job.educationRequirement, job.degree, job.department]
      .map((v) => (v || '').trim())
      .filter((v) => v && v !== 'Not Specified');
    if (qualParts.length > 0) {
      qualSet.add(qualParts.join(' • '));
    }
    if (job.experienceRequirement?.trim() && job.experienceRequirement !== 'Not Required') {
      expSet.add(job.experienceRequirement.trim());
    }
  }

  // 2. If matched an actual owner profile record
  if (ownerProfile) {
    const logoImageUrl = isUploadedImageUrl(ownerProfile.logo) ? ownerProfile.logo : null;
    const jobFallbackPhone = companyJobs.find((j) => j.recruiterContact)?.recruiterContact;

    return {
      id: ownerProfile.id,
      ownerUserId: ownerProfile.userId,
      logoImageUrl,
      name: ownerProfile.businessName,
      verified: ownerProfile.verification?.status === 'VERIFIED',
      businessType: ownerProfile.businessType,
      category: ownerProfile.businessCategory,
      activeJobs,
      totalActiveVacancies,
      description: ownerProfile.businessDescription?.trim() || null,
      website: sanitizeWebsiteUrl(ownerProfile.website),
      contactPhone: sanitizeTelLink(
        ownerProfile.businessPhone || ownerProfile.ownerPersonalDetails?.phone || jobFallbackPhone
      ),
      email: sanitizeEmailLink(ownerProfile.businessEmail || ownerProfile.ownerPersonalDetails?.email),
      address: formatOwnerAddress(ownerProfile),
      skills: Array.from(skillsSet),
      qualifications: Array.from(qualSet),
      experienceRequirements: Array.from(expSet),
      employeeCount: ownerProfile.employeeCount,
      establishedYear: ownerProfile.establishedYear,
    };
  }

  // 3. If resolved from backend API record
  if (remoteBusiness) {
    const logoCandidate = remoteBusiness.logoUrl || remoteBusiness.logoStorageKey;
    const firstLocation = Array.isArray(remoteBusiness.locations)
      ? remoteBusiness.locations[0]
      : null;
    const addressStr = firstLocation
      ? [
          firstLocation.address,
          firstLocation.city,
          firstLocation.district,
          firstLocation.state,
          firstLocation.pincode,
        ]
          .filter(Boolean)
          .join(', ')
      : null;

    return {
      id: remoteBusiness.id,
      ownerUserId: remoteBusiness.ownerUserId,
      logoImageUrl: isUploadedImageUrl(logoCandidate) ? logoCandidate : null,
      name: remoteBusiness.businessName,
      verified: remoteBusiness.verificationStatus === 'VERIFIED',
      businessType: remoteBusiness.businessType,
      category: remoteBusiness.businessCategory,
      activeJobs,
      totalActiveVacancies,
      description: remoteBusiness.description?.trim() || null,
      website: sanitizeWebsiteUrl(remoteBusiness.website),
      contactPhone: sanitizeTelLink(remoteBusiness.phone),
      email: sanitizeEmailLink(remoteBusiness.email),
      address: addressStr || null,
      skills: Array.from(skillsSet),
      qualifications: Array.from(qualSet),
      experienceRequirements: Array.from(expSet),
      employeeCount: remoteBusiness.employeeCount,
    };
  }

  // 4. Derive from job records & company catalog record strictly matching companyId
  const catalogCompany = FULL_TIME_COMPANIES.find((c) => c.id === companyId);
  const primaryJob = companyJobs[0];

  if (!catalogCompany && !primaryJob) {
    return null;
  }

  const logoCandidate = primaryJob?.businessLogo;
  const rawAddress =
    primaryJob?.fullAddress ||
    (primaryJob?.city
      ? [primaryJob.city, primaryJob.district, primaryJob.state].filter(Boolean).join(', ')
      : catalogCompany?.location || null);

  return {
    id: companyId,
    ownerUserId: primaryJob?.ownerUserId,
    logoImageUrl: isUploadedImageUrl(logoCandidate) ? logoCandidate : null,
    name: primaryJob?.businessName || catalogCompany?.name || 'Company',
    verified: Boolean(primaryJob?.businessVerified),
    category: catalogCompany?.industry || primaryJob?.category,
    activeJobs,
    totalActiveVacancies,
    description: catalogCompany?.description?.trim() || null,
    website: null,
    contactPhone: sanitizeTelLink(primaryJob?.recruiterContact),
    email: null,
    address: rawAddress,
    skills: Array.from(skillsSet),
    qualifications: Array.from(qualSet),
    experienceRequirements: Array.from(expSet),
  };
}
