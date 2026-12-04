import { JobPost } from '../types/jobs';
import { WorkerProfile } from '../types/registration';
import { AIJobMatch, AIMatchingWeights, DEFAULT_AI_MATCHING_WEIGHTS, CandidateMatch } from '../types/ai';
import { JobApplication } from '../types/jobs';

export class MatchingEngine {
  /**
   * Run hard eligibility check before scoring
   */
  static checkHardEligibility(
    profile: Partial<WorkerProfile>,
    job: JobPost
  ): { eligible: boolean; reason?: string } {
    // 1. Publication status check
    if (job.publicationStatus !== 'PUBLISHED') {
      return { eligible: false, reason: 'Job is not actively published' };
    }

    // 2. Safe Minor Protection check
    if (profile.personalDetails?.isMinor) {
      if (
        job.shiftType?.toLowerCase().includes('night') ||
        job.category?.toLowerCase().includes('bar') ||
        job.category?.toLowerCase().includes('heavy machinery')
      ) {
        return {
          eligible: false,
          reason: 'Safeguarding policy: Minors cannot be matched to night-shift or restricted commercial categories.',
        };
      }
    }

    // 3. Strict work mode / location restriction check if worker selected strict distance
    const workerRadius = profile.locationPreferences?.travelDistanceRadius;
    if (workerRadius === 'Within 2 KM' && profile.locationPreferences?.city && job.city) {
      if (profile.locationPreferences.city.toLowerCase() !== job.city.toLowerCase()) {
        return {
          eligible: false,
          reason: 'Job location exceeds your strict 2 KM / local city radius preference.',
        };
      }
    }

    return { eligible: true };
  }

  /**
   * Extract skills from a worker profile across all registration tabs
   */
  static extractWorkerSkills(profile: Partial<WorkerProfile>): string[] {
    const skills: Set<string> = new Set();

    // From Full-time professional details
    if (profile.fullTimeProfessionalDetails?.skills) {
      profile.fullTimeProfessionalDetails.skills.forEach((s) => skills.add(s.trim()));
    }

    // From Not Studying education skills
    if (profile.education?.notStudying?.skills) {
      profile.education.notStudying.skills.forEach((s) => skills.add(s.trim()));
    }

    // From Part-time preferred roles / categories
    if (profile.partTimePreferences?.preferredRole) {
      skills.add(profile.partTimePreferences.preferredRole.trim());
    }

    return Array.from(skills);
  }

