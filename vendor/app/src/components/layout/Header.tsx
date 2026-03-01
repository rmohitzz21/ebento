import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Bell,
  MessageSquare,
  ChevronDown,
  X,
  Settings,
  LogOut,
  User,
  Menu
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { currentUser, notifications } from '@/data/user';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [localNotifications, setLocalNotifications] = useState(notifications);

  const unreadCount = localNotifications.filter(n => !n.isRead).length;

  const markAllAsRead = () => {
    setLocalNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const markAsRead = (id: string) => {
    setLocalNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, isRead: true } : n
    ));
  };

  return (
    <header className="sticky top-0 z-30 bg-[#D7C3F2]/80 backdrop-blur-md">
      <div className="flex items-center justify-between h-[72px] px-6">
        {/* Left: Menu Button + Search */}
        <div className="flex items-center gap-4 flex-1">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-xl hover:bg-white/50 transition-colors"
          >
            <Menu className="w-5 h-5 text-[#1B1B2F]" />
          </button>

          <div className={cn(
            "relative flex items-center max-w-md transition-all duration-300",
            isSearchFocused ? "flex-1" : "w-64"
          )}>
            <Search className={cn(
              "absolute left-3 w-5 h-5 transition-colors duration-200",
              isSearchFocused ? "text-[#6E56F8]" : "text-[#6B6B82]"
            )} />
            <Input
              type="text"
              placeholder="Search bookings, services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              className={cn(
                "pl-10 pr-4 h-11 rounded-xl border-0 bg-white/70 backdrop-blur-sm",
                "placeholder:text-[#6B6B82]/70 text-[#1B1B2F]",
                "focus:bg-white focus:ring-2 focus:ring-[#6E56F8]/20 transition-all duration-200",
                isSearchFocused && "shadow-lg"
              )}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 p-1 rounded-full hover:bg-[#F3F0FF] transition-colors"
              >
                <X className="w-4 h-4 text-[#6B6B82]" />
              </button>
            )}
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          {/* Messages Icon */}
          <button className="relative p-2.5 rounded-xl hover:bg-white/50 transition-colors">
            <MessageSquare className="w-5 h-5 text-[#6B6B82]" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#6E56F8] rounded-full" />
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => {
                setIsNotificationsOpen(!isNotificationsOpen);
                setIsProfileOpen(false);
              }}
              className="relative p-2.5 rounded-xl hover:bg-white/50 transition-colors"
            >
              <Bell className="w-5 h-5 text-[#6B6B82]" />
              {unreadCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"
                />
              )}
            </button>

            <AnimatePresence>
              {isNotificationsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-[0_18px_40px_rgba(27,27,47,0.15)] overflow-hidden z-50"
                >
                  <div className="flex items-center justify-between p-4 border-b border-[#E7E7EF]">
                    <h3 className="font-semibold text-[#1B1B2F]">Notifications</h3>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllAsRead}
                        className="text-xs text-[#6E56F8] hover:underline"
                      >
                        Mark all as read
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {localNotifications.length === 0 ? (
                      <div className="p-8 text-center">
                        <Bell className="w-10 h-10 text-[#E7E7EF] mx-auto mb-3" />
                        <p className="text-sm text-[#6B6B82]">No notifications yet</p>
                      </div>
                    ) : (
                      localNotifications.map((notification) => (
                        <button
                          key={notification.id}
                          onClick={() => markAsRead(notification.id)}
                          className={cn(
                            "w-full flex items-start gap-3 p-4 text-left hover:bg-[#F8F8FC] transition-colors border-b border-[#E7E7EF] last:border-0",
                            !notification.isRead && "bg-[#F3F0FF]/50"
                          )}
                        >
                          <div className={cn(
                            "w-2 h-2 rounded-full mt-1.5 flex-shrink-0",
                            !notification.isRead ? "bg-[#6E56F8]" : "bg-transparent"
                          )} />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm text-[#1B1B2F]">{notification.title}</p>
                            <p className="text-xs text-[#6B6B82] mt-0.5 line-clamp-2">{notification.message}</p>
                            <p className="text-xs text-[#6B6B82]/70 mt-1">
                              {new Date(notification.timestamp).toLocaleDateString()}
                            </p>
                          </div>
                        </button>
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
              onClick={() => {
                setIsProfileOpen(!isProfileOpen);
                setIsNotificationsOpen(false);
              }}
              className="flex items-center gap-2 p-1.5 pr-3 rounded-xl hover:bg-white/50 transition-colors"
            >
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-9 h-9 rounded-xl object-cover"
              />
              <ChevronDown className={cn(
                "w-4 h-4 text-[#6B6B82] transition-transform duration-200",
                isProfileOpen && "rotate-180"
              )} />
            </button>

            <AnimatePresence>
              {isProfileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-[0_18px_40px_rgba(27,27,47,0.15)] overflow-hidden z-50"
                >
                  <div className="p-4 border-b border-[#E7E7EF]">
                    <p className="font-semibold text-[#1B1B2F]">{currentUser.name}</p>
                    <p className="text-sm text-[#6B6B82]">{currentUser.email}</p>
                  </div>
                  <div className="p-2">
                    <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-[#6B6B82] hover:bg-[#F8F8FC] hover:text-[#1B1B2F] transition-colors">
                      <User className="w-4 h-4" />
                      <span>Profile</span>
                    </button>
                    <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-[#6B6B82] hover:bg-[#F8F8FC] hover:text-[#1B1B2F] transition-colors">
                      <Settings className="w-4 h-4" />
                      <span>Settings</span>
                    </button>
                    <div className="h-px bg-[#E7E7EF] my-2" />
                    <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-colors">
                      <LogOut className="w-4 h-4" />
                      <span>Log out</span>
                    </button>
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
