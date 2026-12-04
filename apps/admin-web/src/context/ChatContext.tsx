import React, { createContext, useContext, useState, useEffect } from 'react';
import { Conversation, Message, MessageAttachment } from '../types/hiring';
import { SEED_CONVERSATIONS, SEED_MESSAGES } from '../data/hiringMockData';
import { useAuth } from './AuthContext';
import { useNotification } from './NotificationContext';

interface ChatContextType {
  conversations: Conversation[];
  messages: Record<string, Message[]>;
  getOrCreateConversation: (params: {
    jobId: string;
    jobTitle: string;
    businessName: string;
    salary?: string;
    employmentType?: string;
    applicationId?: string;
    workerId: string;
    workerName: string;
    workerAvatar?: string;
    ownerId: string;
    ownerName?: string;
    ownerAvatar?: string;
    initialMessage?: string;
  }) => Conversation;
  sendMessage: (
    conversationId: string,
    messageText: string,
    senderId?: string,
    senderRole?: 'worker' | 'owner',
    senderName?: string,
    attachment?: MessageAttachment
  ) => Message;
  getMessagesForConversation: (conversationId: string) => Message[];
  getConversationById: (conversationId: string) => Conversation | undefined;
  getConversationsForUser: (userId?: string, role?: 'worker' | 'owner') => Conversation[];
  markConversationRead: (conversationId: string, readerRole?: 'worker' | 'owner') => void;
  getUnreadMessagesCount: (role?: 'worker' | 'owner') => number;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

const CONV_STORAGE_KEY = 'jobnest_conversations_v1';
const MSG_STORAGE_KEY = 'jobnest_messages_v1';

export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const { addNotification } = useNotification();

