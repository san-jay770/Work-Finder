import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  CheckCheck,
  Trash2,
  Briefcase,
  Calendar,
  MessageSquare,
  ShieldCheck,
  User,
  ArrowRight,
  Filter,
  CheckCircle,
  Clock,
  Sparkles,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { TopHeader } from '../../components/navigation/TopHeader';
import { BottomNavigation } from '../../components/navigation/BottomNavigation';
import { useNotification } from '../../context/NotificationContext';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { NotificationType, AppNotification } from '../../types/hiring';

export const NotificationsPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useApp();
  const {
    getNotificationsForUser,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    getUnreadCount,
  } = useNotification();

  const activeRole = user?.role || 'worker';
  const [activeTab, setActiveTab] = useState<NotificationType | 'ALL'>('ALL');

  const notifications = getNotificationsForUser(user?.id, activeRole, activeTab);
  const unreadCount = getUnreadCount(user?.id, activeRole);

  const tabs: { id: NotificationType | 'ALL'; label: string }[] = [
    { id: 'ALL', label: 'All' },
    { id: 'APPLICATIONS', label: 'Applications' },
    { id: 'INTERVIEWS', label: 'Interviews' },
    { id: 'MESSAGES', label: 'Messages' },
    { id: 'JOBS', label: 'Jobs' },
    { id: 'ACCOUNT', label: 'Account' },
  ];

  const handleOpenRelated = (n: AppNotification) => {
    markAsRead(n.id);

    if (n.relatedConversationId) {
      const base = activeRole === 'owner' ? '/owner/messages' : '/worker/messages';
      navigate(`${base}/${n.relatedConversationId}`);
    } else if (n.relatedInterviewId) {
      const base = activeRole === 'owner' ? '/owner/interviews' : '/worker/interviews';
      navigate(base);
    } else if (n.relatedApplicationId) {
      if (activeRole === 'owner') {
        navigate(`/owner/applicants/${n.relatedApplicationId}`);
      } else {
        navigate(`/worker/applications/${n.relatedApplicationId}`);
      }
    } else if (n.relatedJobId) {
      if (activeRole === 'owner') {
        navigate('/owner/jobs');
      } else {
        navigate(`/worker/jobs/${n.relatedJobId}`);
      }
    }
  };

  const getCategoryIcon = (type: NotificationType) => {
    switch (type) {
      case 'APPLICATIONS':
        return {
          icon: Briefcase,
          style: 'bg-emerald-50 text-[#008C52] border-emerald-200',
        };
      case 'INTERVIEWS':
        return {
          icon: Calendar,
          style: 'bg-teal-50 text-teal-700 border-teal-200',
        };
      case 'MESSAGES':
        return {
          icon: MessageSquare,
          style: 'bg-blue-50 text-blue-700 border-blue-200',
        };
      case 'JOBS':
        return {
          icon: Sparkles,
          style: 'bg-amber-50 text-amber-700 border-amber-200',
        };
      case 'ACCOUNT':
        return {
          icon: ShieldCheck,
          style: 'bg-purple-50 text-purple-700 border-purple-200',
        };
      default:
        return {
          icon: Bell,
          style: 'bg-gray-50 text-[#718078] border-gray-200',
        };
    }
  };

  return (
    <ResponsiveContainer>
      <TopHeader showRoleBadge subtitle="Notifications Center" />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto pb-20">
        <div className="p-4 sm:p-5 space-y-4">
          {/* Header Title & Mark All Read */}
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#008C52] bg-[#E7F6EE] px-2.5 py-0.5 rounded-full inline-block mb-1">
                Updates & Alerts
              </span>
              <h1 className="text-xl font-black text-[#17231D] tracking-tight flex items-center gap-2">
                <span>Notifications</span>
                {unreadCount > 0 && (
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#008C52] text-white">
                    {unreadCount} new
                  </span>
                )}
              </h1>
            </div>

            {unreadCount > 0 && (
              <button
                onClick={() => {
                  markAllAsRead(user?.id, activeRole);
                  showToast('All notifications marked as read.');
                }}
                className="text-xs font-bold text-[#008C52] hover:underline flex items-center gap-1"
              >
                <CheckCheck className="w-4 h-4" />
                <span>Mark All Read</span>
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div
            data-no-swipe="true"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none touch-pan-x"
          >
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition ${
                    isSelected
                      ? 'bg-[#008C52] text-white shadow-xs'
                      : 'bg-white border border-[#E1EAE5] text-[#718078] hover:text-[#17231D]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Notifications List */}
          <div className="space-y-3">
            {notifications.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-2xl border border-[#E1EAE5] space-y-2">
                <div className="w-12 h-12 rounded-full bg-[#F1FAF5] text-[#008C52] flex items-center justify-center mx-auto">
                  <Bell className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold text-[#17231D]">No Notifications</h3>
                <p className="text-xs text-[#718078] max-w-xs mx-auto">
                  You are all caught up! Updates regarding applications, interview schedules, and employer messages will appear here.
                </p>
              </div>
            ) : (
              notifications.map((n) => {
                const { icon: Icon, style } = getCategoryIcon(n.type);
                const hasAction = !!(
                  n.relatedApplicationId ||
                  n.relatedInterviewId ||
                  n.relatedConversationId ||
                  n.relatedJobId
                );

                return (
                  <div
                    key={n.id}
                    className={`p-4 rounded-2xl border transition space-y-2.5 ${
                      n.isRead
                        ? 'bg-white border-[#E1EAE5]'
                        : 'bg-[#F1FAF5]/60 border-[#13A66A]/30 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${style}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <h4 className="text-xs font-bold text-[#17231D] truncate">
                            {n.title}
                          </h4>
                          <span className="text-[10px] text-[#718078] shrink-0">
                            {new Date(n.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                          </span>
                        </div>

                        <p className="text-xs text-[#718078] mt-1 leading-relaxed">
                          {n.body}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Actions */}
                    <div className="flex items-center justify-between pt-2 border-t border-[#F1FAF5] text-xs">
                      {hasAction ? (
                        <button
                          onClick={() => handleOpenRelated(n)}
                          className="font-bold text-[#008C52] hover:underline flex items-center gap-1"
                        >
                          <span>Open Related Details</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <span />
                      )}

                      <div className="flex items-center gap-3">
                        {!n.isRead && (
                          <button
                            onClick={() => markAsRead(n.id)}
                            className="font-semibold text-[#718078] hover:text-[#008C52]"
                          >
                            Mark Read
                          </button>
                        )}
                        <button
                          onClick={() => deleteNotification(n.id)}
                          className="text-[#718078] hover:text-red-600 transition"
                          title="Delete notification"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      <BottomNavigation role={activeRole} />
    </ResponsiveContainer>
  );
};
