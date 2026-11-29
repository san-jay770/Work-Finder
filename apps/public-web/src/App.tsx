import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { RegistrationProvider } from './context/RegistrationContext';
import { OwnerRegistrationProvider } from './context/OwnerRegistrationContext';
import { Toast } from './components/common/Toast';

// Phase 1 Screens
import { SplashPage } from './pages/SplashPage';
import { LanguagePage } from './pages/LanguagePage';
import { RoleSelectionPage } from './pages/RoleSelectionPage';
import { WorkerLoginPage } from './pages/WorkerLoginPage';
import { OwnerLoginPage } from './pages/OwnerLoginPage';
import { WorkerJobTypePage } from './pages/WorkerJobTypePage';
import { FullTimeJobDetailsPage } from './pages/FullTimeJobDetailsPage';
import { PartTimeJobDetailsPage } from './pages/PartTimeJobDetailsPage';
import { ProfileSetupLoadingPage } from './pages/ProfileSetupLoadingPage';
import { FullTimeHomePage } from './pages/FullTimeHomePage';
import { PartTimeHomePage } from './pages/PartTimeHomePage';
import { OwnerHomePage } from './pages/OwnerHomePage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { JobDetailsPage } from './pages/JobDetailsPage';

// Phase 2: Complete Worker Registration System Screens
import { PersonalInfoStep } from './pages/registration/PersonalInfoStep';
import { EducationStep } from './pages/registration/EducationStep';
import { PartTimePreferencesStep } from './pages/registration/PartTimePreferencesStep';
import { FullTimeProfessionalStep } from './pages/registration/FullTimeProfessionalStep';
import { LocationStep } from './pages/registration/LocationStep';
import { ReviewProfileStep } from './pages/registration/ReviewProfileStep';
import { ProfileCreatedSuccessPage } from './pages/registration/ProfileCreatedSuccessPage';

// Phase 3: Complete Owner Registration and Business Verification Screens
import { OwnerPersonalInfoStep } from './pages/ownerRegistration/OwnerPersonalInfoStep';
import { BusinessTypeStep } from './pages/ownerRegistration/BusinessTypeStep';
import { BusinessDetailsStep } from './pages/ownerRegistration/BusinessDetailsStep';
import { BusinessLocationStep } from './pages/ownerRegistration/BusinessLocationStep';
import { BusinessVerificationStep } from './pages/ownerRegistration/BusinessVerificationStep';
import { OwnerReviewStep } from './pages/ownerRegistration/OwnerReviewStep';
import { OwnerSuccessPage } from './pages/ownerRegistration/OwnerSuccessPage';

// Phase 4: Complete Job Posting, Quick Hire and Advanced Hire System
import { JobProvider } from './context/JobContext';
import { JobPostingProvider } from './context/JobPostingContext';
import { JobPostingModeSelectPage } from './pages/jobs/JobPostingModeSelectPage';
import { QuickHireWizardPage } from './pages/jobs/QuickHireWizardPage';
import { AdvancedHireWizardPage } from './pages/jobs/AdvancedHireWizardPage';
import { JobPreviewPage } from './pages/jobs/JobPreviewPage';
import { OwnerMyJobsPage } from './pages/jobs/OwnerMyJobsPage';

// Phase 5: Complete Worker Job Discovery, Nearby Map, Search, Filters and Application System
import { DiscoveryProvider } from './context/DiscoveryContext';
import { WorkerJobSearchPage } from './pages/discovery/WorkerJobSearchPage';
import { WorkerJobFiltersPage } from './pages/discovery/WorkerJobFiltersPage';
import { WorkerNearbyMapPage } from './pages/discovery/WorkerNearbyMapPage';
import { WorkerJobDetailsPage } from './pages/discovery/WorkerJobDetailsPage';
import { WorkerJobApplyPage } from './pages/discovery/WorkerJobApplyPage';
import { WorkerApplicationSuccessPage } from './pages/discovery/WorkerApplicationSuccessPage';
import { WorkerSavedJobsPage } from './pages/discovery/WorkerSavedJobsPage';
import { WorkerAppliedJobsPage } from './pages/discovery/WorkerAppliedJobsPage';

