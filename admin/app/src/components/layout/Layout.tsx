import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useApp } from '@/context/AppContext';
import { cn } from '@/lib/utils';

interface LayoutProps {
  title: string;
  breadcrumb?: { label: string; path?: string }[];
}

export function Layout({ title, breadcrumb }: LayoutProps) {
  const { state } = useApp();
  const collapsed = state.sidebarCollapsed;

  return (
    <div className="min-h-screen bg-[#0F1117]">
      <Sidebar />
      <motion.main
        initial={false}
        animate={{
          marginLeft: collapsed ? 80 : 280,
        }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        className="min-h-screen"
      >
        <Header title={title} breadcrumb={breadcrumb} />
        <div
          className={cn(
            'p-6 min-h-[calc(100vh-64px)]',
            'bg-[#0F1117]'
          )}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <Outlet />
          </motion.div>
        </div>
      </motion.main>
    </div>
  );
}
