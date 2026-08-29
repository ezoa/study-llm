import React from "react";

interface ReservationsFilterHeaderProps {
  filters: Record<string, any>;
  onFilterChange: (filters: Record<string, any>) => void;
}

const ReservationsFilterHeader: React.FC<ReservationsFilterHeaderProps> = ({
  filters,
  onFilterChange,
}) => {
  const handleInputChange = (
    e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    const newFilters = {
      ...filters,
      [name]: value,
    };
    onFilterChange(newFilters);
  };

  return (
    <div className="row">
      <div className="col-md-3">
        <select
          name="status"
          className="form-control"
          value={filters.status || ""}
          onChange={handleInputChange}
        >
          <option value="">Tous les statuts</option>
          <option value="occupied">Occupé</option>
          <option value="available">Disponible</option>
        </select>
      </div>
      <div className="col-md-3">
        <input
          type="date"
          name="startDate"
          className="form-control"
          value={filters.startDate || ""}
          onChange={handleInputChange}
          placeholder="Date de début"
        />
      </div>
      <div className="col-md-3">
        <input
          type="date"
          name="endDate"
          className="form-control"
          value={filters.endDate || ""}
          onChange={handleInputChange}
          placeholder="Date de fin"
        />
      </div>
      <div className="col-md-3">
        <input
          type="text"
          name="search"
          className="form-control"
          value={filters.search || ""}
          onChange={handleInputChange}
          placeholder="Rechercher..."
        />
      </div>
    </div>
  );
};

export default ReservationsFilterHeader;
