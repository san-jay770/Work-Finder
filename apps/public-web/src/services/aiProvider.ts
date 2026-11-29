import {
  AIJobMatch,
  AIMatchingWeights,
  DEFAULT_AI_MATCHING_WEIGHTS,
  ResumeAnalysis,
  CareerMessage,
  SkillGapAnalysis,
  GeneratedJobDescription,
  CandidateMatch,
  InterviewQuestion,
  InterviewFeedback,
} from '../types/ai';
import { WorkerProfile } from '../types/registration';
import { JobPost, JobApplication } from '../types/jobs';
import { MatchingEngine } from './matchingEngine';

export interface AIProvider {
  isDemoMode: () => boolean;
  matchJobs: (
    profile: Partial<WorkerProfile>,
    jobs: JobPost[],
    weights?: AIMatchingWeights
  ) => Promise<AIJobMatch[]>;

  analyzeResume: (
    fileInfo: { name: string; size: string; type: string },
    consentGiven: boolean,
    workerId: string
  ) => Promise<ResumeAnalysis>;

  careerAssistant: (
    conversationId: string,
    message: string,
    workerProfile: Partial<WorkerProfile>,
    availableJobs: JobPost[]
  ) => Promise<CareerMessage>;

  analyzeSkillGap: (
    workerProfile: Partial<WorkerProfile>,
    targetRole: string,
    availableJobs: JobPost[]
  ) => Promise<SkillGapAnalysis>;

  generateJobDescription: (params: {
    ownerId: string;
    businessId: string;
    title: string;
    category: string;
    employmentType: string;
    experience: string;
    education: string;
    skills: string[];
    salary: string;
    paymentFrequency: string;
    location: string;
    workingHours?: string;
    benefits: string[];
    responsibilities?: string;
  }) => Promise<GeneratedJobDescription>;

  matchCandidates: (
    job: JobPost,
    applications: JobApplication[],
    weights?: AIMatchingWeights
  ) => Promise<CandidateMatch[]>;

  summarizeCandidate: (candidate: JobApplication, job: JobPost) => Promise<string>;

  generateInterviewQuestions: (
    role: string,
    interviewType: 'HR' | 'Technical' | 'Managerial' | 'General',
    experienceLevel: string
  ) => Promise<InterviewQuestion[]>;
}

/**
 * Deterministic Mock AI Provider
 * Uses real JobNest data models, transparent matching formulas, and simulated async delay.
 * Never fabricates nonexistent jobs or exposes API keys.
 */
export class MockAIProvider implements AIProvider {
  isDemoMode(): boolean {
    return true;
  }

  async matchJobs(
    profile: Partial<WorkerProfile>,
    jobs: JobPost[],
    weights: AIMatchingWeights = DEFAULT_AI_MATCHING_WEIGHTS
  ): Promise<AIJobMatch[]> {
    // Simulate slight AI processing latency (150ms)
    await new Promise((res) => setTimeout(res, 150));

    return jobs.map((job) => MatchingEngine.calculateJobMatch(profile, job, weights));
  }

