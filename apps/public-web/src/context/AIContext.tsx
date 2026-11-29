import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import {
  AIJobMatch,
  AIMatchingWeights,
  DEFAULT_AI_MATCHING_WEIGHTS,
  ResumeAnalysis,
  CareerConversation,
  CareerMessage,
  SkillGapAnalysis,
  GeneratedJobDescription,
  CandidateMatch,
  InterviewQuestion,
  AIFeatureConfig,
} from '../types/ai';
import { WorkerProfile } from '../types/registration';
import { JobPost, JobApplication } from '../types/jobs';
import { AIProvider, MockAIProvider, HttpAIProvider } from '../services/aiProvider';
import { useJobs } from './JobContext';
import { useRegistration } from './RegistrationContext';
import { useAuth } from './AuthContext';

interface AIUsageStats {
  jobMatchingRequests: number;
  resumeAnalysisRequests: number;
  careerAssistantRequests: number;
  jobDescriptionGenerations: number;
  candidateMatchingRequests: number;
  failedRequests: number;
  averageResponseTimeMs: number;
}

interface AIContextType {
  config: AIFeatureConfig;
  updateConfig: (updates: Partial<AIFeatureConfig>) => void;
  isDemoMode: boolean;

  // Worker Feature 1: Job Matching
  jobMatches: Map<string, AIJobMatch>;
  getJobMatch: (jobId: string) => AIJobMatch | undefined;
  refreshJobMatches: () => Promise<void>;
  isMatchingLoading: boolean;

  // Worker Feature 2: Resume Analyzer
  resumeAnalysis: ResumeAnalysis | null;
  analyzeResume: (
    fileInfo: { name: string; size: string; type: string },
    consentGiven: boolean
  ) => Promise<ResumeAnalysis>;
  clearResumeAnalysis: () => void;
  isAnalyzingResume: boolean;

  // Worker Feature 3 & 6: Career Assistant & Interview Prep
  activeConversation: CareerConversation | null;
  sendCareerMessage: (messageText: string) => Promise<void>;
  startNewCareerConversation: () => void;
  clearCareerConversation: () => void;
  isCareerAssistantLoading: boolean;

  // Worker Feature 4: Skill Gap Analyzer
  skillGapResult: SkillGapAnalysis | null;
  analyzeSkillGap: (targetRole: string) => Promise<SkillGapAnalysis>;
  isSkillGapLoading: boolean;

  // Owner Feature 5: Job Description Generator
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
  isGeneratingJobDesc: boolean;

  // Owner Feature 6 & 7: Candidate Matching & Summary
  getCandidateMatchesForJob: (job: JobPost, apps: JobApplication[]) => Promise<CandidateMatch[]>;
  summarizeCandidate: (candidate: JobApplication, job: JobPost) => Promise<string>;

  // Interview Question Generator
  getInterviewQuestions: (
    role: string,
    interviewType: 'HR' | 'Technical' | 'Managerial' | 'General',
    experienceLevel: string
  ) => Promise<InterviewQuestion[]>;

  // Admin AI Telemetry
  usageStats: AIUsageStats;
  recordAdminFeedback: (feature: string, feedback: string) => void;
}

const AIContext = createContext<AIContextType | undefined>(undefined);

const AI_CONFIG_KEY = 'jobnest_ai_config_v1';
const RESUME_ANALYSIS_KEY = 'jobnest_resume_analysis_v1';
const CAREER_CONV_KEY = 'jobnest_career_conv_v1';

