import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { RegistrationProvider } from './context/RegistrationContext';
import { OwnerRegistrationProvider } from './context/OwnerRegistrationContext';
import { JobProvider } from './context/JobContext';
import { JobPostingProvider } from './context/JobPostingContext';
import { AdminProvider } from './context/AdminContext';
import { AIProviderComponent } from './context/AIContext';
import { Toast } from './components/common/Toast';
import { AutoTranslateBridge } from './components/common/AutoTranslateBridge';

// Complete Admin Web Dashboard Pages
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
import { AdminAIInsightsPage } from './pages/admin/AdminAIInsightsPage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppProvider>
          <RegistrationProvider>
            <OwnerRegistrationProvider>
              <JobProvider>
                <JobPostingProvider>
                  <AdminProvider>
                    <AIProviderComponent>
                      <AutoTranslateBridge />
                      <Toast />
                      <Routes>
                        <Route path="/" element={<Navigate to="/admin/overview" replace />} />
                        <Route path="/admin" element={<Navigate to="/admin/overview" replace />} />
                        <Route path="/admin/login" element={<AdminLoginPage />} />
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
                        <Route path="/admin/ai-insights" element={<AdminAIInsightsPage />} />
                        <Route path="/admin/audit-logs" element={<AdminAuditLogsPage />} />
                        <Route path="/admin/roles" element={<AdminRolesPage />} />
                        <Route path="/admin/settings" element={<AdminSettingsPage />} />
                        <Route path="*" element={<Navigate to="/admin/overview" replace />} />
                      </Routes>
                    </AIProviderComponent>
                  </AdminProvider>
                </JobPostingProvider>
              </JobProvider>
            </OwnerRegistrationProvider>
          </RegistrationProvider>
        </AppProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