  async analyzeResume(
    fileInfo: { name: string; size: string; type: string },
    consentGiven: boolean,
    workerId: string
  ): Promise<ResumeAnalysis> {
    if (!consentGiven) {
      throw new Error('User consent is required before processing resume content.');
    }

    // Realistic stepped parsing simulation
    await new Promise((res) => setTimeout(res, 600));

    const fileNameLower = fileInfo.name.toLowerCase();
    let detectedRole = 'Full-Stack Developer';
    let skills = ['React', 'JavaScript', 'HTML5', 'CSS3', 'Git', 'Tailwind CSS'];

    if (fileNameLower.includes('tea') || fileNameLower.includes('shop') || fileNameLower.includes('retail')) {
      detectedRole = 'Retail Sales Associate';
      skills = ['Customer Service', 'POS Billing', 'Inventory Sorting', 'Cash Handling', 'Tamil Fluency'];
    } else if (fileNameLower.includes('data') || fileNameLower.includes('analyst') || fileNameLower.includes('python')) {
      detectedRole = 'Junior Data Analyst';
      skills = ['Python', 'SQL', 'Excel', 'Data Visualization', 'Pandas', 'Problem Solving'];
    }

    return {
      id: `resume_analysis_${Date.now()}`,
      workerId,
      sourceFileReference: {
        fileName: fileInfo.name,
        fileSize: fileInfo.size,
        fileType: fileInfo.type,
      },
      consentGiven: true,
      extractedPersonalData: {
        fullName: 'Extracted Candidate',
        email: 'candidate.parsed@jobnest.in',
        phone: '+91 98401 23456',
        city: 'Coimbatore',
        summary: `Motivated and detail-oriented candidate targeting ${detectedRole} roles in Tamil Nadu.`,
      },
      extractedEducation: {
        degree: 'Bachelor of Technology (B.Tech)',
        department: 'Information Technology',
        institution: 'PSG College of Technology',
        graduationYear: '2025',
        scoreOrGpa: '8.4 CGPA',
      },
      extractedExperience: [
        {
          company: 'Apprentice Projects Lab',
          role: detectedRole,
          duration: '6 Months (Internship)',
          responsibilities: [
            'Assisted development of responsive client-facing modules.',
            'Collaborated with senior colleagues on weekly delivery sprint milestones.',
            'Documented operational workflows and resolved bug tickets.',
          ],
        },
      ],
      extractedSkills: skills,
      qualityReview: {
        heuristicScore: 84,
        strengths: [
          'Clear timeline and degree details.',
          'Demonstrable technical and functional skills matching active marketplace categories.',
          'Clean layout and concise bullet points.',
        ],
        missingSections: [
          'Certifications section is absent or unlisted.',
          'Quantifiable project metric achievements (e.g. improved speed by 20%) can be added.',
        ],
        clarityFeedback: [
          'Professional summary is crisp and aligned with preferred job roles.',
        ],
        formattingFeedback: [
          'Standard PDF font and margins are easy to parse by applicant tracking engines.',
        ],
        profileSuggestions: [
          'Add graduation year 2025 to your JobNest Education step.',
          `Consider adding ${skills.slice(0, 3).join(', ')} to your JobNest profile skills list.`,
          'Specify preferred work mode (On-site vs Hybrid) to improve match accuracy.',
        ],
      },
      analysisStatus: 'COMPLETED',
      createdAt: new Date().toISOString(),
    };
  }

  async careerAssistant(
    conversationId: string,
    message: string,
    workerProfile: Partial<WorkerProfile>,
    availableJobs: JobPost[]
  ): Promise<CareerMessage> {
    await new Promise((res) => setTimeout(res, 400));

    const q = message.toLowerCase();
    const workerSkills = MatchingEngine.extractWorkerSkills(workerProfile);
    const workerCity = workerProfile.locationPreferences?.city || 'Tamil Nadu';

    let content = '';
    let groundedJobIds: string[] = [];
    let suggestedFollowUps: string[] = [];

    if (q.includes('job') || q.includes('suit') || q.includes('recommend') || q.includes('apply')) {
      const topMatches = availableJobs.slice(0, 3);
      groundedJobIds = topMatches.map((j) => j.id);

      content = `Based on your profile (${workerProfile.preferredEmploymentType || 'Employment'} in ${workerCity}), I found ${availableJobs.length} active listings on JobNest. Top recommendations for you:\n\n` +
        topMatches.map((j) => `• **${j.title}** at **${j.businessName}** (${j.city}) — Offering ₹${j.salaryAmount}/${j.paymentFrequency}`).join('\n') +
        `\n\nThese match your registered skills (${workerSkills.slice(0, 3).join(', ') || 'General'}). Would you like to view matching details or prepare an application?`;

      suggestedFollowUps = [
        'How can I improve my resume for these roles?',
        'What skills should I learn next?',
        'Help me prepare for an interview',
      ];
    } else if (q.includes('resume') || q.includes('cv') || q.includes('improve')) {
      content = `Here are 4 targeted suggestions to make your JobNest profile and resume stand out to employers:\n\n1. **Highlight Core Skills First**: Employers on JobNest look for specific skills like ${workerSkills.slice(0, 3).join(', ') || 'Communication and Technical Skills'}.\n2. **Quantify Achievements**: Instead of "worked on sales", write "Handled 50+ customer checkout transactions daily with zero cash discrepancy."\n3. **Verify Contact & Availability**: Ensure your mobile number is verified with immediate joining status.\n4. **Add Local Context**: Specify your preferred city (${workerCity}) so nearby employers can reach out directly.`;
      suggestedFollowUps = [
        'Which jobs suit my profile?',
        'Discover my skill gaps',
        'Help me prepare for an interview',
      ];
    } else if (q.includes('interview') || q.includes('prepare') || q.includes('question')) {
      content = `Great! In JobNest interviews across Tamil Nadu, employers typically look for three key attributes:\n\n• **Punctuality & Reliability**: Confirmation that you can commit to the shift timings.\n• **Role Readiness**: Clear examples of your past work or educational projects.\n• **Effective Communication**: Speaking clearly in English or Tamil as required by the business.\n\nWould you like to practice mock questions for an HR, Technical, or General interview?`;
      suggestedFollowUps = [
        'Practice Technical interview questions',
        'Practice HR interview questions',
        'How to explain a salary expectation?',
      ];
    } else if (q.includes('skill') || q.includes('learn') || q.includes('gap')) {
      content = `Looking at current market demands on JobNest:\n\n• **In Retail & Hospitality**: POS Billing, Inventory Tracking, and Customer Relations are in highest demand.\n• **In IT & Technology**: React, TypeScript, Python, and SQL dominate active listings.\n• **In Logistics**: Route Planning, Two-Wheeler Delivery, and Fast Billing.\n\nWhich career domain are you most interested in exploring?`;
      suggestedFollowUps = [
        'Which jobs suit my profile?',
        'What are the skill gaps for React Developer?',
        'How can I get my first job?',
      ];
    } else {
      content = `I understand you're asking about "${message}". As your JobNest Career Assistant, I can help you find suitable job listings, optimize your resume, prepare for interviews, or analyze in-demand skills in ${workerCity}. How can I best guide you today?`;
      suggestedFollowUps = [
        'Which jobs suit my profile?',
        'How can I improve my resume?',
        'Help me prepare for an interview',
      ];
    }

    return {
      id: `msg_${Date.now()}`,
      conversationId,
      role: 'assistant',
      content,
      groundedJobIds,
      suggestedFollowUps,
      createdAt: new Date().toISOString(),
    };
  }

