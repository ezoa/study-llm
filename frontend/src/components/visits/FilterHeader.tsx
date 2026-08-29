// components/visits/FilterHeader.tsx
interface FilterHeaderProps {
  filters: any;
  onFilterChange: (filters: any) => void;
}

const FilterHeader: React.FC<FilterHeaderProps> = ({
  filters,
  onFilterChange,
}) => {
  return (
    <div className="dashboard_search_meta d-flex align-items-center justify-content-end">
      <div className="select-wrapper">
        <select
          value={filters.status}
          onChange={(e) =>
            onFilterChange({ ...filters, status: e.target.value })
          }
          className="selectpicker form-select"
        >
          <option value="all">Tous les statuts</option>
          <option value="new">Nouvelle</option>
          <option value="accepted">Acceptée</option>
          <option value="rejected">Rejetée</option>
          <option value="cancelled">Annulée</option>
        </select>
      </div>
    </div>
  );
};

export default FilterHeader;
