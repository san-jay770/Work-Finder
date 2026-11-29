import { JobPost, JobFilterCriteria, PaymentFrequency } from '../types';

/**
 * Haversine formula to compute distance between two GPS coordinates in kilometers.
 */
export function calculateDistanceKm(
  lat1?: number,
  lon1?: number,
  lat2?: number,
  lon2?: number
): number | null {
  if (
    lat1 === undefined ||
    lon1 === undefined ||
    lat2 === undefined ||
    lon2 === undefined ||
    lat1 === null ||
    lon1 === null ||
    lat2 === null ||
    lon2 === null
  ) {
    return null;
  }

  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

/**
 * Parse structured salary number from string values
 */
export function parseSalaryNumber(amountStr?: string): number {
  if (!amountStr) return 0;
  const clean = amountStr.replace(/[^0-9.]/g, '');
  const parsed = parseFloat(clean);
  return isNaN(parsed) ? 0 : parsed;
}

/**
 * Filter and sort jobs based on unified criteria
 */
export function filterAndRankJobs(
  jobs: JobPost[],
  criteria: JobFilterCriteria
): { job: JobPost; distanceKm: number | null }[] {
  // 1. Mandatory Legal & Status Checks:
  // Only show APPROVED moderation status and PUBLISHED publication status
  const eligibleJobs = jobs.filter((job) => {
    if (job.publicationStatus !== 'PUBLISHED') return false;
    if (job.moderationStatus !== 'APPROVED') return false;
    return true;
  });

  // 2. Apply Search & Filters
  const matches = eligibleJobs.filter((job) => {
    // A. Search Query
    if (criteria.query && criteria.query.trim()) {
      const q = criteria.query.trim().toLowerCase();
      const matchTitle = job.title.toLowerCase().includes(q);
      const matchCompany = job.businessName.toLowerCase().includes(q);
      const matchCategory = job.category.toLowerCase().includes(q);
      const matchRole = job.role?.toLowerCase().includes(q);
      const matchSkills = job.requiredSkills?.some((s) => s.toLowerCase().includes(q));
      const matchCity = job.city?.toLowerCase().includes(q);
      const matchDistrict = job.district?.toLowerCase().includes(q);
      const matchAddress = job.fullAddress?.toLowerCase().includes(q);

      if (
        !matchTitle &&
        !matchCompany &&
        !matchCategory &&
        !matchRole &&
        !matchSkills &&
        !matchCity &&
        !matchDistrict &&
        !matchAddress
      ) {
        return false;
      }
    }

    // B. Employment Type
    if (criteria.employmentTypes && criteria.employmentTypes.length > 0) {
      if (!criteria.employmentTypes.includes(job.employmentType)) {
        return false;
      }
    }

    // C. Job Category
    if (criteria.categories && criteria.categories.length > 0) {
      const matchCat = criteria.categories.some(
        (cat) =>
          cat.toLowerCase() === job.category.toLowerCase() ||
          job.category.toLowerCase().includes(cat.toLowerCase())
      );
      if (!matchCat) return false;
    }

    // D. Employer Verification
    if (criteria.verifiedOnly) {
      if (!job.businessVerified) return false;
    }

    // E. Work Mode
    if (criteria.workModes && criteria.workModes.length > 0) {
      if (!criteria.workModes.includes(job.workMode)) {
        return false;
      }
    }

    // F. Schedule
    if (criteria.schedules && criteria.schedules.length > 0) {
      const matchSched = criteria.schedules.some(
        (s) =>
          s.toLowerCase() === job.shiftType?.toLowerCase() ||
          job.shiftType?.toLowerCase().includes(s.toLowerCase())
      );
      if (!matchSched) return false;
    }

    // G. Experience
    if (criteria.experienceLevels && criteria.experienceLevels.length > 0) {
      const matchExp = criteria.experienceLevels.some(
        (e) =>
          e.toLowerCase() === job.experienceRequirement?.toLowerCase() ||
          job.experienceRequirement?.toLowerCase().includes(e.toLowerCase())
      );
      if (!matchExp) return false;
    }

    // H. Education
    if (criteria.educationLevels && criteria.educationLevels.length > 0) {
      const matchEdu = criteria.educationLevels.some(
        (edu) =>
          edu.toLowerCase() === job.educationRequirement?.toLowerCase() ||
          job.educationRequirement?.toLowerCase().includes(edu.toLowerCase())
      );
      if (!matchEdu) return false;
    }

    // I. Salary Frequency & Range
    if (criteria.salaryFrequency) {
      if (job.paymentFrequency !== criteria.salaryFrequency) {
        return false;
      }

      const jobVal =
        job.salaryType === 'FIXED'
          ? parseSalaryNumber(job.salaryAmount)
          : parseSalaryNumber(job.salaryMax) || parseSalaryNumber(job.salaryMin);

      if (criteria.salaryMin !== undefined && criteria.salaryMin > 0) {
        if (jobVal < criteria.salaryMin) return false;
      }
      if (criteria.salaryMax !== undefined && criteria.salaryMax > 0) {
        if (jobVal > criteria.salaryMax) return false;
      }
    }

    // J. Distance / Radius Check
    if (
      criteria.radiusKm &&
      criteria.latitude !== undefined &&
      criteria.longitude !== undefined
    ) {
      if (job.latitude !== undefined && job.longitude !== undefined) {
        const dist = calculateDistanceKm(
          criteria.latitude,
          criteria.longitude,
          job.latitude,
          job.longitude
        );
        if (dist !== null && dist > criteria.radiusKm) {
          return false;
        }
      }
    }

    return true;
  });

  // Calculate distance for each job
  const withDistance = matches.map((job) => {
    let distanceKm: number | null = null;
    if (
      criteria.latitude !== undefined &&
      criteria.longitude !== undefined &&
      job.latitude !== undefined &&
      job.longitude !== undefined
    ) {
      distanceKm = calculateDistanceKm(
        criteria.latitude,
        criteria.longitude,
        job.latitude,
        job.longitude
      );
    }
    return { job, distanceKm };
  });

  // 3. Sorting
  const sortBy = criteria.sortBy || 'relevance';
  withDistance.sort((a, b) => {
    if (sortBy === 'latest') {
      return new Date(b.job.createdAt).getTime() - new Date(a.job.createdAt).getTime();
    }
    if (sortBy === 'nearest') {
      if (a.distanceKm === null && b.distanceKm === null) return 0;
      if (a.distanceKm === null) return 1;
      if (b.distanceKm === null) return -1;
      return a.distanceKm - b.distanceKm;
    }
    if (sortBy === 'salary_high_low') {
      const aVal = parseSalaryNumber(a.job.salaryAmount || a.job.salaryMax);
      const bVal = parseSalaryNumber(b.job.salaryAmount || b.job.salaryMax);
      return bVal - aVal;
    }
    if (sortBy === 'salary_low_high') {
      const aVal = parseSalaryNumber(a.job.salaryAmount || a.job.salaryMin);
      const bVal = parseSalaryNumber(b.job.salaryAmount || b.job.salaryMin);
      return aVal - bVal;
    }

    // Relevance: Urgent first, then verified, then latest
    if (a.job.urgentHiring && !b.job.urgentHiring) return -1;
    if (!a.job.urgentHiring && b.job.urgentHiring) return 1;
    if (a.job.businessVerified && !b.job.businessVerified) return -1;
    if (!a.job.businessVerified && b.job.businessVerified) return 1;
    return new Date(b.job.createdAt).getTime() - new Date(a.job.createdAt).getTime();
  });

  return withDistance;
}
