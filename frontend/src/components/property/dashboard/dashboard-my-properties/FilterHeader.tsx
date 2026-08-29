"use client";

import { useApi } from "@/lib/api-client";
import { PropertyType } from "@/types/property";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import Select from "react-select";

interface FilterHeaderProps {
  filters: {
    search: string;
    propertyType: string;
    bedrooms: number;
  };
  onFilterChange: (filters: FilterHeaderProps["filters"]) => void;
}

const FilterHeader: React.FC<FilterHeaderProps> = ({
  filters,
  onFilterChange,
}) => {
  const api = useApi();
  const [propertyTypes, setPropertyTypes] = useState<PropertyType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const isMounted = useRef(true);
  const hasInitialFetch = useRef(false);
  const debounceTimer = useRef<NodeJS.Timeout>();

  // Fetch des types de propriété
  useEffect(() => {
    if (!hasInitialFetch.current) {
      const fetchPropertyTypes = async () => {
        if (!isMounted.current) return;

        try {
          setIsLoading(true);
          const response = await api.get<PropertyType[]>("/types");

          if (
            // isMounted.current &&
            Array.isArray(response)
          ) {
            setPropertyTypes(response);
          }
        } catch (error) {
          // if (isMounted.current) {
          console.error("Error fetching property types:", error);
          toast.error("Erreur lors du chargement des types de propriété");
          // }
        } finally {
          // if (isMounted.current) {
          setIsLoading(false);
          // }
        }
      };

      hasInitialFetch.current = true;
      fetchPropertyTypes();
    }

    return () => {
      isMounted.current = false;
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, []); // Suppression de la dépendance api

  const handleChange = useCallback(
    (field: keyof FilterHeaderProps["filters"], value: any) => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }

      const newFilters = {
        ...filters,
        [field]: value,
      };

      debounceTimer.current = setTimeout(() => {
        onFilterChange(newFilters);
      }, 300);
    },
    [filters, onFilterChange]
  );

  const propertyTypeOptions = propertyTypes.map((type) => ({
    value: type.id,
    label: type.title,
  }));

  const bedroomOptions = [1, 2, 3, 4, 5].map((num) => ({
    value: num,
    label: `${num} chambre${num > 1 ? "s" : ""}`,
  }));

  const selectedPropertyType = propertyTypeOptions.find(
    (option) => option.value === filters.propertyType
  );

  const selectedBedrooms = filters.bedrooms
    ? {
        value: filters.bedrooms,
        label: `${filters.bedrooms} chambre${filters.bedrooms > 1 ? "s" : ""}`,
      }
    : null;

  return (
    <div className="dashboard_search_meta d-flex justify-content-end">
      <div className="search_area">
        <input
          type="text"
          placeholder="Rechercher..."
          value={filters.search}
          onChange={(e) => handleChange("search", e.target.value)}
          className="form-control"
        />
      </div>
      <div className="ml20">
        <Select
          isLoading={isLoading}
          options={propertyTypeOptions}
          value={selectedPropertyType}
          onChange={(selected) => handleChange("propertyType", selected?.value)}
          placeholder="Type de propriété"
          isClearable
          isDisabled={isLoading}
          classNamePrefix="select"
          className="basic-select"
        />
      </div>
      <div className="ml20">
        <Select
          options={bedroomOptions}
          value={selectedBedrooms}
          onChange={(selected) => handleChange("bedrooms", selected?.value)}
          placeholder="Nombre de chambres"
          isClearable
          classNamePrefix="select"
          className="basic-select"
        />
      </div>
    </div>
  );
};

export default FilterHeader;
