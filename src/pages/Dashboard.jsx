import React, { useState, useEffect } from 'react';
import { 
  Bed, 
  Users, 
  CheckCircle2, 
  Wallet,
  TrendingUp,
  MoreHorizontal,
  DoorOpen,
  CalendarCheck,
  CalendarMinus
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import api from '../services/api';

const StatCard = ({ title, value, icon, colorClass, trend }) => (
  <div className="glass-card p-6 flex flex-col justify-between group overflow-hidden relative transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)] transform hover:-translate-y-1">
    <div className={`absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-10 blur-2xl group-hover:opacity-20 transition-opacity ${colorClass.replace('text-', 'bg-')}`}></div>
    <div className="flex items-start justify-between relative z-10">
      <div>
        <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-2">{title}</p>
        <h3 className="text-3xl font-extrabold text-white tracking-tight">{value}</h3>
      </div>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-dark-input border border-white/5 shadow-inner ${colorClass}`}>
        {icon}
      </div>
    </div>
    <div className="mt-4 flex items-center gap-2 text-xs font-semibold relative z-10">
      <span className="text-status-available flex items-center gap-1 bg-status-available/10 px-2 py-1 rounded-md border border-status-available/20">
        <TrendingUp size={12} /> {trend}
      </span>
      <span className="text-text-muted">vs last week</span>
    </div>
  </div>
);

const Dashboard = () => {
  const [metrics, setMetrics] = useState({
    total_rooms: 0,
    available_rooms: 0,
    occupied_rooms: 0,
    cleaning_rooms: 0,
    maintenance_rooms: 0,
    total_staff: 0,
    current_guests: 0,
    checkins_today: 0,
    checkouts_today: 0,
    revenue_summary: 0
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await api.get('/dashboard/metrics');
        setMetrics(res.data);
      } catch (error) {
        console.error("Error fetching metrics", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMetrics();
  }, []);

  const revenueData = [
    { name: 'Mon', revenue: 4000 },
    { name: 'Tue', revenue: 3000 },
    { name: 'Wed', revenue: 2000 },
    { name: 'Thu', revenue: 2780 },
    { name: 'Fri', revenue: 1890 },
    { name: 'Sat', revenue: 2390 },
    { name: 'Sun', revenue: 3490 },
  ];

  const occupancyData = [
    { name: 'Mon', occupied: 45, available: 55 },
    { name: 'Tue', occupied: 50, available: 50 },
    { name: 'Wed', occupied: 65, available: 35 },
    { name: 'Thu', occupied: 70, available: 30 },
    { name: 'Fri', occupied: 85, available: 15 },
    { name: 'Sat', occupied: 90, available: 10 },
    { name: 'Sun', occupied: 60, available: 40 },
  ];

  if (loading) return (
    <div className="h-full flex items-center justify-center bg-dark-bg">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary"></div>
    </div>
  );

  return (
    <div className="p-8 space-y-8 h-full overflow-y-auto custom-scrollbar animate-fade-in text-text-main">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">Overview Dashboard</h2>
          <p className="text-text-muted mt-1 font-medium">Real-time property analytics and statuses.</p>
        </div>
        <button className="bg-dark-input border border-white/10 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-white/10 hover:border-white/20 transition-all shadow-md">
          Download Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        <StatCard 
          title="Total Rooms" 
          value={metrics.total_rooms || 100} 
          icon={<DoorOpen size={22} />} 
          colorClass="text-white"
          trend="+0%"
        />
        <StatCard 
          title="Available" 
          value={metrics.available_rooms} 
          icon={<CheckCircle2 size={22} />} 
          colorClass="text-status-available"
          trend="+5%"
        />
        <StatCard 
          title="Occupied" 
          value={metrics.occupied_rooms} 
          icon={<Bed size={22} />} 
          colorClass="text-status-occupied"
          trend="+12%"
        />
        <StatCard 
          title="Check-ins" 
          value={metrics.checkins_today} 
          icon={<CalendarCheck size={22} />} 
          colorClass="text-status-reserved"
          trend="+2%"
        />
        <StatCard 
          title="Check-outs" 
          value={metrics.checkouts_today} 
          icon={<CalendarMinus size={22} />} 
          colorClass="text-status-maintenance"
          trend="-3%"
        />
        <StatCard 
          title="Revenue" 
          value={`$${metrics.revenue_summary.toLocaleString()}`} 
          icon={<Wallet size={22} />} 
          colorClass="text-brand-primary"
          trend="+18%"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Revenue Chart */}
        <div className="lg:col-span-2 glass-card p-7 relative overflow-hidden">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-white">Revenue Overview</h3>
              <p className="text-text-muted text-xs font-medium uppercase tracking-wider mt-1">Last 7 Days</p>
            </div>
            <button className="p-2 text-text-muted hover:text-white rounded-lg hover:bg-white/5 transition-colors">
              <MoreHorizontal size={20} />
            </button>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.5}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12, fontWeight: 500}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12, fontWeight: 500}} dx={-10} />
                <CartesianGrid vertical={false} stroke="#334155" strokeDasharray="4 4" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', borderRadius: '12px', border: '1px solid #1E293B', color: '#fff', fontWeight: 600 }}
                  cursor={{ stroke: '#334155', strokeWidth: 1, strokeDasharray: '4 4' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={4} fillOpacity={1} fill="url(#colorRevenue)" activeDot={{ r: 6, strokeWidth: 0, fill: '#2563EB', stroke: '#fff', strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Room Status List */}
        <div className="glass-card p-7">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-white">Live Room Status</h3>
            <button className="p-2 text-text-muted hover:text-white rounded-lg hover:bg-white/5 transition-colors">
              <MoreHorizontal size={20} />
            </button>
          </div>
          
          <div className="space-y-6">
            <StatusItem label="Available" count={metrics.available_rooms} total={metrics.total_rooms || 100} colorClass="bg-status-available" />
            <StatusItem label="Occupied" count={metrics.occupied_rooms} total={metrics.total_rooms || 100} colorClass="bg-status-occupied" />
            <StatusItem label="Cleaning" count={metrics.cleaning_rooms} total={metrics.total_rooms || 100} colorClass="bg-status-cleaning" />
            <StatusItem label="Maintenance" count={metrics.maintenance_rooms} total={metrics.total_rooms || 100} colorClass="bg-status-maintenance" />
            <StatusItem label="Reserved" count={0} total={metrics.total_rooms || 100} colorClass="bg-status-reserved" />
          </div>
        </div>

        {/* Occupancy Chart */}
        <div className="lg:col-span-3 glass-card p-7">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-white">Occupancy Trends</h3>
              <p className="text-text-muted text-xs font-medium uppercase tracking-wider mt-1">Occupied vs Available Rooms</p>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={occupancyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#334155" strokeDasharray="4 4" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} dx={-10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', borderRadius: '12px', border: '1px solid #1E293B', color: '#fff' }}
                  cursor={{ fill: '#1E293B', opacity: 0.4 }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                <Bar dataKey="occupied" name="Occupied" stackId="a" fill="#EF4444" radius={[0, 0, 4, 4]} barSize={30} />
                <Bar dataKey="available" name="Available" stackId="a" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
};

const StatusItem = ({ label, count, total, colorClass }) => (
  <div>
    <div className="flex justify-between text-sm mb-2">
      <span className="text-text-main font-semibold flex items-center gap-2">
        <span className={`w-2 h-2 rounded-full ${colorClass} shadow-[0_0_8px_currentColor]`}></span>
        {label}
      </span>
      <span className="font-bold text-white">{count}</span>
    </div>
    <div className="w-full bg-dark-input rounded-full h-2 overflow-hidden border border-white/5">
      <div 
        className={`${colorClass} h-full rounded-full transition-all duration-1000 ease-out relative`} 
        style={{ width: `${(count / total) * 100}%` }}
      >
        <div className="absolute inset-0 bg-white/20"></div>
      </div>
    </div>
  </div>
);

export default Dashboard;
