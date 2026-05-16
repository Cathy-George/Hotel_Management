import React, { useState } from 'react';
import { Search, Filter, ChevronLeft, ChevronRight, MoreVertical } from 'lucide-react';

const DataTable = ({ columns, data, onRowClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  // Filter data
  const filteredData = data.filter(row => 
    Object.values(row).some(val => 
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // Paginate
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  return (
    <div className="glass-card overflow-hidden flex flex-col">
      {/* Table Header / Toolbar */}
      <div className="p-5 border-b border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative w-full sm:w-72 group">
          <Search size={18} className="absolute left-3 top-2.5 text-text-muted group-focus-within:text-brand-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search records..." 
            className="w-full bg-dark-input border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm text-text-main focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all placeholder-text-muted"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="flex items-center gap-2 bg-dark-input border border-white/10 hover:border-white/20 px-4 py-2 rounded-xl text-sm font-semibold text-text-main transition-colors shadow-sm">
          <Filter size={16} /> Filters
        </button>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-dark-bg/50 border-b border-white/5">
              {columns.map((col, i) => (
                <th key={i} className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider whitespace-nowrap">
                  {col.header}
                </th>
              ))}
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {paginatedData.map((row, i) => (
              <tr 
                key={i} 
                onClick={() => onRowClick && onRowClick(row)}
                className="hover:bg-white/5 transition-colors cursor-pointer group"
              >
                {columns.map((col, j) => (
                  <td key={j} className="px-6 py-4 whitespace-nowrap text-sm text-text-main">
                    {col.cell ? col.cell(row) : row[col.accessor]}
                  </td>
                ))}
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <button className="text-text-muted hover:text-white p-1 rounded-md hover:bg-white/10 transition-colors opacity-0 group-hover:opacity-100">
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}
            {paginatedData.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="px-6 py-12 text-center text-text-muted">
                  No records found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="p-4 border-t border-white/5 flex items-center justify-between bg-dark-bg/30">
        <span className="text-sm text-text-muted">
          Showing <span className="font-semibold text-white">{filteredData.length > 0 ? (currentPage - 1) * rowsPerPage + 1 : 0}</span> to <span className="font-semibold text-white">{Math.min(currentPage * rowsPerPage, filteredData.length)}</span> of <span className="font-semibold text-white">{filteredData.length}</span> entries
        </span>
        <div className="flex gap-2">
          <button 
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-2 rounded-lg bg-dark-input border border-white/10 text-text-muted hover:text-white hover:border-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <button 
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages || totalPages === 0}
            className="p-2 rounded-lg bg-dark-input border border-white/10 text-text-muted hover:text-white hover:border-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataTable;