  /**
   * Calculate Match Score between a Worker Profile and a Job
   */
  static calculateJobMatch(
    profile: Partial<WorkerProfile>,
    job: JobPost,
    weights: AIMatchingWeights = DEFAULT_AI_MATCHING_WEIGHTS
  ): AIJobMatch {
    const eligibility = this.checkHardEligibility(profile, job);

    const workerSkills = this.extractWorkerSkills(profile);
    const jobSkills = job.requiredSkills || [];

    // 1. Skill Match
    let matchedSkills: string[] = [];
    let missingSkills: string[] = [];

    if (jobSkills.length > 0) {
      jobSkills.forEach((js) => {
        const found = workerSkills.some(
          (ws) =>
            ws.toLowerCase().includes(js.toLowerCase()) ||
            js.toLowerCase().includes(ws.toLowerCase())
        );
        if (found) {
          matchedSkills.push(js);
        } else {
          missingSkills.push(js);
        }
      });
    }

    const skillScore =
      jobSkills.length === 0
        ? 85
        : Math.round((matchedSkills.length / jobSkills.length) * 100);

    // 2. Experience Match
    let experienceScore = 70;
    const workerExp =
      profile.fullTimeProfessionalDetails?.experienceLevel ||
      profile.partTimePreferences?.experienceLevel ||
      'No Experience';

    const jobExpReq = job.experienceRequirement?.toLowerCase() || '';

    if (jobExpReq.includes('fresher') || jobExpReq.includes('no experience') || job.fresherEligible) {
      experienceScore = 100;
    } else if (workerExp.includes('3–5') || workerExp.includes('5-10') || workerExp.includes('10+')) {
      experienceScore = 95;
    } else if (workerExp.includes('1–3') || workerExp.includes('1–2')) {
      experienceScore = 85;
    } else if (workerExp.includes('Less than 1') || workerExp.includes('6 Months')) {
      experienceScore = 75;
    } else {
      experienceScore = 60;
    }

    // 3. Education Match
    let educationScore = 80;
    const eduCategory = profile.education?.category;
    const jobEduReq = job.educationRequirement?.toLowerCase() || '';

    if (
      jobEduReq.includes('any') ||
      jobEduReq.includes('no minimum') ||
      jobEduReq === ''
    ) {
      educationScore = 100;
    } else if (eduCategory === 'GRADUATE' || profile.education?.graduate) {
      educationScore = 100;
    } else if (eduCategory === 'COLLEGE_STUDENT' && !jobEduReq.includes('post graduate')) {
      educationScore = 90;
    } else if (eduCategory === 'SCHOOL_STUDENT' && (jobEduReq.includes('10th') || jobEduReq.includes('12th'))) {
      educationScore = 85;
    } else {
      educationScore = 70;
    }

    // 4. Location Match
    let locationScore = 60;
    const workerCity =
      profile.locationPreferences?.city?.toLowerCase() ||
      profile.locationPreferences?.district?.toLowerCase();
    const jobCity = job.city?.toLowerCase();

    if (workerCity && jobCity) {
      if (workerCity === jobCity) {
        locationScore = 100;
      } else if (
        profile.locationPreferences?.district &&
        job.district &&
        profile.locationPreferences.district.toLowerCase() === job.district.toLowerCase()
      ) {
        locationScore = 80;
      } else {
        locationScore = 50;
      }
    } else {
      locationScore = 75; // Neutral when missing
    }

    // 5. Salary Match
    let salaryScore = 80;
    const workerSalary =
      profile.fullTimeProfessionalDetails?.expectedSalary ||
      profile.partTimePreferences?.expectedSalaryMin;

    if (workerSalary && job.salaryAmount) {
      const numWorker = parseInt(workerSalary.replace(/\D/g, '')) || 0;
      const numJob = parseInt(job.salaryAmount.replace(/\D/g, '')) || 0;
      if (numJob >= numWorker) {
        salaryScore = 100;
      } else if (numJob >= numWorker * 0.8) {
        salaryScore = 85;
      } else {
        salaryScore = 65;
      }
    }

    // 6. Availability & Employment Type Match
    let availabilityScore = 85;
    const workerType = profile.preferredEmploymentType;
    if (
      (workerType === 'PART_TIME' && job.employmentType === 'Part-Time') ||
      (workerType === 'FULL_TIME' && job.employmentType === 'Full-Time')
    ) {
      availabilityScore = 100;
    } else if (!workerType) {
      availabilityScore = 80;
    } else {
      availabilityScore = 55;
    }

    // Normalization & Missing Data Confidence
    let totalWeight =
      weights.skills +
      weights.experience +
      weights.education +
      weights.location +
      weights.salary +
      weights.availability;

    const weightedSum =
      skillScore * weights.skills +
      experienceScore * weights.experience +
      educationScore * weights.education +
      locationScore * weights.location +
      salaryScore * weights.salary +
      availabilityScore * weights.availability;

    let overallScore = Math.round(weightedSum / totalWeight);

    // Confidence calculation based on profile completeness
    let filledFields = 0;
    if (workerSkills.length > 0) filledFields += 1;
    if (profile.education?.category) filledFields += 1;
    if (profile.locationPreferences?.city) filledFields += 1;
    if (profile.preferredEmploymentType) filledFields += 1;
    if (profile.fullTimeProfessionalDetails?.expectedSalary || profile.partTimePreferences?.expectedSalaryMin)
      filledFields += 1;

    const confidence = Math.round((filledFields / 5) * 100);

    // Explanations
    const explanations: string[] = [];
    if (matchedSkills.length > 0) {
      explanations.push(`Your ${matchedSkills.slice(0, 3).join(', ')} skill${matchedSkills.length > 1 ? 's' : ''} directly match this role.`);
    }
    if (locationScore >= 80) {
      explanations.push(`Convenient location in or near ${job.city || 'your area'}.`);
    }
    if (experienceScore >= 85) {
      explanations.push(`Your experience profile (${workerExp}) is well-suited for this vacancy.`);
    }
    if (availabilityScore >= 90) {
      explanations.push(`Matches your ${job.employmentType} employment preference.`);
    }

    if (explanations.length === 0) {
      explanations.push('Matches core criteria based on current profile details.');
    }

    let missingDataNotice: string | undefined;
    if (confidence < 80) {
      missingDataNotice = 'Match score is based on the information currently available in your profile.';
    }

    return {
      id: `match_${profile.userId || 'guest'}_${job.id}`,
      workerId: profile.userId || 'guest',
      jobId: job.id,
      overallScore: eligibility.eligible ? overallScore : Math.min(overallScore, 45),
      skillScore,
      experienceScore,
      educationScore,
      locationScore,
      salaryScore,
      availabilityScore,
      matchedSkills,
      missingSkills,
      explanations,
      confidence,
      hardEligibilityPassed: eligibility.eligible,
      hardEligibilityReason: eligibility.reason,
      missingDataNotice,
      generatedAt: new Date().toISOString(),
    };
  }

