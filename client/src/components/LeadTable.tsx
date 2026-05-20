import { useNavigate } from 'react-router-dom';
import { Lead } from '../types';
import { formatDate } from '../utils/formatDate';

interface LeadTableProps {
  leads: Lead[];
  loading: boolean;
  onEdit: (lead: Lead) => void;
  onDelete: (id: string) => void;
  userRole: string;
}

const statusColors: Record<string, string> = {
  New: 'bg-blue-100 text-blue-700',
  Contacted: 'bg-yellow-100 text-yellow-700',
  Qualified: 'bg-green-100 text-green-700',
  Lost: 'bg-red-100 text-red-700',
};

const sourceColors: Record<string, string> = {
  Website: 'bg-purple-100 text-purple-700',
  Instagram: 'bg-pink-100 text-pink-700',
  Referral: 'bg-orange-100 text-orange-700',
};

const LeadTable = ({ leads, loading, onEdit, onDelete, userRole }: LeadTableProps) => {
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="p-12 text-center">
        <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-gray-500 text-sm mt-3">Loading leads...</p>
      </div>
    );
  }

  if (leads.length === 0) {
    return (
      <div className="p-12 text-center">
        <div className="text-5xl mb-4">📋</div>
        <h3 className="text-gray-700 font-medium mb-1">No leads found</h3>
        <p className="text-gray-400 text-sm">
          Try adjusting your filters or add a new lead.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            <th className="text-left px-6 py-3 text-gray-600 font-medium">Name</th>
            <th className="text-left px-6 py-3 text-gray-600 font-medium">Email</th>
            <th className="text-left px-6 py-3 text-gray-600 font-medium">Status</th>
            <th className="text-left px-6 py-3 text-gray-600 font-medium">Source</th>
            <th className="text-left px-6 py-3 text-gray-600 font-medium">Created</th>
            <th className="text-left px-6 py-3 text-gray-600 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr
              key={lead._id}
              className="border-b border-gray-100 hover:bg-gray-50 transition"
            >
              <td className="px-6 py-4 font-medium text-gray-900">{lead.name}</td>
              <td className="px-6 py-4 text-gray-500">{lead.email}</td>
              <td className="px-6 py-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[lead.status]}`}>
                  {lead.status}
                </span>
              </td>
              <td className="px-6 py-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${sourceColors[lead.source]}`}>
                  {lead.source}
                </span>
              </td>
              <td className="px-6 py-4 text-gray-500">{formatDate(lead.createdAt)}</td>
              <td className="px-6 py-4">
                <div className="flex gap-3">
                  <button
                    onClick={() => navigate(`/leads/${lead._id}`)}
                    className="text-gray-600 hover:text-gray-900 font-medium"
                  >
                    View
                  </button>
                  <button
                    onClick={() => onEdit(lead)}
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Edit
                  </button>
                  {userRole === 'admin' && (
                    <button
                      onClick={() => onDelete(lead._id)}
                      className="text-red-500 hover:text-red-700 font-medium"
                    >
                      Delete
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LeadTable;