import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Briefcase,
  PlusCircle,
  CalendarDays,
  MessageSquare,
  Wallet,
  Star,
  Calendar,
  Banknote,
  Settings,
  LogOut,
  ChevronLeft,
  X
} from 'lucide-react';
import { currentUser } from '@/data/user';
import { cn } from '@/lib/utils';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
  isMobileOpen: boolean;
  onMobileClose: () => void;
}

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/services', label: 'My Services', icon: Briefcase },
  { path: '/services/add', label: 'Add New Service', icon: PlusCircle },
  { path: '/bookings', label: 'Bookings', icon: CalendarDays },
  { path: '/messages', label: 'Messages', icon: MessageSquare },
  { path: '/earnings', label: 'Earnings', icon: Wallet },
  { path: '/reviews', label: 'Reviews', icon: Star },
  { path: '/calendar', label: 'Calendar', icon: Calendar },
  { path: '/withdraw', label: 'Withdraw', icon: Banknote },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar({ isCollapsed, onToggle, isMobileOpen, onMobileClose }: SidebarProps) {
  const location = useLocation();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = () => {
    setIsLoggingOut(true);
    setTimeout(() => {
      setIsLoggingOut(false);
    }, 1000);
  };

  const sidebarContent = (
    <>
      {/* Logo */}
      <div className="flex items-center justify-between h-16 px-5 mb-6">
        <div className={cn("flex items-center gap-3 transition-all duration-300", isCollapsed && "justify-center")}>
          <div className="w-10 h-10 rounded-xl bg-[#6E56F8] flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-lg">E</span>
          </div>
          {!isCollapsed && (
            <span className="font-semibold text-[#1B1B2F] text-lg">EventVendor</span>
          )}
        </div>
        {!isCollapsed && (
          <button
            onClick={onToggle}
            className="hidden lg:flex p-1.5 rounded-lg hover:bg-[#F3F0FF] transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-[#6B6B82]" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || 
            (item.path !== '/' && location.pathname.startsWith(item.path));
          
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onMobileClose}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-[#F3F0FF] text-[#6E56F8]" 
                  : "text-[#6B6B82] hover:bg-[#F8F8FC] hover:text-[#1B1B2F]"
              )}
            >
              <Icon className={cn(
                "w-5 h-5 flex-shrink-0 transition-transform duration-200",
                isActive ? "scale-110" : "group-hover:scale-105"
              )} />
              {!isCollapsed && (
                <span className="font-medium text-sm whitespace-nowrap">{item.label}</span>
              )}
              {isActive && !isCollapsed && (
                <motion.div
                  layoutId="activeIndicator"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-[#6E56F8]"
                />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* User Card */}
      <div className="mt-auto p-4">
        <div className={cn(
          "bg-[#F8F8FC] rounded-2xl p-3 transition-all duration-300",
          isCollapsed && "p-2"
        )}>
          <div className="flex items-center gap-3">
            <div className="relative flex-shrink-0">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-10 h-10 rounded-xl object-cover"
              />
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm text-[#1B1B2F] truncate">{currentUser.name}</p>
                <p className="text-xs text-[#6B6B82] truncate">{currentUser.businessName}</p>
              </div>
            )}
          </div>
          
          {!isCollapsed && (
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="mt-3 w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm text-[#6B6B82] hover:bg-white hover:text-red-500 transition-all duration-200"
            >
              <LogOut className="w-4 h-4" />
              <span>{isLoggingOut ? 'Logging out...' : 'Log out'}</span>
            </button>
          )}
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isCollapsed ? 80 : 264 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        className="hidden lg:flex fixed left-0 top-0 h-screen bg-white flex-col z-50 shadow-[0_12px_30px_rgba(27,27,47,0.10)]"
      >
        {sidebarContent}
      </motion.aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
              onClick={onMobileClose}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="lg:hidden fixed left-0 top-0 h-screen w-[280px] bg-white flex-col z-50 shadow-xl"
            >
              <div className="flex items-center justify-between p-4 border-b border-[#E7E7EF]">
                <span className="font-semibold text-[#1B1B2F]">Menu</span>
                <button onClick={onMobileClose} className="p-2 rounded-lg hover:bg-[#F8F8FC]">
                  <X className="w-5 h-5 text-[#6B6B82]" />
                </button>
              </div>
              <div className="flex flex-col h-[calc(100vh-65px)]">
                {sidebarContent}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
