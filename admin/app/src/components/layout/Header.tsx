import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Bell,
  ChevronDown,
  X,
  Check,
  Menu,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { cn, formatRelativeTime, getInitials, getAvatarColor } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  title: string;
  breadcrumb?: { label: string; path?: string }[];
}

export function Header({ title, breadcrumb }: HeaderProps) {
  const { state, toggleSidebar, markNotificationRead, removeNotification } = useApp();
  const { user } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const unreadCount = state.notifications.filter(n => !n.read).length;

  return (
    <header className="h-16 bg-[#0F1117]/80 backdrop-blur-xl border-b border-[#374151]/50 sticky top-0 z-40">
      <div className="h-full px-6 flex items-center justify-between">
        {/* Left: Title & Breadcrumb */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className="lg:hidden p-2 rounded-lg text-[#94A3B8] hover:bg-[#252A3A] transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div>
            {breadcrumb && breadcrumb.length > 0 && (
              <nav className="flex items-center gap-2 text-sm text-[#64748B] mb-0.5">
                {breadcrumb.map((item, index) => (
                  <span key={index} className="flex items-center gap-2">
                    {index > 0 && <span>/</span>}
                    {item.path ? (
                      <Link
                        to={item.path}
                        className="hover:text-violet-400 transition-colors"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <span>{item.label}</span>
                    )}
                  </span>
                ))}
              </nav>
            )}
            <h1 className="text-xl font-semibold text-white">{title}</h1>
          </div>
        </div>

        {/* Right: Search, Notifications, Profile */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
            <Input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={cn(
                'w-64 pl-10 pr-4 py-2',
                'bg-[#1A1D26] border-[#374151]',
                'text-white placeholder:text-[#64748B]',
                'focus:border-violet-500 focus:ring-violet-500/20',
                'rounded-xl'
              )}
            />
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className={cn(
                'relative p-2.5 rounded-xl',
                'text-[#94A3B8] hover:text-white',
                'hover:bg-[#252A3A]',
                'transition-all duration-200',
                showNotifications && 'bg-[#252A3A] text-white'
              )}
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-violet-500 rounded-full flex items-center justify-center">
                  <span className="text-[10px] font-medium text-white">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                </span>
              )}
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    'absolute right-0 top-full mt-2 w-80',
                    'bg-[#1A1D26] border border-[#374151]',
                    'rounded-xl shadow-2xl shadow-black/50',
                    'overflow-hidden z-50'
                  )}
                >
                  <div className="p-3 border-b border-[#374151] flex items-center justify-between">
                    <h3 className="text-white font-medium">Notifications</h3>
                    <span className="text-xs text-violet-400">
                      {unreadCount} unread
                    </span>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {state.notifications.length === 0 ? (
                      <div className="p-4 text-center text-[#64748B] text-sm">
                        No notifications
                      </div>
                    ) : (
                      state.notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={cn(
                            'p-3 border-b border-[#374151]/50',
                            'hover:bg-[#252A3A] transition-colors',
                            !notification.read && 'bg-violet-500/5'
                          )}
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className={cn(
                                'w-2 h-2 rounded-full mt-1.5 flex-shrink-0',
                                notification.type === 'success' && 'bg-emerald-500',
                                notification.type === 'warning' && 'bg-amber-500',
                                notification.type === 'error' && 'bg-red-500',
                                notification.type === 'info' && 'bg-blue-500'
                              )}
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-white text-sm font-medium">
                                {notification.title}
                              </p>
                              <p className="text-[#94A3B8] text-xs mt-0.5">
                                {notification.message}
                              </p>
                              <p className="text-[#64748B] text-xs mt-1">
                                {formatRelativeTime(notification.timestamp)}
                              </p>
                            </div>
                            <div className="flex flex-col gap-1">
                              {!notification.read && (
                                <button
                                  onClick={() => markNotificationRead(notification.id)}
                                  className="p-1 rounded hover:bg-violet-500/20 text-violet-400"
                                  title="Mark as read"
                                >
                                  <Check className="w-3 h-3" />
                                </button>
                              )}
                              <button
                                onClick={() => removeNotification(notification.id)}
                                className="p-1 rounded hover:bg-red-500/20 text-red-400"
                                title="Remove"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className={cn(
                'flex items-center gap-3 px-2 py-1.5 rounded-xl',
                'hover:bg-[#252A3A] transition-colors',
                showProfile && 'bg-[#252A3A]'
              )}
            >
              <div
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center',
                  getAvatarColor(user?.name || 'A')
                )}
              >
                <span className="text-white text-sm font-medium">
                  {getInitials(user?.name || 'Admin')}
                </span>
              </div>
              <ChevronDown
                className={cn(
                  'w-4 h-4 text-[#94A3B8] transition-transform',
                  showProfile && 'rotate-180'
                )}
              />
            </button>

            <AnimatePresence>
              {showProfile && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    'absolute right-0 top-full mt-2 w-56',
                    'bg-[#1A1D26] border border-[#374151]',
                    'rounded-xl shadow-2xl shadow-black/50',
                    'overflow-hidden z-50'
                  )}
                >
                  <div className="p-4 border-b border-[#374151]">
                    <p className="text-white font-medium">{user?.name}</p>
                    <p className="text-[#94A3B8] text-sm">{user?.email}</p>
                    <span className="inline-block mt-2 px-2 py-0.5 bg-violet-500/20 text-violet-400 text-xs rounded-full">
                      {user?.role === 'super_admin' ? 'Super Admin' : 'Admin'}
                    </span>
                  </div>
                  <div className="p-2">
                    <Link to="/settings">
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-[#94A3B8] hover:text-white hover:bg-[#252A3A]"
                      >
                        <span className="text-sm">Profile Settings</span>
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}
