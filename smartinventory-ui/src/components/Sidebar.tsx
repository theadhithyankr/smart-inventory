import React from 'react';
import { Package, LayoutDashboard, Boxes, Settings, Activity, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
  activeView: string;
  onViewChange: (view: string) => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'items', label: 'Items', icon: Boxes },
  { id: 'movements', label: 'Movements', icon: Activity },
];

export function Sidebar({ isOpen, setIsOpen, activeView, onViewChange }: SidebarProps) {
  const isMobile = window.innerWidth < 768;

  const handleNav = (id: string) => {
    onViewChange(id);
    if (isMobile) setIsOpen(false);
  };

  const content = (
    <div className="h-full bg-brand-sidebar text-slate-300 w-64 flex flex-col pt-6 pb-4">
      <div className="px-6 flex items-center gap-3 mb-10 text-white">
        <div className="bg-brand-accent p-2 rounded-lg">
          <Package className="w-5 h-5 text-white" />
        </div>
        <span className="font-semibold text-lg tracking-tight">SmartInventory</span>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left cursor-pointer ${
                isActive ? 'bg-white/10 text-white' : 'hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'opacity-90' : 'opacity-70'}`} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="px-4 mt-auto">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 hover:text-white transition-colors text-left cursor-pointer">
          <Settings className="w-5 h-5 opacity-70" />
          <span className="font-medium">Settings</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden md:block fixed top-0 left-0 bottom-0 z-40">
        {content}
      </aside>

      {/* Mobile */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="md:hidden fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
              className="md:hidden fixed top-0 left-0 bottom-0 z-50 shadow-2xl"
            >
              {content}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
