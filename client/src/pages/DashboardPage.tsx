import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { getLeads, deleteLead, exportLeadsCSV } from '../api/leads';
import { Lead, LeadFilters, PaginationMeta } from '../types';
import { debounce } from '../utils/debounce';
import LeadTable from '../components/LeadTable';
import LeadModal from '../components/LeadModal';
import Pagination from '../components/Pagination';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';

const DashboardPage = () => {
  const { user, logout } = useAuth();

  const [leads, setLeads] = useState<Lead[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta>({
    total: 0, page: 1, pages: 1, limit: 10,
  });
  const [filters, setFilters] = useState<LeadFilters>({
    page: 1, sort: 'latest',
  });
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editLead, setEditLead] = useState<Lead | null>(null);

  const fetchLeads = useCallback(async (currentFilters: LeadFilters) => {
    try {
      setLoading(true);
      setError('');
      const data = await getLeads(currentFilters);
      setLeads(data.leads);
      setPagination(data.pagination);
    } catch {
      setError('Failed to fetch leads. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLeads(filters);
  }, [filters, fetchLeads]);

  const debouncedSearch = useCallback(
    debounce((value: string) => {
      setFilters((prev) => ({ ...prev, search: value, page: 1 }));
    }, 300),
    []
  );

  const handleSearch = (value: string) => {
    setSearch(value);
    debouncedSearch(value);
  };

  const handleFilterChange = (key: keyof LeadFilters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value, page: 1 }));
  };

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({ ...prev, page }));
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this lead?')) return;
    try {
      await deleteLead(id);
      fetchLeads(filters);
    } catch {
      setError('Failed to delete lead.');
    }
  };

  const handleEdit = (lead: Lead) => {
    setEditLead(lead);
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setEditLead(null);
    fetchLeads(filters);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900">Smart Leads</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500">
            {user?.name} —{' '}
            <span className="capitalize font-medium text-blue-600">
              {user?.role}
            </span>
          </span>
          <button
            onClick={logout}
            className="text-sm text-red-500 hover:text-red-700 font-medium"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Leads</h2>
            <p className="text-sm text-gray-500 mt-1">
              {pagination.total} total leads
            </p>
          </div>
          <div className="flex gap-3">
            {user?.role === 'admin' && (
              <button
                onClick={exportLeadsCSV}
                className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 font-medium transition"
              >
                Export CSV
              </button>
            )}
            <button
              onClick={() => setShowModal(true)}
              className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition"
            >
              + Add Lead
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6 space-y-4">
          <SearchBar value={search} onChange={handleSearch} />
          <FilterBar filters={filters} onChange={handleFilterChange} />
        </div>

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        {/* Table */}
        <div className="bg-white rounded-xl border border-gray-200">
          <LeadTable
            leads={leads}
            loading={loading}
            onEdit={handleEdit}
            onDelete={handleDelete}
            userRole={user?.role ?? 'sales'}
          />
        </div>

        {/* Pagination */}
        {!loading && leads.length > 0 && (
          <div className="mt-4">
            <Pagination
              pagination={pagination}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <LeadModal
          lead={editLead}
          onClose={handleModalClose}
        />
      )}
    </div>
  );
};

export default DashboardPage;