  const [conversations, setConversations] = useState<Conversation[]>(() => {
    try {
      const stored = localStorage.getItem(CONV_STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('Failed to parse conversations from localStorage:', e);
    }
    return SEED_CONVERSATIONS;
  });

  const [messages, setMessages] = useState<Record<string, Message[]>>(() => {
    try {
      const stored = localStorage.getItem(MSG_STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('Failed to parse messages from localStorage:', e);
    }
    return SEED_MESSAGES;
  });

  useEffect(() => {
    try {
      localStorage.setItem(CONV_STORAGE_KEY, JSON.stringify(conversations));
      localStorage.setItem(MSG_STORAGE_KEY, JSON.stringify(messages));
    } catch (e) {
      console.warn('Failed to persist chat state to localStorage:', e);
    }
  }, [conversations, messages]);

  const getOrCreateConversation = (params: {
    jobId: string;
    jobTitle: string;
    businessName: string;
    salary?: string;
    employmentType?: string;
    applicationId?: string;
    workerId: string;
    workerName: string;
    workerAvatar?: string;
    ownerId: string;
    ownerName?: string;
    ownerAvatar?: string;
    initialMessage?: string;
  }): Conversation => {
    const existing = conversations.find(
      (c) =>
        c.jobId === params.jobId &&
        c.workerId === params.workerId &&
        c.ownerId === params.ownerId
    );
    if (existing) return existing;

    const newConvId = `conv-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const newConv: Conversation = {
      id: newConvId,
      jobId: params.jobId,
      jobTitle: params.jobTitle,
      businessName: params.businessName,
      salary: params.salary || 'Competitive',
      employmentType: params.employmentType || 'Full-Time',
      applicationId: params.applicationId,
      workerId: params.workerId,
      workerName: params.workerName,
      workerAvatar: params.workerAvatar || params.workerName.slice(0, 2).toUpperCase(),
      ownerId: params.ownerId,
      ownerName: params.ownerName || `${params.businessName} Hiring Team`,
      ownerAvatar: params.ownerAvatar || params.businessName.slice(0, 2).toUpperCase(),
      lastMessageText: params.initialMessage || 'Conversation initiated.',
      lastMessageAt: new Date().toISOString(),
      unreadWorkerCount: 0,
      unreadOwnerCount: 0,
      createdAt: new Date().toISOString(),
    };

    setConversations((prev) => [newConv, ...prev]);

    if (params.initialMessage) {
      const initialMsg: Message = {
        id: `msg-${Date.now()}`,
        conversationId: newConvId,
        senderId: params.workerId,
        senderRole: 'worker',
        senderName: params.workerName,
        messageText: params.initialMessage,
        sentAt: new Date().toISOString(),
        deliveryStatus: 'sent',
      };
      setMessages((prev) => ({
        ...prev,
        [newConvId]: [initialMsg],
      }));
    }

    return newConv;
  };

  const sendMessage = (
    conversationId: string,
    messageText: string,
    senderId?: string,
    senderRole?: 'worker' | 'owner',
    senderName?: string,
    attachment?: MessageAttachment
  ): Message => {
    const activeRole = senderRole || user?.role || 'worker';
    const activeUserId = senderId || user?.id || (activeRole === 'owner' ? 'owner-demo' : 'worker-demo-1');
    const activeUserName = senderName || user?.name || (activeRole === 'owner' ? 'Arunachalam K (Employer)' : 'Sanjay Kumar');

    const newMsg: Message = {
      id: `msg-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      conversationId,
      senderId: activeUserId,
      senderRole: activeRole,
      senderName: activeUserName,
      messageText,
      attachmentReference: attachment,
      sentAt: new Date().toISOString(),
      deliveryStatus: 'sent',
    };

    // Update messages
    setMessages((prev) => ({
      ...prev,
      [conversationId]: [...(prev[conversationId] || []), newMsg],
    }));

    // Update conversation summary
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === conversationId) {
          return {
            ...c,
            lastMessageText: messageText || (attachment ? `📎 Attachment: ${attachment.name}` : ''),
            lastMessageAt: new Date().toISOString(),
            unreadWorkerCount: activeRole === 'owner' ? c.unreadWorkerCount + 1 : c.unreadWorkerCount,
            unreadOwnerCount: activeRole === 'worker' ? c.unreadOwnerCount + 1 : c.unreadOwnerCount,
          };
        }
        return c;
      })
    );

    // Trigger notification to the counterpart
    const targetRole = activeRole === 'worker' ? 'owner' : 'worker';
    addNotification({
      userId: targetRole === 'worker' ? 'worker-demo-1' : 'owner-demo',
      userRole: targetRole,
      type: 'MESSAGES',
      title: `New Message from ${activeUserName}`,
      body: messageText.length > 60 ? `${messageText.slice(0, 60)}...` : messageText,
      relatedConversationId: conversationId,
    });

    return newMsg;
  };

  const getMessagesForConversation = (conversationId: string): Message[] => {
    return messages[conversationId] || [];
  };

  const getConversationById = (conversationId: string): Conversation | undefined => {
    return conversations.find((c) => c.id === conversationId);
  };

  const getConversationsForUser = (
    userId?: string,
    role?: 'worker' | 'owner'
  ): Conversation[] => {
    const activeRole = role || user?.role || 'worker';
    const activeUserId = userId || user?.id || (activeRole === 'owner' ? 'owner-demo' : 'worker-demo-1');

    return conversations.filter((c) => {
      if (activeRole === 'owner') {
        return c.ownerId === activeUserId || c.ownerId === 'owner-demo' || c.ownerId === 'owner-corporate';
      }
      return c.workerId === activeUserId || c.workerId === 'worker-demo-1';
    });
  };

  const markConversationRead = (
    conversationId: string,
    readerRole?: 'worker' | 'owner'
  ) => {
    const activeRole = readerRole || user?.role || 'worker';
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === conversationId) {
          return {
            ...c,
            unreadWorkerCount: activeRole === 'worker' ? 0 : c.unreadWorkerCount,
            unreadOwnerCount: activeRole === 'owner' ? 0 : c.unreadOwnerCount,
          };
        }
        return c;
      })
    );

    // Also mark messages as read
    setMessages((prev) => {
      const list = prev[conversationId] || [];
      const updated = list.map((m) =>
        m.senderRole !== activeRole ? { ...m, deliveryStatus: 'read' as const, readAt: new Date().toISOString() } : m
      );
      return { ...prev, [conversationId]: updated };
    });
  };

  const getUnreadMessagesCount = (role?: 'worker' | 'owner'): number => {
    const activeRole = role || user?.role || 'worker';
    return conversations.reduce((total, c) => {
      return total + (activeRole === 'worker' ? c.unreadWorkerCount : c.unreadOwnerCount);
    }, 0);
  };

  return (
    <ChatContext.Provider
      value={{
        conversations,
        messages,
        getOrCreateConversation,
        sendMessage,
        getMessagesForConversation,
        getConversationById,
        getConversationsForUser,
        markConversationRead,
        getUnreadMessagesCount,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = (): ChatContextType => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};
