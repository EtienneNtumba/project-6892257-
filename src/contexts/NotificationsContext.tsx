import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { getNotifications, markAsRead as markAsReadSvc, markAllAsRead as markAllAsReadSvc, sendNotification, subscribeToNotifications } from '../services/notifications';
import type { Notification } from '../lib/database.types';

interface NotificationsContextType {
  notifications: Notification[]; unreadCount: number;
  addNotification: (data: { candidateId: string; candidateName: string; jobTitle: string; jobId: string }) => void;
  markAsRead: (id: string) => void; markAllAsRead: () => void;
  showToast: boolean; setShowToast: (show: boolean) => void;
  latestNotification: Notification | null;
}

const NotificationsContext = createContext<NotificationsContextType | undefined>(undefined);

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showToast, setShowToast]         = useState(false);
  const [latestNotification, setLatest]   = useState<Notification | null>(null);

  const load = useCallback(async () => {
    if (!user) { setNotifications([]); return; }
    try { setNotifications(await getNotifications(user.id)); }
    catch (err) { console.error(err); }
  }, [user]);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    if (!user) return;
    return subscribeToNotifications(user.id, (n) => {
      setNotifications(prev => [n, ...prev]);
      setLatest(n); setShowToast(true);
      setTimeout(() => setShowToast(false), 5000);
    });
  }, [user]);

  const addNotification = async (data: { candidateId: string; candidateName: string; jobTitle: string; jobId: string }) => {
    if (!user) return;
    await sendNotification(data.candidateId, 'application_received', 'Nouvelle candidature reçue', `${data.candidateName} a postulé pour : ${data.jobTitle}`, '/staff/applications');
  };

  const markAsRead = async (id: string) => {
    await markAsReadSvc(Number(id));
    setNotifications(prev => prev.map(n => n.id === Number(id) ? { ...n, is_read: true } : n));
  };

  const markAllAsRead = async () => {
    if (!user) return;
    await markAllAsReadSvc(user.id);
    setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
  };

  return (
    <NotificationsContext.Provider value={{ notifications, unreadCount: notifications.filter(n => !n.is_read).length, addNotification, markAsRead, markAllAsRead, showToast, setShowToast, latestNotification }}>
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationsContext);
  if (!context) throw new Error('useNotifications must be used within NotificationsProvider');
  return context;
}
