import { useEffect } from 'react';
import { useNotifications } from '../contexts/NotificationsContext';

export default function NotificationToast() {
  const { showToast, setShowToast, latestNotification } = useNotifications();

  useEffect(() => {
    if (showToast) {
      const t = setTimeout(() => setShowToast(false), 5000);
      return () => clearTimeout(t);
    }
  }, [showToast, setShowToast]);

  if (!showToast || !latestNotification) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-up">
      <div className="bg-white rounded-xl shadow-2xl border border-gray-100 p-4 flex items-start gap-3 max-w-sm">
        <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
          <i className="ri-notification-line text-teal-600 text-lg"></i>
        </div>
        <div className="flex-1">
          <p className="font-semibold text-gray-900 text-sm">{latestNotification.title}</p>
          <p className="text-xs text-gray-500 mt-0.5">{latestNotification.message}</p>
        </div>
        <button onClick={() => setShowToast(false)} className="text-gray-400 hover:text-gray-600 cursor-pointer flex-shrink-0">
          <i className="ri-close-line"></i>
        </button>
      </div>
    </div>
  );
}
