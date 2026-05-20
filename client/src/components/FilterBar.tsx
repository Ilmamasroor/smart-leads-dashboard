import { LeadFilters } from '../types';

interface FilterBarProps {
  filters: LeadFilters;
  onChange: (key: keyof LeadFilters, value: string) => void;
}

const FilterBar = ({ filters, onChange }: FilterBarProps) => {
  return (
    <div className="flex flex-wrap gap-3">
      <select
        value={filters.status ?? ''}
        onChange={(e) => onChange('status', e.target.value)}
        className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Statuses</option>
        <option value="New">New</option>
        <option value="Contacted">Contacted</option>
        <option value="Qualified">Qualified</option>
        <option value="Lost">Lost</option>
      </select>

      <select
        value={filters.source ?? ''}
        onChange={(e) => onChange('source', e.target.value)}
        className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Sources</option>
        <option value="Website">Website</option>
        <option value="Instagram">Instagram</option>
        <option value="Referral">Referral</option>
      </select>

      <select
        value={filters.sort ?? 'latest'}
        onChange={(e) => onChange('sort', e.target.value)}
        className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="latest">Latest First</option>
        <option value="oldest">Oldest First</option>
      </select>

      {(filters.status || filters.source || filters.search) && (
        <button
          onClick={() => {
            onChange('status', '');
            onChange('source', '');
            onChange('search', '');
          }}
          className="text-sm text-red-500 hover:text-red-700 font-medium px-3 py-2"
        >
          Clear Filters
        </button>
      )}
    </div>
  );
};

export default FilterBar;