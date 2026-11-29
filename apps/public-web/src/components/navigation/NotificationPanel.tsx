import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, CheckCheck, Briefcase, Sparkles, Clock, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../common/Modal';

export const NotificationPanel: React.FC = () => {
  const navigate = useNavigate();
  const {
    isNotificationPanelOpen,
    setIsNotificationPanelOpen,
    notifications,
    markAllNotificationsRead,
  } = useApp();

  return (
    <Modal
      isOpen={isNotificationPanelOpen}
      onClose={() => setIsNotificationPanelOpen(false)}
      title="Notifications"
    >
      <div className="space-y-3 mt-2">
        <div className="flex justify-between items-center pb-2 border-b border-[#E1EAE5]">
          <span className="text-xs text-[#718078]">
            {notifications.filter((n) => !n.read).length} unread updates
          </span>
          <button
            onClick={markAllNotificationsRead}
            className="text-xs font-semibold text-[#008C52] hover:underline flex items-center gap-1"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            Mark all as read
          </button>
        </div>

        <div className="divide-y divide-[#E1EAE5]/60 max-h-[350px] overflow-y-auto">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`py-3 flex gap-3 ${n.read ? 'opacity-70' : 'bg-[#F1FAF5]/40 -mx-2 px-2 rounded-lg'}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  n.type === 'job'
                    ? 'bg-[#E7F6EE] text-[#008C52]'
                    : n.type === 'application'
                    ? 'bg-blue-50 text-blue-600'
                    : 'bg-amber-50 text-amber-600'
                }`}
              >
                {n.type === 'job' ? (
                  <Briefcase className="w-4 h-4" />
                ) : n.type === 'application' ? (
                  <Sparkles className="w-4 h-4" />
                ) : (
                  <Bell className="w-4 h-4" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className="text-xs font-bold text-[#17231D]">{n.title}</h4>
                  <span className="text-[10px] text-[#718078] flex items-center gap-0.5">
                    <Clock className="w-2.5 h-2.5" /> {n.time}
                  </span>
                </div>
                <p className="text-xs text-[#718078] mt-0.5 leading-relaxed">{n.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-[#E1EAE5]">
          <button
            onClick={() => {
              setIsNotificationPanelOpen(false);
              navigate('/notifications');
            }}
            className="w-full py-2 bg-[#E7F6EE] text-[#006B40] text-xs font-bold rounded-xl hover:bg-[#D1EFE0] transition text-center flex items-center justify-center gap-1.5"
          >
            <span>Open All Notifications Center</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </Modal>
  );
};
