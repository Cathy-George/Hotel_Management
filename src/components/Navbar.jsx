import React from 'react';
import { LogOut, Bell, Search, Settings } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const { logout, user } = useAuth();

  return (
    <div className="h-20 bg-dark-bg/90 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-8 z-10 sticky top-0">
      <div className="flex items-center bg-dark-input rounded-xl px-4 py-2.5 w-[28rem] border border-white/5 focus-within:ring-2 focus-within:ring-brand-primary/50 focus-within:border-brand-primary/50 transition-all shadow-inner">
        <Search size={20} className="text-text-muted" />
        <input 
          type="text" 
          placeholder="Search rooms, guests, bookings..." 
          className="bg-transparent border-none focus:outline-none ml-3 w-full text-sm font-medium text-text-main placeholder-text-muted"
        />
      </div>
      
      <div className="flex items-center gap-5">
        <button className="relative p-2.5 text-text-muted hover:text-white transition-colors rounded-xl hover:bg-white/5 border border-transparent">
          <Bell size={22} />
          <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-brand-primary rounded-full ring-2 ring-dark-bg shadow-glow"></span>
        </button>
        
        <div className="w-px h-8 bg-white/10 mx-1"></div>
        
        <div className="flex items-center gap-3">
          <div className="text-right hidden md:block">
            <p className="text-sm font-bold text-white">{user?.email?.split('@')[0] || 'Admin'}</p>
            <p className="text-xs text-brand-primary">{user?.role || 'Management'}</p>
          </div>
          <button 
            onClick={logout}
            className="p-2.5 text-text-muted hover:text-red-400 transition-colors rounded-xl hover:bg-red-500/10 border border-transparent ml-2"
            title="Sign Out"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
