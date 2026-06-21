import React from 'react';
import { Search, Bell, Menu } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="flex bg-gradient-to-r from-slate-50/50 to-white items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={onMenuClick}
            className="md:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div className="hidden md:flex relative group">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-accent transition-colors" />
            <input 
              type="text" 
              placeholder="Search inventory..." 
              className="pl-9 pr-4 py-2 bg-slate-100/50 hover:bg-slate-100 focus:bg-white border border-transparent focus:border-brand-accent/30 rounded-xl text-sm w-64 focus:ring-4 focus:ring-brand-accent/10 transition-all outline-none text-slate-700 placeholder:text-slate-400"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 relative text-slate-500 hover:bg-slate-100 rounded-full transition-colors cursor-pointer">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 border-2 border-white rounded-full"></span>
          </button>
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-brand-accent to-emerald-300 shadow-sm shadow-emerald-200 border-2 border-white"></div>
        </div>
      </div>
    </header>
  );
}
