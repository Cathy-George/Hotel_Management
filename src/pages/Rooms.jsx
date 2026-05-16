import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import DataTable from '../components/ui/DataTable';
import api from '../services/api';

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await api.get('/rooms/');
        setRooms(res.data);
      } catch (error) {
        console.error("Failed to fetch rooms", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Available': return 'bg-status-available text-white shadow-[0_0_10px_rgba(16,185,129,0.4)]';
      case 'Occupied': return 'bg-status-occupied text-white shadow-[0_0_10px_rgba(239,68,68,0.4)]';
      case 'Needs Cleaning': return 'bg-status-cleaning text-white shadow-[0_0_10px_rgba(234,179,8,0.4)]';
      case 'Under Maintenance': return 'bg-status-maintenance text-white shadow-[0_0_10px_rgba(249,115,22,0.4)]';
      case 'Booked': return 'bg-status-reserved text-white shadow-[0_0_10px_rgba(59,130,246,0.4)]';
      default: return 'bg-slate-700 text-slate-200';
    }
  };

  const columns = [
    { header: 'Room No', accessor: 'room_number', cell: (row) => <span className="font-bold text-white">{row.room_number}</span> },
    { header: 'Type', accessor: 'room_type' },
    { header: 'Floor', accessor: 'floor' },
    { header: 'Capacity', accessor: 'capacity' },
    { header: 'Price / Night', accessor: 'price_per_night', cell: (row) => `$${row.price_per_night.toFixed(2)}` },
    { 
      header: 'Status', 
      accessor: 'status',
      cell: (row) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(row.status)}`}>
          {row.status}
        </span>
      )
    }
  ];

  return (
    <div className="p-8 space-y-6 h-full overflow-y-auto animate-fade-in text-text-main">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">Rooms Management</h2>
          <p className="text-text-muted mt-1 font-medium">Manage hotel inventory, pricing, and statuses.</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={18} /> Add Room
        </button>
      </div>

      {loading ? (
        <div className="glass-card p-12 flex flex-col items-center justify-center space-y-4">
          <div className="w-10 h-10 border-4 border-white/10 border-t-brand-primary rounded-full animate-spin"></div>
          <p className="text-text-muted font-medium">Loading rooms...</p>
        </div>
      ) : (
        <DataTable 
          columns={columns} 
          data={rooms} 
          onRowClick={(row) => console.log('Clicked room:', row)}
        />
      )}
    </div>
  );
};

export default Rooms;
