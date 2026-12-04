export interface AIMatchingWeights {
  skills: number; // default 30
  experience: number; // default 20
  education: number; // default 10
  location: number; // default 15
  salary: number; // default 10
  availability: number; // default 15
}

export const DEFAULT_AI_MATCHING_WEIGHTS: AIMatchingWeights = {
  skills: 30,
  experience: 20,
  education: 10,
  location: 15,
  salary: 10,
  availability: 15,
};

export interface MatchScoreBreakdown {
  overallScore: number; // 0 - 100
  skillScore: number; // 0 - 100
  experienceScore: number; // 0 - 100
  educationScore: number; // 0 - 100
  locationScore: number; // 0 - 100
  salaryScore: number; // 0 - 100
  availabilityScore: number; // 0 - 100
}

export interface AIJobMatch {
  id: string;
  workerId: string;
  jobId: string;
  overallScore: number; // 0 - 100
  skillScore: number;
  experienceScore: number;
  educationScore: number;
  locationScore: number;
  salaryScore: number;
  availabilityScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  explanations: string[];
  confidence: number; // 0 - 100 based on data completeness
  hardEligibilityPassed: boolean;
  hardEligibilityReason?: string;
  missingDataNotice?: string;
  generatedAt: string;
}

export interface ExtractedPersonalData {
  fullName?: string;
  email?: string;
  phone?: string;
  city?: string;
  summary?: string;
}

export interface ExtractedEducation {
  degree?: string;
  institution?: string;
  department?: string;
  graduationYear?: string;
  scoreOrGpa?: string;
}

export interface ExtractedExperience {
  company?: string;
  role?: string;
  duration?: string;
  responsibilities?: string[];
}

export interface ResumeQualityReview {
  heuristicScore: number; // advisory indicator (e.g. 78/100)
  missingSections: string[];
  clarityFeedback: string[];
  formattingFeedback: string[];
  strengths: string[];
  profileSuggestions: string[];
}

export interface ResumeAnalysis {
  id: string;
  workerId: string;
  sourceFileReference: {
    fileName: string;
    fileSize: string;
    fileType: string;
  };
  consentGiven: boolean;
  extractedPersonalData: ExtractedPersonalData;
  extractedEducation: ExtractedEducation;
  extractedExperience: ExtractedExperience[];
  extractedSkills: string[];
  qualityReview: ResumeQualityReview;
  analysisStatus: 'COMPLETED' | 'IN_PROGRESS' | 'FAILED';
  createdAt: string;
}

export interface CareerMessage {
  id: string;
  conversationId: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  groundedJobIds?: string[];
  suggestedFollowUps?: string[];
  createdAt: string;
}

export interface CareerConversation {
  id: string;
  workerId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: CareerMessage[];
}

export interface GeneratedJobDescription {
  id: string;
  ownerId: string;
  businessId: string;
  jobTitle: string;
  generatedContent: {
    overview: string;
    responsibilities: string[];
    requiredSkills: string[];
    qualifications: string;
    workingDetails: string;
    benefits: string[];
  };
  sourceFields: {
    title: string;
    category: string;
    employmentType: string;
    experience: string;
    skills: string[];
    salary: string;
    paymentFrequency: string;
    location: string;
    benefits: string[];
  };
  approvedByOwner: boolean;
  createdAt: string;
}

export interface CandidateMatch {
  id: string;
  jobId: string;
  applicationId: string;
  workerId: string;
  candidateName: string;
  candidateRole: string;
  candidateEducation: string;
  candidateExperience: string;
  overallScore: number;
  scoreBreakdown: MatchScoreBreakdown;
  matchedSkills: string[];
  missingSkills: string[];
  matchExplanation: string[];
  missingRequirements: string[];
  confidence: number;
  generatedAt: string;
}

export interface SkillGapAnalysis {
  id: string;
  workerId: string;
  targetJobRole: string;
  targetCategory: string;
  currentSkills: string[];
  matchedSkills: string[];
  missingOrUnlistedSkills: string[];
  suggestedLearningPriorities: string[];
  supportingJobs: {
    jobId: string;
    title: string;
    businessName: string;
    requiredSkills: string[];
  }[];
  createdAt: string;
}

export interface InterviewQuestion {
  id: string;
  question: string;
  category: 'HR' | 'Technical' | 'Managerial' | 'General';
  suggestedAnswerStructure: string;
  technicalTopics: string[];
  tips: string;
}

export interface InterviewFeedback {
  clarityRating: string;
  relevanceFeedback: string;
  strengths: string[];
  improvementAreas: string[];
}

export interface AIFeatureConfig {
  aiEnabled: boolean;
  jobRecommendationsEnabled: boolean;
  resumeAnalyzerEnabled: boolean;
  careerAssistantEnabled: boolean;
  skillGapAnalyzerEnabled: boolean;
  jobDescriptionGenEnabled: boolean;
  candidateMatchingEnabled: boolean;
  demoMode: boolean; // True when using deterministic MockAIProvider
  providerType: 'MOCK_DEMO' | 'HTTP_FASTAPI';
  fastApiEndpoint?: string;
  matchingWeights: AIMatchingWeights;
}