// Phase 6: Complete Hiring Management, Applicant Tracking, Interview Scheduling, Chat and Notifications
import { NotificationProvider } from './context/NotificationContext';
import { ChatProvider } from './context/ChatContext';
import { HiringProvider } from './context/HiringContext';
import { OwnerApplicantsPage } from './pages/owner/OwnerApplicantsPage';
import { OwnerApplicationDetailsPage } from './pages/owner/OwnerApplicationDetailsPage';
import { OwnerCandidateProfilePage } from './pages/owner/OwnerCandidateProfilePage';
import { OwnerInterviewsPage } from './pages/owner/OwnerInterviewsPage';
import { WorkerInterviewsPage } from './pages/worker/WorkerInterviewsPage';
import { WorkerApplicationDetailsPage } from './pages/worker/WorkerApplicationDetailsPage';
import { MessagesPage } from './pages/chat/MessagesPage';
import { NotificationsPage } from './pages/notifications/NotificationsPage';

// Phase 7: Complete Admin Web Dashboard and Platform Management System
import { AdminProvider } from './context/AdminContext';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminOverviewPage } from './pages/admin/AdminOverviewPage';
import { AdminWorkersPage } from './pages/admin/AdminWorkersPage';
import { AdminOwnersPage } from './pages/admin/AdminOwnersPage';
import { AdminBusinessesPage } from './pages/admin/AdminBusinessesPage';
import { AdminVerificationsPage } from './pages/admin/AdminVerificationsPage';
import { AdminJobsPage } from './pages/admin/AdminJobsPage';
import { AdminModerationPage } from './pages/admin/AdminModerationPage';
import { AdminApplicationsPage } from './pages/admin/AdminApplicationsPage';
import { AdminReportsPage } from './pages/admin/AdminReportsPage';
import { AdminCategoriesPage } from './pages/admin/AdminCategoriesPage';
import { AdminSkillsPage } from './pages/admin/AdminSkillsPage';
import { AdminLocationsPage } from './pages/admin/AdminLocationsPage';
import { AdminNotificationsPage } from './pages/admin/AdminNotificationsPage';
import { AdminAnalyticsPage } from './pages/admin/AdminAnalyticsPage';
import { AdminAuditLogsPage } from './pages/admin/AdminAuditLogsPage';
import { AdminRolesPage } from './pages/admin/AdminRolesPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';

// Phase 8: Complete AI Intelligence and Smart Job Matching System
import { AIProviderComponent } from './context/AIContext';
import { WorkerResumeAnalyzerPage } from './pages/worker/WorkerResumeAnalyzerPage';
import { WorkerCareerAssistantPage } from './pages/worker/WorkerCareerAssistantPage';
import { WorkerSkillGapAnalyzerPage } from './pages/worker/WorkerSkillGapAnalyzerPage';
import { OwnerAIJobDescriptionPage } from './pages/owner/OwnerAIJobDescriptionPage';
import { OwnerAIHiringAssistantPage } from './pages/owner/OwnerAIHiringAssistantPage';
import { OwnerCandidateMatchingPage } from './pages/owner/OwnerCandidateMatchingPage';
import { AdminAIInsightsPage } from './pages/admin/AdminAIInsightsPage';

