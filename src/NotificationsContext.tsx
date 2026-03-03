import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import {
  getNotifications,
  markAsRead as markAsReadService,
  markAllAsRead as markAllAsReadService,
  sendNotification,
  subscribeToNotifications,
} from '../services/notifications';
import type { Notification } from '../lib/database.types';

// Interface compatible avec l'ancien code (NotificationPanel, NotificationToast, etc.)
interface NotificationsContextType {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (data: { candidateId: string; candidateName: string; jobTitle: string; jobId: string }) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  showToast: boolean;
  setShowToast: (show: boolean) => void;
  latestNotification: Notification | null;
}

const NotificationsContext = createContext<NotificationsContextType | undefined>(undefined);

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showToast, setShowToast]         = useState(false);
  const [latestNotification, setLatest]   = useState<Notification | null>(null);

  // Charge les notifications depuis Supabase quand l'user est connecté
  const load = useCallback(async () => {
    if (!user) { setNotifications([]); return; }
    try {
      const data = await getNotifications(user.id);
      setNotifications(data);
    } catch (err) {
      console.error('Erreur chargement notifications:', err);
    }
  }, [user]);

  useEffect(() => { load(); }, [load]);

  // Écoute les nouvelles notifications en temps réel via Supabase Realtime
  useEffect(() => {
    if (!user) return;

    const unsubscribe = subscribeToNotifications(user.id, (newNotif) => {
      setNotifications(prev => [newNotif, ...prev]);
      setLatest(newNotif);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 5000);
    });

    return unsubscribe;
  }, [user]);

  // Compatible avec l'ancien addNotification() utilisé dans le code staff
  const addNotification = async (data: {
    candidateId: string;
    candidateName: string;
    jobTitle: string;
    jobId: string;
  }) => {
    if (!user) return;
    try {
      await sendNotification(
        data.candidateId,
        'application_received',
        'Nouvelle candidature reçue',
        `${data.candidateName} a postulé pour : ${data.jobTitle}`,
        `/staff/applications`
      );
    } catch (err) {
      console.error('Erreur envoi notification:', err);
    }
  };

  const markAsRead = async (id: string) => {
    try {
      await markAsReadService(Number(id));
      setNotifications(prev =>
        prev.map(n => n.id === Number(id) ? { ...n, is_read: true } : n)
      );
    } catch (err) {
      console.error('Erreur markAsRead:', err);
    }
  };

  const markAllAsRead = async () => {
    if (!user) return;
    try {
      await markAllAsReadService(user.id);
      setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
    } catch (err) {
      console.error('Erreur markAllAsRead:', err);
    }
  };

  const unreadCount = notifications.filter(n => !n.is_read).length;

  return (
    <NotificationsContext.Provider
      value={{
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead,
        showToast,
        setShowToast,
        latestNotification,
      }}
    >
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationsContext);
  if (!context) throw new Error('useNotifications must be used within NotificationsProvider');
  return context;
}
