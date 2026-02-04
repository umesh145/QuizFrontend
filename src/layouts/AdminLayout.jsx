import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import {
  HomeIcon,
  BookOpenIcon,
  UsersIcon,
  ChartIcon,
  ChevronLeftIcon,
  LogOutIcon,
  MenuIcon,
  XIcon,
  ArrowLeftIcon
} from '../components/Icons';

/**
 * Admin Layout - Modern 3D Design
 */
export default function AdminLayout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItems = [
    { to: '/admin', icon: HomeIcon, label: 'Dashboard', end: true },
    { to: '/admin/quizzes', icon: BookOpenIcon, label: 'Quizzes' },
    { to: '/admin/users', icon: UsersIcon, label: 'Users' },
    { to: '/admin/analytics', icon: ChartIcon, label: 'Analytics' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-orange-50/20 flex">
      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/10 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          bg-white/80 backdrop-blur-xl border-r border-gray-100/50
          transition-all duration-300 ease-in-out shadow-xl shadow-gray-200/20
          ${sidebarCollapsed ? 'w-16' : 'w-64'}
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-100/50">
          {!sidebarCollapsed && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 flex items-center justify-center shadow-lg shadow-rose-500/25">
                <span className="text-white font-bold text-base">A</span>
              </div>
              <span className="text-lg font-bold text-gray-900">Admin Panel</span>
            </div>
          )}

          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 hidden lg:block transition-colors"
          >
            <ChevronLeftIcon className={`w-4 h-4 transition-transform ${sidebarCollapsed ? 'rotate-180' : ''}`} />
          </button>

          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 lg:hidden"
          >
            <XIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Back to user dashboard */}
        <div className="p-3 border-b border-gray-100/50">
          <NavLink
            to="/dashboard"
            className={`
              flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium
              text-gray-500 hover:text-gray-900 hover:bg-gray-100
              transition-all duration-200
              ${sidebarCollapsed ? 'justify-center px-3' : ''}
            `}
          >
            <ArrowLeftIcon className="w-5 h-5 flex-shrink-0" />
            {!sidebarCollapsed && <span>Back to Dashboard</span>}
          </NavLink>
        </div>

        {/* Navigation */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium
                transition-all duration-200
                ${isActive
                  ? 'bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-lg shadow-rose-500/25'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
                }
                ${sidebarCollapsed ? 'justify-center px-3' : ''}
              `}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {!sidebarCollapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* User section */}
        <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-gray-100/50">
          {!sidebarCollapsed && (
            <div className="px-4 py-2 mb-1">
              <p className="text-sm text-gray-400 truncate">{user?.email}</p>
              <p className="text-base font-medium text-gray-700 truncate">{user?.fullName}</p>
              <span className="badge-error mt-2">Admin</span>
            </div>
          )}

          <button
            onClick={handleLogout}
            className={`
              flex items-center gap-3 w-full px-4 py-3 rounded-xl text-base font-medium
              text-gray-500 hover:text-red-600 hover:bg-red-50
              transition-all duration-200
              ${sidebarCollapsed ? 'justify-center px-3' : ''}
            `}
          >
            <LogOutIcon className="w-5 h-5 flex-shrink-0" />
            {!sidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-gray-100/50 bg-white/60 backdrop-blur-xl">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 lg:hidden transition-colors"
          >
            <MenuIcon className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 ml-auto">
            <span className="badge-error">Admin</span>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-100 to-orange-100 flex items-center justify-center shadow-sm">
              <span className="text-sm font-bold text-rose-600">
                {user?.firstName?.[0]}{user?.lastName?.[0]}
              </span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
