
import React from 'react';
import {
  LayoutDashboard,
  CheckCircle2,
  Clock,
  Settings,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { User } from '../types';

interface SidebarProps {
  user: User | null;
  onLogout: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ user, onLogout, activeTab, setActiveTab }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'all-tasks', label: 'All Tasks', icon: <Menu size={20} /> },
    { id: 'pending', label: 'Pending', icon: <Clock size={20} /> },
    { id: 'completed', label: 'Completed', icon: <CheckCircle2 size={20} /> },
    { id: 'profile', label: 'Settings', icon: <Settings size={20} /> },
  ];

  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <>
      <motion.button
        whileTap={{ scale: 0.95 }}
        className="lg:hidden fixed top-4 left-4 z-50 p-2.5 glass rounded-xl text-blue-400"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </motion.button>

      <AnimatePresence mode="wait">
        {(isOpen || !isMobile) && (
          <motion.div
            className={`fixed inset-y-0 left-0 z-40 w-64 glass-panel flex flex-col lg:static`}
            initial={isMobile ? { x: -300 } : false}
            animate={{ x: 0 }}
            exit={isMobile ? { x: -300 } : undefined}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="flex flex-col h-full p-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-40 bg-blue-600/10 blur-[50px] pointer-events-none" />

              <div className="relative flex items-center gap-3 mb-10 pl-2">
                <motion.div
                  whileHover={{ rotate: 180, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center font-bold text-xl shadow-lg shadow-blue-500/20"
                >
                  S
                </motion.div>
                <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                  SmartTask
                </h1>
              </div>

              <nav className="flex-1 space-y-2">
                {navItems.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setIsOpen(false);
                      }}
                      whileHover={{ x: 5, backgroundColor: 'rgba(255, 255, 255, 0.03)' }}
                      whileTap={{ scale: 0.98 }}
                      className={`relative w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all group overflow-hidden ${isActive
                        ? 'text-white shadow-lg shadow-blue-900/20'
                        : 'text-slate-400 hover:text-blue-200'
                        }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeTab"
                          className="absolute inset-0 bg-gradient-to-r from-blue-600/90 to-indigo-600/90 rounded-xl"
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{item.icon}</span>
                      <span className="relative z-10 font-medium">{item.label}</span>
                    </motion.button>
                  );
                })}
              </nav>

              <div className="mt-auto pt-6 border-t border-white/5">
                <div className="glass p-3 rounded-2xl flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-slate-800 overflow-hidden ring-2 ring-white/10">
                    <img src={`https://picsum.photos/seed/${user?.id}/40/40`} alt="Avatar" className="w-full h-full object-cover" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="font-semibold truncate text-sm text-white">{user?.name || 'Guest User'}</p>
                    <p className="text-xs text-slate-400 truncate">{user?.email}</p>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-colors border border-transparent hover:border-red-500/20"
                >
                  <LogOut size={20} />
                  <span className="font-medium">Sign Out</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {isOpen && isMobile && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