  /**
   * Calculate Match Score for an Owner inspecting an Application
   */
  static calculateCandidateMatch(
    job: JobPost,
    application: JobApplication,
    weights: AIMatchingWeights = DEFAULT_AI_MATCHING_WEIGHTS
  ): CandidateMatch {
    const jobSkills = job.requiredSkills || [];
    const appSkills = application.workerSkills || [];

    const matchedSkills = jobSkills.filter((js) =>
      appSkills.some(
        (as) =>
          as.toLowerCase().includes(js.toLowerCase()) ||
          js.toLowerCase().includes(as.toLowerCase())
      )
    );
    const missingSkills = jobSkills.filter((js) => !matchedSkills.includes(js));

    const skillScore =
      jobSkills.length === 0
        ? 90
        : Math.round((matchedSkills.length / jobSkills.length) * 100);

    const experienceScore = application.workerExperience ? 85 : 70;
    const educationScore = application.workerEducation ? 90 : 75;

    let locationScore = 70;
    if (application.workerLocation && job.city) {
      if (application.workerLocation.toLowerCase().includes(job.city.toLowerCase())) {
        locationScore = 100;
      }
    }

    const salaryScore = 90;
    const availabilityScore =
      application.employmentType === job.employmentType ? 100 : 70;

    const weightedSum =
      skillScore * weights.skills +
      experienceScore * weights.experience +
      educationScore * weights.education +
      locationScore * weights.location +
      salaryScore * weights.salary +
      availabilityScore * weights.availability;

    const totalWeight =
      weights.skills +
      weights.experience +
      weights.education +
      weights.location +
      weights.salary +
      weights.availability;

    const overallScore = Math.round(weightedSum / totalWeight);

    const matchExplanation: string[] = [];
    if (matchedSkills.length > 0) {
      matchExplanation.push(`Candidate possesses ${matchedSkills.length} required skill(s): ${matchedSkills.join(', ')}.`);
    }
    if (locationScore === 100) {
      matchExplanation.push(`Candidate is locally situated in ${job.city}.`);
    }
    if (educationScore >= 80 && application.workerEducation) {
      matchExplanation.push(`Education profile (${application.workerEducation}) satisfies hiring requirements.`);
    }

    const missingRequirements: string[] = [];
    if (missingSkills.length > 0) {
      missingRequirements.push(`Missing skills: ${missingSkills.join(', ')}`);
    }

    return {
      id: `cand_match_${job.id}_${application.id}`,
      jobId: job.id,
      applicationId: application.id,
      workerId: application.workerId,
      candidateName: application.workerName,
      candidateRole: application.jobTitle,
      candidateEducation: application.workerEducation || 'Not Specified',
      candidateExperience: application.workerExperience || 'Fresher',
      overallScore,
      scoreBreakdown: {
        overallScore,
        skillScore,
        experienceScore,
        educationScore,
        locationScore,
        salaryScore,
        availabilityScore,
      },
      matchedSkills,
      missingSkills,
      matchExplanation,
      missingRequirements,
      confidence: 88,
      generatedAt: new Date().toISOString(),
    };
  }
}
