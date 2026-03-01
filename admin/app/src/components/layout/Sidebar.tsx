import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  UserCog,
  Tags,
  Calendar,
  Wallet,
  DollarSign,
  Star,
  Flag,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { cn, getInitials, getAvatarColor } from '@/lib/utils';
import { APP_NAME } from '@/lib/constants';

const menuItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/vendors', label: 'Vendors', icon: UserCog },
  { path: '/users', label: 'Users', icon: Users },
  { path: '/categories', label: 'Categories', icon: Tags },
  { path: '/bookings', label: 'Bookings', icon: Calendar },
  { path: '/withdrawals', label: 'Withdrawals', icon: Wallet },
  { path: '/earnings', label: 'Earnings', icon: DollarSign },
  { path: '/reviews', label: 'Reviews', icon: Star },
  { path: '/reports', label: 'Reports', icon: Flag },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  const { state, toggleSidebar } = useApp();
  const { user, logout } = useAuth();
  const location = useLocation();
  const collapsed = state.sidebarCollapsed;

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className={cn(
        'fixed left-0 top-0 h-screen z-50 flex flex-col',
        'bg-gradient-to-b from-[#1A1D26] to-[#0F1117]',
        'border-r border-[#374151]/50'
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-[#374151]/50">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-lg">E</span>
          </div>
          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="text-white font-semibold text-lg whitespace-nowrap"
              >
                {APP_NAME}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Toggle Button */}
      <button
        onClick={toggleSidebar}
        className={cn(
          'absolute -right-3 top-20 w-6 h-6 rounded-full',
          'bg-violet-500 hover:bg-violet-600',
          'flex items-center justify-center',
          'transition-colors duration-200',
          'shadow-lg shadow-violet-500/30'
        )}
      >
        {collapsed ? (
          <ChevronRight className="w-3 h-3 text-white" />
        ) : (
          <ChevronLeft className="w-3 h-3 text-white" />
        )}
      </button>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-xl',
                    'transition-all duration-200 group relative',
                    isActive
                      ? 'bg-violet-500/20 text-violet-300 border-l-2 border-violet-500'
                      : 'text-[#94A3B8] hover:bg-[#252A3A] hover:text-white'
                  )}
                >
                  <Icon
                    className={cn(
                      'w-5 h-5 flex-shrink-0',
                      isActive ? 'text-violet-400' : 'group-hover:text-white'
                    )}
                  />
                  <AnimatePresence mode="wait">
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.2 }}
                        className="text-sm font-medium whitespace-nowrap"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {isActive && !collapsed && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute right-2 w-1.5 h-1.5 rounded-full bg-violet-400"
                    />
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Profile */}
      <div className="p-3 border-t border-[#374151]/50">
        <div
          className={cn(
            'flex items-center gap-3 px-3 py-2 rounded-xl',
            'bg-[#252A3A]/50'
          )}
        >
          <div
            className={cn(
              'w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0',
              getAvatarColor(user?.name || 'A')
            )}
          >
            <span className="text-white text-sm font-medium">
              {getInitials(user?.name || 'Admin')}
            </span>
          </div>
          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="flex-1 min-w-0"
              >
                <p className="text-white text-sm font-medium truncate">
                  {user?.name}
                </p>
                <p className="text-[#64748B] text-xs truncate">{user?.email}</p>
              </motion.div>
            )}
          </AnimatePresence>
          {!collapsed && (
            <button
              onClick={logout}
              className="p-1.5 rounded-lg text-[#94A3B8] hover:text-red-400 hover:bg-red-500/10 transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </motion.aside>
  );
}