  async analyzeSkillGap(
    workerProfile: Partial<WorkerProfile>,
    targetRole: string,
    availableJobs: JobPost[]
  ): Promise<SkillGapAnalysis> {
    await new Promise((res) => setTimeout(res, 350));

    const currentSkills = MatchingEngine.extractWorkerSkills(workerProfile);

    // Standard competency dictionary for common roles
    const benchmarkDictionary: Record<string, string[]> = {
      'React Developer': ['React', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Git', 'API Integration', 'Redux', 'Tailwind CSS'],
      'Python Developer': ['Python', 'Django', 'FastAPI', 'SQL', 'PostgreSQL', 'Docker', 'REST APIs', 'Git'],
      'Retail Sales Associate': ['Customer Service', 'POS Billing', 'Inventory Management', 'Cash Handling', 'Product Display', 'Tamil Communication'],
      'Tea Shop / Cafe Helper': ['Customer Service', 'Beverage Preparation', 'Cleanliness & Hygiene', 'Speed & Agility', 'Inventory Restock'],
      'Delivery Partner': ['Two-Wheeler Driving', 'Route Navigation', 'Google Maps', 'Time Management', 'Package Handling', 'Customer Courteousness'],
      'Accounts Assistant': ['Tally Prime', 'GST Filing', 'MS Excel', 'Bank Reconciliation', 'Bookkeeping', 'Invoicing'],
      'Data Analyst': ['Excel', 'SQL', 'Python', 'Power BI', 'Data Cleaning', 'Statistical Testing', 'Pandas'],
    };

    const targetSkills = benchmarkDictionary[targetRole] || [
      'Communication',
      'Teamwork',
      'Problem Solving',
      'Domain Specific Knowledge',
      'Time Management',
    ];

    const matchedSkills = targetSkills.filter((ts) =>
      currentSkills.some(
        (cs) =>
          cs.toLowerCase().includes(ts.toLowerCase()) ||
          ts.toLowerCase().includes(cs.toLowerCase())
      )
    );

    const missingOrUnlistedSkills = targetSkills.filter((ts) => !matchedSkills.includes(ts));

    // Supporting actual JobNest jobs
    const supportingJobs = availableJobs
      .filter((j) => j.title.toLowerCase().includes(targetRole.toLowerCase()) || j.category.toLowerCase().includes('it') || j.category.toLowerCase().includes('retail'))
      .slice(0, 3)
      .map((j) => ({
        jobId: j.id,
        title: j.title,
        businessName: j.businessName || 'JobNest Employer',
        requiredSkills: j.requiredSkills || [],
      }));

    return {
      id: `skill_gap_${Date.now()}`,
      workerId: workerProfile.userId || 'guest',
      targetJobRole: targetRole,
      targetCategory: targetRole.includes('Developer') ? 'Information Technology' : 'Retail & Operations',
      currentSkills,
      matchedSkills,
      missingOrUnlistedSkills,
      suggestedLearningPriorities: missingOrUnlistedSkills.slice(0, 4).map((s) => `${s} fundamentals & hands-on practical application`),
      supportingJobs,
      createdAt: new Date().toISOString(),
    };
  }

  async generateJobDescription(params: {
    ownerId: string;
    businessId: string;
    title: string;
    category: string;
    employmentType: string;
    experience: string;
    education: string;
    skills: string[];
    salary: string;
    paymentFrequency: string;
    location: string;
    workingHours?: string;
    benefits: string[];
    responsibilities?: string;
  }): Promise<GeneratedJobDescription> {
    await new Promise((res) => setTimeout(res, 500));

    const overview = `We are hiring a dedicated and skilled ${params.title} to join our team in ${params.location}. This is a ${params.employmentType} role offering ₹${params.salary} per ${params.paymentFrequency.toLowerCase()}, with great opportunities for long-term growth and stability.`;

    const responsibilities = params.responsibilities
      ? params.responsibilities.split('\n').filter((l) => l.trim().length > 0)
      : [
          `Execute day-to-day operations aligned with ${params.title} responsibilities.`,
          `Ensure high standards of quality, customer satisfaction, and workplace collaboration.`,
          `Maintain clear communication with team members and management.`,
          `Adhere strictly to workplace safety, cleanliness, and business procedures.`,
        ];

    const workingDetails = `Location: ${params.location} | Shift: ${params.workingHours || 'Standard Shift'} | Employment Type: ${params.employmentType} | Compensation: ₹${params.salary} / ${params.paymentFrequency}`;

    return {
      id: `gen_desc_${Date.now()}`,
      ownerId: params.ownerId,
      businessId: params.businessId,
      jobTitle: params.title,
      generatedContent: {
        overview,
        responsibilities,
        requiredSkills: params.skills,
        qualifications: `Minimum education: ${params.education || 'Any'}. Prior experience: ${params.experience || 'Freshers welcome'}.`,
        workingDetails,
        benefits: params.benefits.length > 0 ? params.benefits : ['Standard workplace allowances'],
      },
      sourceFields: {
        title: params.title,
        category: params.category,
        employmentType: params.employmentType,
        experience: params.experience,
        skills: params.skills,
        salary: params.salary,
        paymentFrequency: params.paymentFrequency,
        location: params.location,
        benefits: params.benefits,
      },
      approvedByOwner: false,
      createdAt: new Date().toISOString(),
    };
  }

  async matchCandidates(
    job: JobPost,
    applications: JobApplication[],
    weights: AIMatchingWeights = DEFAULT_AI_MATCHING_WEIGHTS
  ): Promise<CandidateMatch[]> {
    await new Promise((res) => setTimeout(res, 200));

    return applications.map((app) => MatchingEngine.calculateCandidateMatch(job, app, weights));
  }

  async summarizeCandidate(candidate: JobApplication, job: JobPost): Promise<string> {
    await new Promise((res) => setTimeout(res, 200));

    const match = MatchingEngine.calculateCandidateMatch(job, candidate);
    return `Candidate ${candidate.workerName} scored ${match.overallScore}% compatibility for ${job.title}. Strengths: ${match.matchedSkills.length} matching skills (${match.matchedSkills.join(', ') || 'Foundational'}), situated in ${candidate.workerLocation || job.city}. Status: ${candidate.status}. (AI advisory summary grounded in applicant submission).`;
  }

  async generateInterviewQuestions(
    role: string,
    interviewType: 'HR' | 'Technical' | 'Managerial' | 'General',
    experienceLevel: string
  ): Promise<InterviewQuestion[]> {
    await new Promise((res) => setTimeout(res, 300));

    if (interviewType === 'Technical') {
      return [
        {
          id: 'q_tech_1',
          question: `Explain how you would handle an unexpected challenge or bug in a ${role} workflow.`,
          category: 'Technical',
          suggestedAnswerStructure: 'Use STAR method: Situation, Task, Action you took, and measurable Result.',
          technicalTopics: ['Problem Decomposition', 'Debugging / Troubleshooting', 'Verification'],
          tips: 'Be specific with tools and methods you used.',
        },
        {
          id: 'q_tech_2',
          question: `What core tools, software, or equipment do you rely on daily for ${role}?`,
          category: 'Technical',
          suggestedAnswerStructure: 'Mention the top 3 tools, your comfort level, and an example of a task completed.',
          technicalTopics: ['Tool Mastery', 'Efficiency', 'Best Practices'],
          tips: 'Highlight any keyboard shortcuts, checklists, or safety procedures you follow.',
        },
      ];
    } else if (interviewType === 'HR') {
      return [
        {
          id: 'q_hr_1',
          question: `Why are you interested in joining this company as a ${role}?`,
          category: 'HR',
          suggestedAnswerStructure: 'Connect your personal skills and career goals with the employer’s business reputation in Tamil Nadu.',
          technicalTopics: ['Company Knowledge', 'Motivation', 'Long-term Commitment'],
          tips: 'Show enthusiasm and demonstrate that you researched their business location.',
        },
        {
          id: 'q_hr_2',
          question: `Can you commit to the scheduled working hours and shift timing?`,
          category: 'HR',
          suggestedAnswerStructure: 'Confirm your availability clearly and mention your reliable commuting arrangement.',
          technicalTopics: ['Punctuality', 'Reliability', 'Work-Life Balance'],
          tips: 'Direct honesty about availability builds strong trust.',
        },
      ];
    } else {
      return [
        {
          id: 'q_gen_1',
          question: `Tell us about yourself and what makes you well-suited for ${role}.`,
          category: 'General',
          suggestedAnswerStructure: '2-minute summary: Education background, key skills, relevant experience or projects, and why you are excited.',
          technicalTopics: ['Communication', 'Self-Presentation'],
          tips: 'Keep it confident, polite, and relevant to the job opening.',
        },
        {
          id: 'q_gen_2',
          question: `Describe a situation where you had to work with a teammate to complete a tight deadline.`,
          category: 'General',
          suggestedAnswerStructure: 'Explain the goal, how you divided responsibilities, and how you communicated to finish on time.',
          technicalTopics: ['Collaboration', 'Time Management'],
          tips: 'Emphasize positive teamwork and mutual support.',
        },
      ];
    }
  }
}

/**
 * Http AI Provider for future Python FastAPI backend integration
 * Stubs endpoints: /ai/jobs/match, /ai/resume/analyze, etc.
 */
export class HttpAIProvider implements AIProvider {
  private baseUrl: string;

