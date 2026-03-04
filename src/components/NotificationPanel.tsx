import { useNotifications } from '../contexts/NotificationsContext';
import { useAuth } from '../contexts/AuthContext';
import type { Notification } from '../lib/database.types';

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const m = Math.floor(diff / 60000);
  const h = Math.floor(m / 60);
  const d = Math.floor(h / 24);
  if (d > 0) return `il y a ${d}j`;
  if (h > 0) return `il y a ${h}h`;
  if (m > 0) return `il y a ${m}min`;
  return "à l'instant";
}

function notifIcon(type: Notification['type']): string {
  const map: Record<string, string> = {
    application_received: 'ri-user-add-line text-blue-500',
    application_selected: 'ri-checkbox-circle-line text-emerald-500',
    application_rejected: 'ri-close-circle-line text-red-500',
    payment_processed:    'ri-money-dollar-circle-line text-amber-500',
    new_job:              'ri-briefcase-line text-purple-500',
    mission_update:       'ri-map-pin-line text-teal-500',
    system:               'ri-notification-line text-gray-500',
  };
  return map[type] ?? 'ri-notification-line text-gray-500';
}

interface Props {
  onClose: () => void;
}

export default function NotificationPanel({ onClose }: Props) {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div onClick={(e) => e.stopPropagation()} className="absolute right-0 top-12 w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-gray-900 text-lg">Notifications</h3>
          {unreadCount > 0 && (
            <span className="px-2 py-0.5 bg-teal-500 text-white text-xs font-bold rounded-full">{unreadCount}</span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {unreadCount > 0 && (
            <button onClick={markAllAsRead} className="text-xs text-teal-600 hover:text-teal-700 font-medium cursor-pointer">
              Tout lire
            </button>
          )}
          <button onClick={(e) => { e.stopPropagation(); onClose(); }} className="text-gray-400 hover:text-gray-600 cursor-pointer">
            <i className="ri-close-line text-xl"></i>
          </button>
        </div>
      </div>

      {/* Liste */}
      <div className="max-h-96 overflow-y-auto divide-y divide-gray-50">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-gray-400">
            <i className="ri-notification-off-line text-4xl mb-2"></i>
            <p className="text-sm">Aucune notification</p>
          </div>
        ) : (
          notifications.map(n => (
            <div
              key={n.id}
              onClick={() => markAsRead(String(n.id))}
              className={`flex items-start gap-3 px-5 py-4 cursor-pointer transition-colors hover:bg-gray-50 ${!n.is_read ? 'bg-teal-50' : ''}`}
            >
              <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <i className={`${notifIcon(n.type)} text-lg`}></i>
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm ${!n.is_read ? 'font-semibold text-gray-900' : 'font-medium text-gray-700'}`}>{n.title}</p>
                <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{n.message}</p>
                <p className="text-xs text-gray-400 mt-1">{timeAgo(n.created_at)}</p>
              </div>
              {!n.is_read && <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
