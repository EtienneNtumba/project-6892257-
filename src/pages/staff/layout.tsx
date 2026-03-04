import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useNotifications } from '../../contexts/NotificationsContext';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import NotificationPanel from '../../components/NotificationPanel';
import NotificationToast from '../../components/NotificationToast';

export default function StaffLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { t } = useTranslation();
  const { unreadCount } = useNotifications();
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    if (!user || user.role !== 'staff') {
      navigate('/login');
    }
  }, [user, navigate]);

  const menuItems = [
    { path: '/staff/dashboard', icon: 'ri-dashboard-line', label: t('staff.dashboard') },
    { path: '/staff/candidates', icon: 'ri-user-search-line', label: t('staff.candidates') },
    { path: '/staff/jobs', icon: 'ri-briefcase-line', label: "Offres d'emploi" },
    { path: '/staff/applications', icon: 'ri-file-list-3-line', label: 'Candidatures' },
    { path: '/staff/payments', icon: 'ri-money-euro-circle-line', label: t('staff.payments') },
    { path: '/staff/evolution', icon: 'ri-line-chart-line', label: t('staff.evolution') },
    { path: '/staff/map', icon: 'ri-map-pin-line', label: t('staff.map') },
    { path: '/staff/reports', icon: 'ri-file-chart-line', label: t('staff.reports') },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <NotificationToast />

      {/* Overlay pour fermer les notifications */}
      {showNotifications && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setShowNotifications(false)}
        />
      )}

      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-emerald-800 to-emerald-900 text-white fixed h-full shadow-xl">
        <div className="p-6 border-b border-emerald-700">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="https://static.readdy.ai/image/324743c83dbf9561eff0780f18f1271c/298ee5eb87cce83e9ca0bf2b5ca5dc25.png"
              alt="OMICS Data Solutions"
              className="h-10 w-10 object-contain"
            />
            <div>
              <h1 className="text-lg font-bold">Omics-Data-Solution Polio</h1>
              <p className="text-xs text-emerald-200">Espace Staff</p>
            </div>
          </Link>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white text-emerald-800 shadow-md'
                    : 'text-emerald-100 hover:bg-emerald-700'
                }`}
              >
                <i className={`${item.icon} text-xl w-6 h-6 flex items-center justify-center`}></i>
                <span className="font-medium whitespace-nowrap">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-64 p-4 border-t border-emerald-700 space-y-3">
          <div className="px-2">
            <LanguageSwitcher variant="dark" />
          </div>
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center">
              <i className="ri-user-line text-xl"></i>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">{user?.firstName} {user?.lastName}</p>
              <p className="text-xs text-emerald-200">Staff OMS</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-emerald-700 hover:bg-emerald-600 rounded-lg transition-colors cursor-pointer"
          >
            <i className="ri-logout-box-line"></i>
            <span className="text-sm font-medium">Déconnexion</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 ml-64">
        <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
          <div className="px-6 py-4 flex items-center justify-end">
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
              >
                <i className="ri-notification-3-line text-2xl"></i>
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div onClick={(e) => e.stopPropagation()} className="relative z-50">
                  <NotificationPanel
                    isOpen={showNotifications}
                    onClose={() => setShowNotifications(false)}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        <Outlet />
      </main>
    </div>
  );
}