  constructor(baseUrl: string = '/api/ai') {
    this.baseUrl = baseUrl;
  }

  isDemoMode(): boolean {
    return false;
  }

  async matchJobs(
    profile: Partial<WorkerProfile>,
    jobs: JobPost[],
    weights: AIMatchingWeights = DEFAULT_AI_MATCHING_WEIGHTS
  ): Promise<AIJobMatch[]> {
    // In production, delegates to FastAPI backend POST /ai/jobs/match
    return new MockAIProvider().matchJobs(profile, jobs, weights);
  }

  async analyzeResume(
    fileInfo: { name: string; size: string; type: string },
    consentGiven: boolean,
    workerId: string
  ): Promise<ResumeAnalysis> {
    return new MockAIProvider().analyzeResume(fileInfo, consentGiven, workerId);
  }

  async careerAssistant(
    conversationId: string,
    message: string,
    workerProfile: Partial<WorkerProfile>,
    availableJobs: JobPost[]
  ): Promise<CareerMessage> {
    return new MockAIProvider().careerAssistant(conversationId, message, workerProfile, availableJobs);
  }

  async analyzeSkillGap(
    workerProfile: Partial<WorkerProfile>,
    targetRole: string,
    availableJobs: JobPost[]
  ): Promise<SkillGapAnalysis> {
    return new MockAIProvider().analyzeSkillGap(workerProfile, targetRole, availableJobs);
  }

  async generateJobDescription(params: any): Promise<GeneratedJobDescription> {
    return new MockAIProvider().generateJobDescription(params);
  }

  async matchCandidates(
    job: JobPost,
    applications: JobApplication[],
    weights: AIMatchingWeights = DEFAULT_AI_MATCHING_WEIGHTS
  ): Promise<CandidateMatch[]> {
    return new MockAIProvider().matchCandidates(job, applications, weights);
  }

  async summarizeCandidate(candidate: JobApplication, job: JobPost): Promise<string> {
    return new MockAIProvider().summarizeCandidate(candidate, job);
  }

  async generateInterviewQuestions(
    role: string,
    interviewType: any,
    experienceLevel: string
  ): Promise<InterviewQuestion[]> {
    return new MockAIProvider().generateInterviewQuestions(role, interviewType, experienceLevel);
  }
}
