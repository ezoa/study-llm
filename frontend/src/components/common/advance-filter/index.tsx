"use client";
import { useRouter } from "next/navigation";
import Select from "react-select";
import { useEffect, useState } from "react";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";
import { useApi } from "@/lib/api-client";

interface ApiData {
  id: string;
  title: string;
  description: string;
  enable: boolean;
  createdAt: string;
  updatedAt: string;
}



interface SelectOption {
  value: string;
  label: string;
}

interface FilterState {
  propertyType: string;        // type
  bedrooms: string;           // bedroom
  bathrooms: string;          // bath
  location: string;           // city
  minSquareFeet: string;      // surfaceMin
  maxSquareFeet: string;      // surfaceMax
  minPrice: number;           // prixMin
  maxPrice: number;           // prixMax
  propertyStatus: string;     // status
  furnishingStatus: string;   // meuble (transformé en boolean)
  listingType: string

}

const AdvanceFilterModal = () => {
  const router = useRouter();
  const api = useApi();

  // États pour les données de l'API
  const [propertyTypes, setPropertyTypes] = useState<ApiData[]>([]);
  const [amenities, setAmenities] = useState<ApiData[]>([]);
  const [features, setFeatures] = useState<ApiData[]>([]);


  // État pour les filtres
  const [filterState, setFilterState] = useState<FilterState>({
    propertyType: "",
    bedrooms: "any",
    bathrooms: "any",
    location: "",
    minSquareFeet: "",
    maxSquareFeet: "",
    minPrice: 0,
    maxPrice: 100000000000,
    propertyStatus: "",
    furnishingStatus: "",
    listingType: "both"
  });

  // Options statiques
  const listingTypeOptions = [
    { value: "rent", label: "Location" },
    { value: "sale", label: "Vente" },
    { value: "both", label: "Location & Vente" },
  ];

  const furnishingOptions = [
    { value: "FURNISHED", label: "Meublé" },
    { value: "UNFURNISHED", label: "Non meublé" },
  ];

  const statusOptions = [
    { value: "available", label: "Disponible" },
    { value: "under_contract", label: "En attente" },
    { value: "sold", label: "Vendu" },
    { value: "rented", label: "Loué" },
    { value: "off_market", label: "N'est plus disponible" },
    { value: "maintenance", label: "En Maintenance" },
  ];

  const bedOptions = [
    { value: "any", label: "Indifférent" },
    { value: "1", label: "1+" },
    { value: "2", label: "2+" },
    { value: "3", label: "3+" },
    { value: "4", label: "4+" },
    { value: "5", label: "5+" },
  ];

  const bathOptions = [
    { value: "any", label: "Indifférent" },
    { value: "1", label: "1+" },
    { value: "2", label: "2+" },
    { value: "3", label: "3+" },
    { value: "4", label: "4+" },
    { value: "5", label: "5+" },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        // amenitiesResponse
        const [typesResponse, ] = await Promise.all([
          api.get<ApiData[]>('/types'),
          // api.get<ApiData[]>('/amneties'),
          // api.get<ApiData[]>('/features'),

        ]);

        setPropertyTypes(typesResponse);
        // setAmenities(amenitiesResponse);
        // setFeatures(featuresResponse);
      } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
      }
    };

    fetchData();
  }, []);

  const handleInputChange = (name: keyof FilterState, value: any) => {
    setFilterState(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePriceChange = (value: [number, number]) => {
    setFilterState(prev => ({
      ...prev,
      minPrice: value[0],
      maxPrice: value[1]
    }));
  };

  const handleReset = () => {
    setFilterState({
      propertyType: "",
      // propertyId: "",
      bedrooms: "any",
      bathrooms: "any",
      location: "",
      minSquareFeet: "",
      maxSquareFeet: "",
      // listingType: "",
      furnishingStatus: "",
      propertyStatus: "",
      // amenities: [],
      minPrice: 0,
      maxPrice: 100000,
      // features: [],
      listingType: "both"
    });
  };

  const handleSearch = () => {
    const searchParams = new URLSearchParams();
  
    // Prix
    if (filterState.minPrice > 0) {
      searchParams.append('prixMin', filterState.minPrice.toString());
    }
    if (filterState.maxPrice < 100000) {
      searchParams.append('prixMax', filterState.maxPrice.toString());
    }
  
    // Surface
    if (filterState.minSquareFeet) {
      searchParams.append('surfaceMin', filterState.minSquareFeet);
    }
    if (filterState.maxSquareFeet) {
      searchParams.append('surfaceMax', filterState.maxSquareFeet);
    }
  
    // Chambres et Salles de bain
    if (filterState.bedrooms && filterState.bedrooms !== 'any') {
      searchParams.append('bedroom', filterState.bedrooms);
    }
    if (filterState.bathrooms && filterState.bathrooms !== 'any') {
      searchParams.append('bath', filterState.bathrooms);
    }
  
    // Type de propriété
    if (filterState.propertyType) {
      searchParams.append('type', filterState.propertyType);
    }
  
    // Statut
    if (filterState.propertyStatus) {
      searchParams.append('status', filterState.propertyStatus);
    }
  
    // Ville
    if (filterState.location) {
      searchParams.append('city', filterState.location);
    }
  
    // Meublé/Non meublé
    if (filterState.furnishingStatus) {
      const isMeuble = filterState.furnishingStatus === 'FURNISHED';
      searchParams.append('meuble', isMeuble.toString());
    }
  
    // Pagination par défaut
    searchParams.append('page', '1');
    searchParams.append('limit', '10');
  
    // Tri par défaut
    searchParams.append('sortBy', 'createdAt');
    searchParams.append('sortOrder', 'desc');
  
    router.push(`/property-list?${searchParams.toString()}`);
  };

  const customStyles = {
    option: (styles: any, { isFocused, isSelected, isHovered }: any) => ({
      ...styles,
      backgroundColor: isSelected
        ? "#eb6753"
        : isHovered
        ? "#eb675312"
        : isFocused
        ? "#eb675312"
        : undefined,
    }),
  };

  return (
    <div className="modal-dialog modal-dialog-centered modal-lg">
      <div className="modal-content">
        <div className="modal-header pl30 pr30">
          <h5 className="modal-title">Recherche avancée</h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          />
        </div>

        <div className="modal-body pb-0">
          <div className="row">
            <div className="col-lg-12">
              <div className="widget-wrapper">
                <h6 className="list-title mb20">Fourchette de prix</h6>
                <div className="range-slider-style modal-version">
                  <div className="range-wrapper">
                    <Slider
                      range
                      max={100000000000}
                      min={0}
                      value={[filterState.minPrice, filterState.maxPrice]}
                      onChange={(value: any) => handlePriceChange(value)}
                      className="mt-4"
                    />
                    <div className="d-flex align-items-center mt-3">
                      <span>{filterState.minPrice.toLocaleString()} FCFA</span>
                      <i className="fa-sharp fa-solid fa-minus mx-2 dark-color icon" />
                      <span>{filterState.maxPrice.toLocaleString()} FCFA</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row mt-4">
            <div className="col-sm-6">
              <div className="widget-wrapper">
                <h6 className="list-title">Type de bien</h6>
                <div className="form-style2 input-group">
                  {/* <Select
                    value={propertyTypes.find(type => type.id === filterState.propertyType)}
                    onChange={(option) => handleInputChange('propertyType', option?.id)}
                    options={propertyTypes.map(type => ({
                      value: type.id,
                      label: type.title
                    }))}
                    styles={customStyles}
                    className="select-custom"
                    classNamePrefix="select"
                    isClearable
                    placeholder="Sélectionner un type"
                  /> */}
                  <Select<SelectOption>
                    value={
                      filterState.propertyType 
                        ? {
                            value: filterState.propertyType,
                            label: propertyTypes.find(type => type.id === filterState.propertyType)?.title || ''
                          }
                        : null
                    }
                    onChange={(option) => handleInputChange('propertyType', option?.value)}
                    options={propertyTypes.map(type => ({
                      value: type.id,
                      label: type.title
                    }))}
                    styles={customStyles}
                    className="select-custom"
                    classNamePrefix="select"
                    isClearable
                    placeholder="Sélectionner un type"
                  />
                </div>
              </div>
            </div>

            <div className="col-sm-6">
              <div className="widget-wrapper">
                <h6 className="list-title">Type d'annonce</h6>
                <div className="form-style2 input-group">
                  <Select
                    value={listingTypeOptions.find(opt => opt.value === filterState.listingType)}
                    onChange={(option) => handleInputChange('listingType', option?.value)}
                    options={listingTypeOptions}
                    styles={customStyles}
                    className="select-custom"
                    classNamePrefix="select"
                    isClearable
                    placeholder="Sélectionner le type d'annonce"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="row mt-3">
            <div className="col-sm-6">
              <div className="widget-wrapper">
                <h6 className="list-title">Chambres</h6>
                <div className="form-style2 input-group">
                  <Select
                    value={bedOptions.find(opt => opt.value === filterState.bedrooms)}
                    onChange={(option) => handleInputChange('bedrooms', option?.value)}
                    options={bedOptions}
                    styles={customStyles}
                    className="select-custom"
                    classNamePrefix="select"
                    placeholder="Nombre de chambres"
                  />
                </div>
              </div>
            </div>

            <div className="col-sm-6">
              <div className="widget-wrapper">
                <h6 className="list-title">Salles de bain</h6>
                <div className="form-style2 input-group">
                  <Select
                    value={bathOptions.find(opt => opt.value === filterState.bathrooms)}
                    onChange={(option) => handleInputChange('bathrooms', option?.value)}
                    options={bathOptions}
                    styles={customStyles}
                    className="select-custom"
                    classNamePrefix="select"
                    placeholder="Nombre de salles de bain"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="row mt-3">
            <div className="col-sm-6">
              <div className="widget-wrapper">
                <h6 className="list-title">État du bien</h6>
                <div className="form-style2 input-group">
                  <Select
                    value={statusOptions.find(opt => opt.value === filterState.propertyStatus)}
                    onChange={(option) => handleInputChange('propertyStatus', option?.value)}
                    options={statusOptions}
                    styles={customStyles}
                    className="select-custom"
                    classNamePrefix="select"
                    isClearable
                    placeholder="État du bien"
                  />
                </div>
              </div>
            </div>

            <div className="col-sm-6">
              <div className="widget-wrapper">
                <h6 className="list-title">Ameublement</h6>
                <div className="form-style2 input-group">
                  <Select
                    value={furnishingOptions.find(opt => opt.value === filterState.furnishingStatus)}
                    onChange={(option) => handleInputChange('furnishingStatus', option?.value)}
                    options={furnishingOptions}
                    styles={customStyles}
                    className="select-custom"
                    classNamePrefix="select"
                    isClearable
                    placeholder="Type d'ameublement"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="row mt-3">
            {/* <div className="col-sm-6">
              <div className="widget-wrapper">
                <h6 className="list-title">ID du bien</h6>
                <div className="form-style2">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Ex: RT04949213"
                    value={filterState.propertyId}
                    onChange={(e) => handleInputChange('propertyId', e.target.value)}
                  />
                </div>
              </div>
            </div> */}

            <div className="col-sm-6">
              <div className="widget-wrapper">
                <h6 className="list-title">Superficie (m²)</h6>
                <div className="space-area">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="form-style1">
                      <input
                        type="number"
                        className="form-control"
                        placeholder="Min."
                        value={filterState.minSquareFeet}
                        onChange={(e) => handleInputChange('minSquareFeet', e.target.value)}
                      />
                    </div>
                    <span className="dark-color">-</span>
                    <div className="form-style1">
                      <input
                        type="number"
                        className="form-control"
                        placeholder="Max"
                        value={filterState.maxSquareFeet}
                        onChange={(e) => handleInputChange('maxSquareFeet', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* <div className="row mt-3">
            <div className="col-lg-12">
              <div className="widget-wrapper mb0">
                <h6 className="list-title mb10">Commodités</h6>
                <div className="amenities-list">
                  <div className="row">
                    {amenities.map((amenity) => (
                      <div className="col-sm-4" key={amenity.id}>
                        <div className="checkbox-style1">
                          <label className="custom_checkbox">
                            {amenity.title}
                            <input
                              type="checkbox"
                              checked={filterState.amenities.includes(amenity.id)}
                              onChange={(e) => {
                                const newAmenities = e.target.checked
                                  ? [...filterState.amenities, amenity.id]
                                  : filterState.amenities.filter(id => id !== amenity.id);
                                handleInputChange('amenities', newAmenities);
                              }}
                            />
                            <span className="checkmark" />
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div> */}
          <div className="row mt-3">
          {/* <div className="col-lg-12">
            <div className="widget-wrapper mb0">
              <h6 className="list-title mb10">Caractéristiques</h6>
              <div className="features-list">
                <div className="row">
                  {features.map((feature) => (
                    <div className="col-sm-4" key={feature.id}>
                      <div className="checkbox-style1">
                        <label className="custom_checkbox">
                          {feature.title}
                          <input
                            type="checkbox"
                            checked={filterState.features?.includes(feature.id)}
                            onChange={(e) => {
                              const newFeatures = e.target.checked
                                ? [...(filterState.features || []), feature.id]
                                : (filterState.features || []).filter(id => id !== feature.id);
                              handleInputChange('features', newFeatures);
                            }}
                          />
                          <span className="checkmark" />
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div> */}
        </div>
        </div>

        <div className="modal-footer justify-content-between mt-4">
          <button 
            className="reset-button"
            onClick={handleReset}
          >
            <span className="flaticon-turn-back" />
            <u>Réinitialiser les filtres</u>
          </button>
          <div className="btn-area">
            <button 
              data-bs-dismiss="modal" 
              type="submit" 
              className="ud-btn btn-thm"
              onClick={handleSearch}
            >
              <span className="flaticon-search align-text-top pr10" />
              Rechercher
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .modal-content {
          border-radius: 8px;
          border: none;
          box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
        }

        .modal-header {
          border-bottom: 1px solid #eaeaea;
          padding: 20px 30px;
        }

        .modal-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: #2d3436;
        }

        .list-title {
          font-size: 0.9rem;
          font-weight: 600;
          color: #2d3436;
          margin-bottom: 10px;
        }

        .widget-wrapper {
          margin-bottom: 1rem;
        }

        .range-wrapper {
          padding: 10px 0;
        }

        .form-control {
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          padding: 8px 12px;
          font-size: 0.9rem;
          transition: all 0.3s ease;
        }

        .form-control:focus {
          border-color: #eb6753;
          box-shadow: 0 0 0 2px rgba(235, 103, 83, 0.1);
        }

        .form-control::placeholder {
          color: #a0aec0;
        }

        .space-area {
          padding: 10px 0;
        }

        .dark-color {
          color: #2d3436;
          padding: 0 10px;
        }

        .amenities-list {
          margin-top: 10px;
        }

        .checkbox-style1 {
          margin-bottom: 10px;
        }

        .custom_checkbox {
          display: flex;
          align-items: center;
          cursor: pointer;
          font-size: 0.9rem;
          color: #4a5568;
        }

        .custom_checkbox input {
          margin-right: 8px;
        }

        .reset-button {
          background: none;
          border: none;
          color: #eb6753;
          font-size: 0.9rem;
          cursor: pointer;
          padding: 8px 16px;
          border-radius: 6px;
          transition: all 0.3s ease;
        }

        .reset-button:hover {
          background-color: rgba(235, 103, 83, 0.1);
        }

        .reset-button u {
          text-decoration: none;
        }

        .btn-thm {
          background-color: #eb6753;
          color: white;
          border: none;
          padding: 8px 24px;
          border-radius: 6px;
          font-size: 0.9rem;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .btn-thm:hover {
          background-color: #e65442;
          transform: translateY(-1px);
        }

        .loading-indicator {
          display: inline-block;
          margin-right: 8px;
          width: 12px;
          height: 12px;
          border: 2px solid #ffffff;
          border-radius: 50%;
          border-top-color: transparent;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        /* Style pour le slider de prix */
        :global(.rc-slider) {
          margin: 20px 0;
        }

        :global(.rc-slider-track) {
          background-color: #eb6753;
        }

        :global(.rc-slider-handle) {
          border-color: #eb6753;
          background-color: white;
          box-shadow: 0 0 5px rgba(235, 103, 83, 0.3);
        }

        :global(.rc-slider-handle:hover) {
          border-color: #e65442;
        }

        :global(.rc-slider-handle:active) {
          border-color: #e65442;
          box-shadow: 0 0 5px rgba(235, 103, 83, 0.5);
        }

        /* Style pour les Select */
        :global(.select-custom .select__control) {
          border-color: #e2e8f0;
          box-shadow: none;
        }

        :global(.select-custom .select__control:hover) {
          border-color: #eb6753;
        }

        :global(.select-custom .select__control--is-focused) {
          border-color: #eb6753;
          box-shadow: 0 0 0 1px #eb6753;
        }

        :global(.select-custom .select__option--is-selected) {
          background-color: #eb6753;
        }

        :global(.select-custom .select__option:hover) {
          background-color: rgba(235, 103, 83, 0.1);
        }

        /* Responsive styles */
        @media (max-width: 768px) {
          .modal-dialog {
            margin: 0.5rem;
          }

          .modal-body {
            padding: 15px;
          }

          .col-sm-6 {
            margin-bottom: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default AdvanceFilterModal;