import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppNotification, NotificationType } from '../types/hiring';
import { SEED_NOTIFICATIONS } from '../data/hiringMockData';
import { useAuth } from './AuthContext';

interface NotificationContextType {
  notifications: AppNotification[];
  addNotification: (
    data: Omit<AppNotification, 'id' | 'isRead' | 'createdAt'>
  ) => AppNotification;
  markAsRead: (notificationId: string) => void;
  markAllAsRead: (userId?: string, role?: 'worker' | 'owner') => void;
  deleteNotification: (notificationId: string) => void;
  getUnreadCount: (userId?: string, role?: 'worker' | 'owner') => number;
  getNotificationsForUser: (
    userId?: string,
    role?: 'worker' | 'owner',
    filterType?: NotificationType | 'ALL'
  ) => AppNotification[];
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

const STORAGE_KEY = 'jobnest_notifications_v1';

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('Failed to parse notifications from localStorage:', e);
    }
    return SEED_NOTIFICATIONS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
    } catch (e) {
      console.warn('Failed to save notifications to localStorage:', e);
    }
  }, [notifications]);

  const addNotification = (
    data: Omit<AppNotification, 'id' | 'isRead' | 'createdAt'>
  ): AppNotification => {
    const newNotif: AppNotification = {
      ...data,
      id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      isRead: false,
      createdAt: new Date().toISOString(),
    };
    setNotifications((prev) => [newNotif, ...prev]);
    return newNotif;
  };

  const markAsRead = (notificationId: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notificationId ? { ...n, isRead: true } : n))
    );
  };

  const markAllAsRead = (userId?: string, role?: 'worker' | 'owner') => {
    const activeUserId = userId || user?.id || (role === 'owner' ? 'owner-demo' : 'worker-demo-1');
    const activeRole = role || user?.role || 'worker';
    setNotifications((prev) =>
      prev.map((n) => {
        if (
          n.userRole === 'all' ||
          n.userRole === activeRole ||
          n.userId === activeUserId
        ) {
          return { ...n, isRead: true };
        }
        return n;
      })
    );
  };

  const deleteNotification = (notificationId: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== notificationId));
  };

  const getUnreadCount = (userId?: string, role?: 'worker' | 'owner'): number => {
    const activeRole = role || user?.role || 'worker';
    const activeUserId = userId || user?.id || (activeRole === 'owner' ? 'owner-demo' : 'worker-demo-1');
    return notifications.filter(
      (n) =>
        !n.isRead &&
        (n.userRole === 'all' || n.userRole === activeRole || n.userId === activeUserId)
    ).length;
  };

  const getNotificationsForUser = (
    userId?: string,
    role?: 'worker' | 'owner',
    filterType: NotificationType | 'ALL' = 'ALL'
  ): AppNotification[] => {
    const activeRole = role || user?.role || 'worker';
    const activeUserId = userId || user?.id || (activeRole === 'owner' ? 'owner-demo' : 'worker-demo-1');
    return notifications.filter((n) => {
      const matchesUser =
        n.userRole === 'all' || n.userRole === activeRole || n.userId === activeUserId;
      if (!matchesUser) return false;
      if (filterType !== 'ALL' && n.type !== filterType) return false;
      return true;
    });
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        addNotification,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        getUnreadCount,
        getNotificationsForUser,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = (): NotificationContextType => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};