export const AIProviderComponent: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { allJobs, applications } = useJobs();
  const { savedProfile } = useRegistration();
  const { user } = useAuth();
  const profile: Partial<WorkerProfile> = savedProfile || {};

  // AI Feature Config
  const [config, setConfig] = useState<AIFeatureConfig>(() => {
    try {
      const stored = localStorage.getItem(AI_CONFIG_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('Failed to parse AI config:', e);
    }
    return {
      aiEnabled: true,
      jobRecommendationsEnabled: true,
      resumeAnalyzerEnabled: true,
      careerAssistantEnabled: true,
      skillGapAnalyzerEnabled: true,
      jobDescriptionGenEnabled: true,
      candidateMatchingEnabled: true,
      demoMode: true,
      providerType: 'MOCK_DEMO',
      matchingWeights: DEFAULT_AI_MATCHING_WEIGHTS,
    };
  });

  const [usageStats, setUsageStats] = useState<AIUsageStats>({
    jobMatchingRequests: 142,
    resumeAnalysisRequests: 38,
    careerAssistantRequests: 95,
    jobDescriptionGenerations: 24,
    candidateMatchingRequests: 56,
    failedRequests: 0,
    averageResponseTimeMs: 240,
  });

  // Active AI Provider instance
  const aiProvider: AIProvider = useMemo(() => {
    if (config.providerType === 'HTTP_FASTAPI' && config.fastApiEndpoint) {
      return new HttpAIProvider(config.fastApiEndpoint);
    }
    return new MockAIProvider();
  }, [config.providerType, config.fastApiEndpoint]);

  // Matches cache
  const [jobMatches, setJobMatches] = useState<Map<string, AIJobMatch>>(new Map());
  const [isMatchingLoading, setIsMatchingLoading] = useState(false);

  // Resume state
  const [resumeAnalysis, setResumeAnalysis] = useState<ResumeAnalysis | null>(() => {
    try {
      const stored = localStorage.getItem(RESUME_ANALYSIS_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('Failed to parse saved resume analysis:', e);
    }
    return null;
  });
  const [isAnalyzingResume, setIsAnalyzingResume] = useState(false);

  // Career Assistant Conversation State
  const [activeConversation, setActiveConversation] = useState<CareerConversation | null>(() => {
    try {
      const stored = localStorage.getItem(CAREER_CONV_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('Failed to parse career conversation:', e);
    }
    return {
      id: 'default_conv',
      workerId: user?.id || 'guest',
      title: 'Career Discovery Chat',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages: [
        {
          id: 'welcome_msg',
          conversationId: 'default_conv',
          role: 'assistant',
          content:
            "Hello! I'm your Work Finder AI Career Assistant. How can I help you today? Ask me about jobs that match your skills, resume improvements, interview preparation, or career pathways in Tamil Nadu.",
          suggestedFollowUps: [
            'Which jobs suit my profile?',
            'How can I improve my resume?',
            'What skills should I learn?',
            'Help me prepare for an interview',
          ],
          createdAt: new Date().toISOString(),
        },
      ],
    };
  });
  const [isCareerAssistantLoading, setIsCareerAssistantLoading] = useState(false);

  // Skill gap state
  const [skillGapResult, setSkillGapResult] = useState<SkillGapAnalysis | null>(null);
  const [isSkillGapLoading, setIsSkillGapLoading] = useState(false);

  // Job description gen state
  const [isGeneratingJobDesc, setIsGeneratingJobDesc] = useState(false);

  // Persist config
  useEffect(() => {
    try {
      localStorage.setItem(AI_CONFIG_KEY, JSON.stringify(config));
    } catch (e) {
      console.warn('Failed to save AI config:', e);
    }
  }, [config]);

  // Persist resume analysis
  useEffect(() => {
    try {
      if (resumeAnalysis) {
        localStorage.setItem(RESUME_ANALYSIS_KEY, JSON.stringify(resumeAnalysis));
      } else {
        localStorage.removeItem(RESUME_ANALYSIS_KEY);
      }
    } catch (e) {
      console.warn('Failed to save resume analysis:', e);
    }
  }, [resumeAnalysis]);

  // Persist career conversation
  useEffect(() => {
    try {
      if (activeConversation) {
        localStorage.setItem(CAREER_CONV_KEY, JSON.stringify(activeConversation));
      }
    } catch (e) {
      console.warn('Failed to save career conversation:', e);
    }
  }, [activeConversation]);

  // Refresh job matches
  const refreshJobMatches = useCallback(async () => {
    if (!config.aiEnabled || !config.jobRecommendationsEnabled) return;
    setIsMatchingLoading(true);
    try {
      const results = await aiProvider.matchJobs(profile, allJobs, config.matchingWeights);
      const newMap = new Map<string, AIJobMatch>();
      results.forEach((match) => newMap.set(match.jobId, match));
      setJobMatches(newMap);
      setUsageStats((prev) => ({
        ...prev,
        jobMatchingRequests: prev.jobMatchingRequests + 1,
      }));
    } catch (err) {
      console.error('Job matching error:', err);
    } finally {
      setIsMatchingLoading(false);
    }
  }, [aiProvider, profile, allJobs, config.aiEnabled, config.jobRecommendationsEnabled, config.matchingWeights]);

  // Initial calculation when jobs or profile change
  useEffect(() => {
    if (allJobs.length > 0) {
      refreshJobMatches();
    }
  }, [allJobs.length, profile.preferredEmploymentType, profile.fullTimeProfessionalDetails?.skills?.length]);

  const getJobMatch = useCallback(
    (jobId: string) => {
      return jobMatches.get(jobId);
    },
    [jobMatches]
  );

  const updateConfig = (updates: Partial<AIFeatureConfig>) => {
    setConfig((prev) => ({ ...prev, ...updates }));
  };

  // Analyze Resume
  const analyzeResume = async (
    fileInfo: { name: string; size: string; type: string },
    consentGiven: boolean
  ): Promise<ResumeAnalysis> => {
    setIsAnalyzingResume(true);
    try {
      const res = await aiProvider.analyzeResume(fileInfo, consentGiven, user?.id || 'guest');
      setResumeAnalysis(res);
      setUsageStats((prev) => ({
        ...prev,
        resumeAnalysisRequests: prev.resumeAnalysisRequests + 1,
      }));
      return res;
    } finally {
      setIsAnalyzingResume(false);
    }
  };

  const clearResumeAnalysis = () => {
    setResumeAnalysis(null);
  };

  // Career Assistant Chat
  const sendCareerMessage = async (messageText: string) => {
    if (!messageText.trim()) return;

    const userMsg: CareerMessage = {
      id: `user_${Date.now()}`,
      conversationId: activeConversation?.id || 'default_conv',
      role: 'user',
      content: messageText.trim(),
      createdAt: new Date().toISOString(),
    };

    setActiveConversation((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        messages: [...prev.messages, userMsg],
        updatedAt: new Date().toISOString(),
      };
    });

    setIsCareerAssistantLoading(true);
    try {
      const aiReply = await aiProvider.careerAssistant(
        activeConversation?.id || 'default_conv',
        messageText,
        profile,
        allJobs
      );

      setActiveConversation((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          messages: [...prev.messages, aiReply],
          updatedAt: new Date().toISOString(),
        };
      });

      setUsageStats((prev) => ({
        ...prev,
        careerAssistantRequests: prev.careerAssistantRequests + 1,
      }));
    } catch (err) {
      console.error('Career assistant failed:', err);
    } finally {
      setIsCareerAssistantLoading(false);
    }
  };

  const startNewCareerConversation = () => {
    const newConv: CareerConversation = {
      id: `conv_${Date.now()}`,
      workerId: user?.id || 'guest',
      title: 'New Career Discussion',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages: [
        {
          id: `welcome_${Date.now()}`,
          conversationId: `conv_${Date.now()}`,
          role: 'assistant',
          content:
            "Started a new session. What would you like to explore? Feel free to ask about jobs, resume enhancements, or interview preparation.",
          suggestedFollowUps: [
            'Which jobs suit my profile?',
            'What skills should I learn?',
            'Help me prepare for an interview',
          ],
          createdAt: new Date().toISOString(),
        },
      ],
    };
    setActiveConversation(newConv);
  };

  const clearCareerConversation = () => {
    startNewCareerConversation();
  };

  // Skill Gap Analyzer
  const analyzeSkillGap = async (targetRole: string): Promise<SkillGapAnalysis> => {
    setIsSkillGapLoading(true);
    try {
      const res = await aiProvider.analyzeSkillGap(profile, targetRole, allJobs);
      setSkillGapResult(res);
      return res;
    } finally {
      setIsSkillGapLoading(false);
    }
  };

  // Job Description Generator
  const generateJobDescription = async (params: {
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
  }): Promise<GeneratedJobDescription> => {
    setIsGeneratingJobDesc(true);
    try {
      const res = await aiProvider.generateJobDescription(params);
      setUsageStats((prev) => ({
        ...prev,
        jobDescriptionGenerations: prev.jobDescriptionGenerations + 1,
      }));
      return res;
    } finally {
      setIsGeneratingJobDesc(false);
    }
  };

  // Candidate Matching
  const getCandidateMatchesForJob = async (
    job: JobPost,
    apps: JobApplication[]
  ): Promise<CandidateMatch[]> => {
    const res = await aiProvider.matchCandidates(job, apps, config.matchingWeights);
    setUsageStats((prev) => ({
      ...prev,
      candidateMatchingRequests: prev.candidateMatchingRequests + 1,
    }));
    return res;
  };

  const summarizeCandidate = async (candidate: JobApplication, job: JobPost): Promise<string> => {
    return aiProvider.summarizeCandidate(candidate, job);
  };

  const getInterviewQuestions = async (
    role: string,
    interviewType: 'HR' | 'Technical' | 'Managerial' | 'General',
    experienceLevel: string
  ): Promise<InterviewQuestion[]> => {
    return aiProvider.generateInterviewQuestions(role, interviewType, experienceLevel);
  };

  const recordAdminFeedback = (feature: string, feedback: string) => {
    console.log(`[Admin AI Feedback] ${feature}: ${feedback}`);
  };

  return (
    <AIContext.Provider
      value={{
        config,
        updateConfig,
        isDemoMode: config.demoMode,
        jobMatches,
        getJobMatch,
        refreshJobMatches,
        isMatchingLoading,
        resumeAnalysis,
        analyzeResume,
        clearResumeAnalysis,
        isAnalyzingResume,
        activeConversation,
        sendCareerMessage,
        startNewCareerConversation,
        clearCareerConversation,
        isCareerAssistantLoading,
        skillGapResult,
        analyzeSkillGap,
        isSkillGapLoading,
        generateJobDescription,
        isGeneratingJobDesc,
        getCandidateMatchesForJob,
        summarizeCandidate,
        getInterviewQuestions,
        usageStats,
        recordAdminFeedback,
      }}
    >
      {children}
    </AIContext.Provider>
  );
};

export const useAI = (): AIContextType => {
  const context = useContext(AIContext);
  if (!context) {
    throw new Error('useAI must be used within an AIProviderComponent');
  }
  return context;
};
