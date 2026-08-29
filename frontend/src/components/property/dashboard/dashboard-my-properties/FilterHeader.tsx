"use client";

import { useApi } from "@/lib/api-client";
import { PropertyType } from "@/types/property";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import Select from "react-select";
import { Sheet } from "react-modal-sheet";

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
  const [isMobile, setIsMobile] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const isMounted = useRef(true);
  const hasInitialFetch = useRef(false);
  const debounceTimer = useRef<NodeJS.Timeout>();

  // Détection du mode mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Fetch des types de propriété
  useEffect(() => {
    if (!hasInitialFetch.current) {
      const fetchPropertyTypes = async () => {
        if (!isMounted.current) return;

        try {
          setIsLoading(true);
          const response = await api.get<PropertyType[]>("/types");

          if (Array.isArray(response)) {
            setPropertyTypes(response);
          }
        } catch (error) {
          console.error("Error fetching property types:", error);
          toast.error("Erreur lors du chargement des types de propriété");
        } finally {
          setIsLoading(false);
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
  }, []); 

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
        if (isMobile) setIsFilterModalOpen(false);
      }, 300);
    },
    [filters, onFilterChange, isMobile]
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

  // Rendu des filtres
  const filterContent = (
    <div className="filter-content d-flex flex-column gap-3">
      <div className="search_area w-100">
        <input
          type="text"
          placeholder="Rechercher..."
          value={filters.search}
          onChange={(e) => handleChange("search", e.target.value)}
          className="form-control"
        />
      </div>
      <div className="w-100">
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
          menuPortalTarget={document.body}
          styles={{
            menuPortal: (base) => ({
              ...base,
              zIndex: 9999,
            }),
          }}
        />
      </div>
      <div className="w-100">
        <Select
          options={bedroomOptions}
          value={selectedBedrooms}
          onChange={(selected) => handleChange("bedrooms", selected?.value)}
          placeholder="Nombre de chambres"
          isClearable
          classNamePrefix="select"
          className="basic-select"
          menuPortalTarget={document.body}
          styles={{
            menuPortal: (base) => ({
              ...base,
              zIndex: 9999,
            }),
          }}
        />
      </div>
    </div>
  );

  // Rendu conditionnel selon le mode mobile ou desktop
  if (isMobile) {
    return (
      <>
        <button 
          className="btn btn-primary w-100 mb-3"
          onClick={() => setIsFilterModalOpen(true)}
        >
          <i className="fas fa-filter me-2"></i>
          Filtres
        </button>

        <Sheet
          isOpen={isFilterModalOpen}
          onClose={() => setIsFilterModalOpen(false)}
          snapPoints={[0.9]}
          initialSnap={0}
        >
          <Sheet.Container style={{ touchAction: 'none' }}>
            <Sheet.Header>
              <div className="px-4 py-3">
                <div className="d-flex justify-content-between align-items-center">
                  <h6 className="mb-0">Filtres</h6>
                  <button 
                    className="btn-close"
                    onClick={() => setIsFilterModalOpen(false)}
                  />
                </div>
                <div className="sheet-indicator mx-auto mt-2" />
              </div>
            </Sheet.Header>
            <Sheet.Content 
              style={{ 
                position: 'relative', 
                zIndex: 9999, 
                touchAction: 'pan-y',
                overflow: 'auto'
              }}
            >
              <div className="px-4 filter-mobile-container">
                {filterContent}
              </div>
            </Sheet.Content>
            <Sheet.Backdrop onTap={() => setIsFilterModalOpen(false)} />
          </Sheet.Container>
        </Sheet>

        <style jsx global>{`
          .filter-mobile-container {
            height: calc(90vh - 80px);
            overflow-y: auto;
            padding-bottom: 20px;
          }

          .sheet-indicator {
            width: 40px;
            height: 4px;
            background: #e0e0e0;
            border-radius: 2px;
          }

          /* Augmenter le z-index pour les menus déroulants */
          .select__menu-portal {
            z-index: 99999 !important;
          }
        `}</style>
      </>
    );
  }

  // Rendu desktop
  return (
    <div className="dashboard_search_meta d-flex justify-content-end">
      {filterContent}
    </div>
  );
};

export default FilterHeader;