// Phase 11: Production Hardening, Legal, Settings & Account Deletion (Google Play & DPDP)
import { PrivacyPolicyPage } from './pages/legal/PrivacyPolicyPage';
import { TermsPage } from './pages/legal/TermsPage';
import { AccountDeletionPage } from './pages/legal/AccountDeletionPage';
import { WorkerSettingsPage } from './pages/worker/WorkerSettingsPage';
import { OwnerSettingsPage } from './pages/owner/OwnerSettingsPage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppProvider>
          <RegistrationProvider>
            <OwnerRegistrationProvider>
              <JobProvider>
                <JobPostingProvider>
                  <DiscoveryProvider>
                    <NotificationProvider>
                      <ChatProvider>
                        <HiringProvider>
                          <AdminProvider>
                            <AIProviderComponent>
                              <Toast />
                              <Routes>
                              {/* Root redirects to Splash */}
                              <Route path="/" element={<Navigate to="/splash" replace />} />

                              {/* Screen 1: Splash Screen */}
                              <Route path="/splash" element={<SplashPage />} />

                              {/* Screen 2: Language Selection */}
                              <Route path="/language" element={<LanguagePage />} />

                              {/* Role Selection (Worker vs Owner) */}
                              <Route path="/select-role" element={<RoleSelectionPage />} />

                              {/* Auth Flows */}
                              <Route path="/login/worker" element={<WorkerLoginPage />} />
                              <Route path="/login/owner" element={<OwnerLoginPage />} />

                              {/* Select Job Type (Full-Time vs Part-Time) */}
                              <Route path="/worker/select-job-type" element={<WorkerJobTypePage />} />

                              {/* PHASE 2: Complete Worker Registration Wizard (Steps 1-5) */}
                              <Route path="/worker/register/personal" element={<PersonalInfoStep />} />
                              <Route path="/worker/register/education" element={<EducationStep />} />
                              <Route path="/worker/register/part-time-preferences" element={<PartTimePreferencesStep />} />
                              <Route path="/worker/register/full-time-professional" element={<FullTimeProfessionalStep />} />
                              <Route path="/worker/register/location" element={<LocationStep />} />
                              <Route path="/worker/register/review" element={<ReviewProfileStep />} />
                              <Route path="/worker/profile-created" element={<ProfileCreatedSuccessPage />} />

                              {/* PHASE 3: Complete Owner Registration and Business Verification (Steps 1-6) */}
                              <Route path="/owner/register/personal" element={<OwnerPersonalInfoStep />} />
                              <Route path="/owner/register/business-type" element={<BusinessTypeStep />} />
                              <Route path="/owner/register/business-details" element={<BusinessDetailsStep />} />
                              <Route path="/owner/register/location" element={<BusinessLocationStep />} />
                              <Route path="/owner/register/verification" element={<BusinessVerificationStep />} />
                              <Route path="/owner/register/review" element={<OwnerReviewStep />} />
                              <Route path="/owner/register/success" element={<OwnerSuccessPage />} />

                              {/* PHASE 4: Complete Job Posting System */}
                              <Route path="/owner/jobs/create" element={<JobPostingModeSelectPage />} />
                              <Route path="/owner/jobs/quick-hire" element={<QuickHireWizardPage />} />
                              <Route path="/owner/jobs/advanced-hire" element={<AdvancedHireWizardPage />} />
                              <Route path="/owner/jobs/preview/:jobId" element={<JobPreviewPage />} />
                              <Route path="/owner/jobs" element={<OwnerMyJobsPage />} />

                              {/* Legacy Onboarding Paths for Direct Reference */}
                              <Route path="/onboarding/full-time" element={<FullTimeJobDetailsPage />} />
                              <Route path="/onboarding/part-time" element={<PartTimeJobDetailsPage />} />
                              <Route path="/profile-setup" element={<ProfileSetupLoadingPage />} />

                              {/* Home Screens */}
                              <Route path="/home/worker/full-time" element={<FullTimeHomePage />} />
                              <Route path="/home/worker/part-time" element={<PartTimeHomePage />} />
                              <Route path="/home/owner" element={<OwnerHomePage />} />

                              {/* Job Details Page */}
                              <Route path="/job/:id" element={<JobDetailsPage />} />

                              {/* PHASE 5: Complete Worker Job Discovery, Nearby Map, Search, Filters and Application System */}
                              <Route path="/worker/search" element={<WorkerJobSearchPage />} />
                              <Route path="/worker/search/filters" element={<WorkerJobFiltersPage />} />
                              <Route path="/worker/nearby" element={<WorkerNearbyMapPage />} />
                              <Route path="/worker/jobs" element={<WorkerJobSearchPage />} />
                              <Route path="/worker/jobs/:jobId" element={<WorkerJobDetailsPage />} />
                              <Route path="/worker/jobs/:jobId/apply" element={<WorkerJobApplyPage />} />
                              <Route path="/worker/applications/success/:applicationId" element={<WorkerApplicationSuccessPage />} />
                              <Route path="/worker/saved" element={<WorkerSavedJobsPage />} />
                              <Route path="/worker/applied" element={<WorkerAppliedJobsPage />} />

                              {/* PHASE 6: Complete Hiring Management, Interviews, Chat & Notifications */}
                              <Route path="/owner/applicants" element={<OwnerApplicantsPage />} />
                              <Route path="/owner/applicants/:applicationId" element={<OwnerApplicationDetailsPage />} />
                              <Route path="/owner/candidates/:candidateId" element={<OwnerCandidateProfilePage />} />
                              <Route path="/owner/interviews" element={<OwnerInterviewsPage />} />
                              <Route path="/owner/interviews/:interviewId" element={<OwnerInterviewsPage />} />
                              <Route path="/owner/messages" element={<MessagesPage role="owner" />} />
                              <Route path="/owner/messages/:conversationId" element={<MessagesPage role="owner" />} />

                              {/* Worker Routes */}
                              <Route path="/worker/applications/:applicationId" element={<WorkerApplicationDetailsPage />} />
                              <Route path="/worker/interviews" element={<WorkerInterviewsPage />} />
                              <Route path="/worker/messages" element={<MessagesPage role="worker" />} />
                              <Route path="/worker/messages/:conversationId" element={<MessagesPage role="worker" />} />
                              <Route path="/worker/settings" element={<WorkerSettingsPage />} />

                              {/* Owner Settings */}
                              <Route path="/owner/settings" element={<OwnerSettingsPage />} />

                              {/* Common Notifications */}
                              <Route path="/notifications" element={<NotificationsPage />} />

                              {/* Legal & Compliance (Google Play & India DPDP Act) */}
                              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                              <Route path="/terms" element={<TermsPage />} />
                              <Route path="/delete-account" element={<AccountDeletionPage />} />

                              {/* PHASE 7: Complete Admin Web Dashboard and Platform Management System */}
                              <Route path="/admin/login" element={<AdminLoginPage />} />
                              <Route path="/admin" element={<Navigate to="/admin/overview" replace />} />
                              <Route path="/admin/overview" element={<AdminOverviewPage />} />
                              <Route path="/admin/workers" element={<AdminWorkersPage />} />
                              <Route path="/admin/workers/:workerId" element={<AdminWorkersPage />} />
                              <Route path="/admin/owners" element={<AdminOwnersPage />} />
                              <Route path="/admin/owners/:ownerId" element={<AdminOwnersPage />} />
                              <Route path="/admin/businesses" element={<AdminBusinessesPage />} />
                              <Route path="/admin/businesses/:businessId" element={<AdminBusinessesPage />} />
                              <Route path="/admin/verifications" element={<AdminVerificationsPage />} />
                              <Route path="/admin/verifications/:verificationId" element={<AdminVerificationsPage />} />
                              <Route path="/admin/jobs" element={<AdminJobsPage />} />
                              <Route path="/admin/jobs/:jobId" element={<AdminJobsPage />} />
                              <Route path="/admin/moderation" element={<AdminModerationPage />} />
                              <Route path="/admin/applications" element={<AdminApplicationsPage />} />
                              <Route path="/admin/reports" element={<AdminReportsPage />} />
                              <Route path="/admin/categories" element={<AdminCategoriesPage />} />
                              <Route path="/admin/skills" element={<AdminSkillsPage />} />
                              <Route path="/admin/locations" element={<AdminLocationsPage />} />
                              <Route path="/admin/notifications" element={<AdminNotificationsPage />} />
                              <Route path="/admin/analytics" element={<AdminAnalyticsPage />} />
                              <Route path="/admin/audit-logs" element={<AdminAuditLogsPage />} />
                              <Route path="/admin/roles" element={<AdminRolesPage />} />
                              <Route path="/admin/settings" element={<AdminSettingsPage />} />

                              {/* PHASE 8: Complete AI Intelligence and Smart Job Matching System */}
                              {/* Worker AI Features */}
                              <Route path="/worker/resume-analyzer" element={<WorkerResumeAnalyzerPage />} />
                              <Route path="/worker/career-assistant" element={<WorkerCareerAssistantPage />} />
                              <Route path="/worker/skill-gap-analyzer" element={<WorkerSkillGapAnalyzerPage />} />

                              {/* Owner AI Features */}
                              <Route path="/owner/ai/job-description" element={<OwnerAIJobDescriptionPage />} />
                              <Route path="/owner/ai-hiring-assistant" element={<OwnerAIHiringAssistantPage />} />
                              <Route path="/owner/jobs/:jobId/candidates" element={<OwnerCandidateMatchingPage />} />

                              {/* Admin AI Features */}
                              <Route path="/admin/ai-insights" element={<AdminAIInsightsPage />} />

                              {/* Catch-all */}
                              <Route path="*" element={<Navigate to="/splash" replace />} />
                            </Routes>
                          </AIProviderComponent>
                        </AdminProvider>
                        </HiringProvider>
                      </ChatProvider>
                    </NotificationProvider>
                  </DiscoveryProvider>
                </JobPostingProvider>
              </JobProvider>
            </OwnerRegistrationProvider>
          </RegistrationProvider>
        </AppProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
