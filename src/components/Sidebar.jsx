import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BedDouble, 
  Users, 
  CalendarCheck, 
  PaintBucket, 
  UserCircle, 
  CreditCard,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Sidebar = () => {
  const { user } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Rooms', path: '/rooms', icon: <BedDouble size={20} /> },
    { name: 'Bookings', path: '/bookings', icon: <CalendarCheck size={20} /> },
    { name: 'Customers', path: '/customers', icon: <Users size={20} /> },
    { name: 'Staff', path: '/staff', icon: <UserCircle size={20} /> },
    { name: 'Housekeeping', path: '/housekeeping', icon: <PaintBucket size={20} /> },
    { name: 'Payments', path: '/payments', icon: <CreditCard size={20} /> },
    { name: 'Reports', path: '/reports', icon: <BarChart3 size={20} /> },
    { name: 'Settings', path: '/settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className={`bg-dark-sidebar text-text-main min-h-screen flex flex-col transition-all duration-300 border-r border-white/5 shadow-2xl relative z-20 ${isCollapsed ? 'w-20' : 'w-64'}`}>
      
      {/* Collapse Toggle */}
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-6 w-6 h-6 bg-dark-input border border-white/10 rounded-full flex items-center justify-center text-text-muted hover:text-white hover:bg-brand-primary transition-colors z-30"
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      <div className="h-20 flex items-center px-5 border-b border-white/5">
        <h1 className={`text-xl font-bold text-white flex items-center gap-3 overflow-hidden ${isCollapsed ? 'justify-center' : ''}`}>
          <div className="min-w-[40px] h-10 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-xl flex items-center justify-center shadow-glow">
            <span className="text-white text-lg font-extrabold">H</span>
          </div>
          {!isCollapsed && <span className="tracking-tight whitespace-nowrap">HotelAdmin</span>}
        </h1>
      </div>
      
      <div className="p-4 overflow-y-auto custom-scrollbar flex-1">
        {!isCollapsed && <div className="text-xs font-bold text-text-muted uppercase tracking-widest mb-4 px-3 mt-2">Main Menu</div>}
        <nav className="space-y-1.5">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              title={isCollapsed ? item.name : ""}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-brand-primary/15 text-brand-primary border border-brand-primary/30 shadow-inner'
                    : 'hover:bg-white/5 hover:text-white border border-transparent text-text-muted'
                } ${isCollapsed ? 'justify-center' : ''}`
              }
            >
              <div className="transition-transform duration-300 group-hover:scale-110">
                {item.icon}
              </div>
              {!isCollapsed && <span className="font-semibold whitespace-nowrap">{item.name}</span>}
              {!isCollapsed && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-primary opacity-0 transition-opacity" style={{ opacity: window.location.pathname === item.path ? 1 : 0 }}></div>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
      
      <div className="p-4 border-t border-white/5">
        <div className={`bg-dark-input rounded-2xl border border-white/5 shadow-inner transition-all duration-300 ${isCollapsed ? 'p-2 flex justify-center' : 'p-3'}`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 min-w-[40px] rounded-full bg-gradient-to-br from-brand-secondary to-brand-primary flex items-center justify-center text-white font-bold shadow-md">
              {user?.email?.[0].toUpperCase() || 'A'}
            </div>
            {!isCollapsed && (
              <div className="overflow-hidden flex-1">
                <p className="text-sm font-bold text-white truncate">{user?.email || 'Loading...'}</p>
                <p className="text-xs text-brand-primary font-medium tracking-wide">{user?.role || 'Staff'}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
