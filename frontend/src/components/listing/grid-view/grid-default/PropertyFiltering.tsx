// PropertyFiltering.tsx avec les corrections de scroll
"use client";

import { Suspense, useMemo } from "react";
import { usePropertyService } from "@/services/property.service";
import { PropertyFormData } from "@/types/property";
import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import PaginationTwo from "../../PaginationTwo";
import ListingSidebar from "../../sidebar";
import FeaturedListings from "./FeatuerdListings";
import TopFilterBar from "./TopFilterBar";
import LoadingProperties from "./LoadingProperties";
import { Sheet } from "react-modal-sheet";

interface MobileFilterProps {
  isOpen: boolean;
  onClose: () => void;
  filterFunctions: any;
  children?: React.ReactNode;
}

const MobileFilter: React.FC<MobileFilterProps> = ({ 
  isOpen, 
  onClose, 
  filterFunctions 
}) => {
  // Correction: Débloquer le scroll lorsque le sheet se ferme
  useEffect(() => {
    if (!isOpen) {
      // Restaurer le scroll normal quand le modal est fermé
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.height = '';
    }
    
    return () => {
      // Nettoyage lors du démontage
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.height = '';
    };
  }, [isOpen]);

  return (
    <Sheet
      isOpen={isOpen}
      onClose={onClose}
      snapPoints={[0.85, 0.4]}
      initialSnap={0}
      onOpenStart={() => {
        // Ne pas bloquer le scroll global pendant l'ouverture
        setTimeout(() => {
          document.body.style.overflow = '';
        }, 300);
      }}
    >
      <Sheet.Container>
        <Sheet.Header>
          <div className="d-flex justify-content-between align-items-center px-3 py-2">
            <h5 className="mb-0">Filtres</h5>
            <button 
              className="btn-close" 
              onClick={onClose}
              aria-label="Fermer"
            ></button>
          </div>
          <div className="sheet-indicator mx-auto"></div>
        </Sheet.Header>
        <Sheet.Content>
          <div className="px-3 filter-sheet-content">
            <ListingSidebar filterFunctions={filterFunctions} isMobile={true} />
          </div>
        </Sheet.Content>
      </Sheet.Container>
      <Sheet.Backdrop onTap={onClose} />

      <style jsx>{`
        .sheet-indicator {
          width: 40px;
          height: 4px;
          background-color: #e0e0e0;
          border-radius: 2px;
          margin: 5px auto;
        }

        :global(.filter-sheet-content) {
          height: calc(85vh - 60px);
          overflow-y: auto;
          padding-bottom: 20px;
        }

        :global(.react-modal-sheet-container) {
          border-radius: 20px 20px 0 0 !important;
        }

        :global(.react-modal-sheet-backdrop) {
          background-color: rgba(0, 0, 0, 0.3) !important;
        }

        :global(.react-modal-sheet-header) {
          padding: 8px 0;
        }

        :global(.react-modal-sheet-drag-indicator) {
          display: none;
        }
      `}</style>
    </Sheet>
  );
};

// Composant de pagination personnalisé
const Pagination = ({ 
  currentPage, 
  totalPages, 
  onPageChange 
}: { 
  currentPage: number; 
  totalPages: number; 
  onPageChange: (page: number) => void;
}) => {
  const pageNumbers = useMemo(() => {
    const pages = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  }, [currentPage, totalPages]);

  return (
    <nav aria-label="Page navigation">
      <ul className="pagination pagination-sm justify-content-center">
        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
          <button
            className="page-link"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Précédent
          </button>
        </li>
        
        {pageNumbers[0] > 1 && (
          <>
            <li className="page-item">
              <button className="page-link" onClick={() => onPageChange(1)}>1</button>
            </li>
            {pageNumbers[0] > 2 && <li className="page-item disabled"><span className="page-link">...</span></li>}
          </>
        )}

        {pageNumbers.map(number => (
          <li key={number} className={`page-item ${currentPage === number ? 'active' : ''}`}>
            <button
              className="page-link"
              onClick={() => onPageChange(number)}
            >
              {number}
            </button>
          </li>
        ))}

        {pageNumbers[pageNumbers.length - 1] < totalPages && (
          <>
            {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && (
              <li className="page-item disabled"><span className="page-link">...</span></li>
            )}
            <li className="page-item">
              <button className="page-link" onClick={() => onPageChange(totalPages)}>
                {totalPages}
              </button>
            </li>
          </>
        )}

        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
          <button
            className="page-link"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Suivant
          </button>
        </li>
      </ul>
    </nav>
  );
};

function PropertyFilteringContent() {
  const ITEMS_PER_PAGE = 8;
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const { fetchProperties, buildSearchParams, isLoading } = usePropertyService();

  const [properties, setProperties] = useState<PropertyFormData[]>([]);
  const [pageItems, setPageItems] = useState<PropertyFormData[]>([]);
  const [pageContentTrac, setPageContentTrac] = useState<number[]>([]);
  const [totalCount, setTotalCount] = useState(0);

  const [currentSortingOption, setCurrentSortingOption] = useState(() => {
    const sortBy = searchParams.get('sortBy');
    const sortOrder = searchParams.get('sortOrder');
    if (sortBy === 'price' && sortOrder === 'asc') return 'Price Low';
    if (sortBy === 'price' && sortOrder === 'desc') return 'Price High';
    return 'Newest';
  });
  
  const [pageNumber, setPageNumber] = useState(() => Number(searchParams.get('page')) || 1);
  const [colstyle, setColstyle] = useState(false);
  const [listingStatus, setListingStatus] = useState(() => {
    const status = searchParams.get('status');
    if (status === 'sale') return 'Buy';
    if (status === 'rent') return 'Rent';
    return 'All';
  });
  
  const [propertyTypes, setPropertyTypes] = useState<string[]>(() => {
    const type = searchParams.get('type');
    return type ? [type] : [];
  });
  
  const [priceRange, setPriceRange] = useState<[number, number]>(() => [
    Number(searchParams.get('prixMin')) || 0,
    Number(searchParams.get('prixMax')) || 10000000000
  ]);
  
  const [bedrooms, setBedrooms] = useState(() => Number(searchParams.get('bedroom')) || 0);
  const [bathrooms, setBathrooms] = useState(() => Number(searchParams.get('bath')) || 0);
  const [location, setLocation] = useState(() => searchParams.get('city') || 'All Cities');
  const [squareFootage, setSquareFootage] = useState<[number, number]>(() => [
    Number(searchParams.get('surfaceMin')) || 0,
    Number(searchParams.get('surfaceMax')) || 0
  ]);
  
  const [allProperties, setAllProperties] = useState<PropertyFormData[]>([]); 
  const [isLocalFilter, setIsLocalFilter] = useState(false);
  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('query') || '');

  // Correction: S'assurer que le scroll est toujours activé
  useEffect(() => {
    // Débloquer le scroll au chargement du composant
    document.body.style.overflow = 'auto';
    document.body.style.height = 'auto';
    document.documentElement.style.overflow = 'auto';
    document.documentElement.style.height = 'auto';
    
    return () => {
      // Nettoyage
      document.body.style.overflow = '';
      document.body.style.height = '';
      document.documentElement.style.overflow = '';
      document.documentElement.style.height = '';
    };
  }, []);

  const updateURL = (params: URLSearchParams) => {
    if (typeof window !== 'undefined') {
      router.push(`${window.location.pathname}?${params.toString()}`, { scroll: false });
    }
  };

  const handlePageChange = (newPage: number) => {
    setPageNumber(newPage);
    if (isLocalFilter) {
      const startIndex = (newPage - 1) * ITEMS_PER_PAGE;
      const endIndex = startIndex + ITEMS_PER_PAGE;
      const paginatedItems = allProperties
        .filter(property =>
          searchQuery ? 
            property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            property.description.toLowerCase().includes(searchQuery.toLowerCase())
          : true
        )
        .slice(startIndex, endIndex);
      
      setPageItems(paginatedItems);
      updatePageContentTrac(newPage, paginatedItems.length);
    } else {
      loadProperties();
    }
  };

  const updatePageContentTrac = (page: number, totalItems: number) => {
    const start = (page - 1) * ITEMS_PER_PAGE + 1;
    const end = Math.min(page * ITEMS_PER_PAGE, totalItems);
    setPageContentTrac([start, end, totalItems]);
  };

  const loadProperties = async () => {
    try {
      const params = buildSearchParams({
        page: pageNumber,
        limit: 8,
        prixMin: priceRange[0],
        prixMax: priceRange[1],
        surfaceMin: squareFootage[0],
        surfaceMax: squareFootage[1],
        bedroom: bedrooms,
        bath: bathrooms,
        type: propertyTypes[0],
        status: listingStatus !== 'All' ? 
          listingStatus.toLowerCase() === 'buy' ? 'sale' : 'rent' 
          : undefined,
        city: location !== 'All Cities' ? location : undefined,
        sortBy: currentSortingOption === 'Newest' ? 'createdAt' : 'price',
        sortOrder: currentSortingOption === 'Price Low' ? 'asc' : 'desc',
        query: isLocalFilter ? undefined : searchQuery
      });

      updateURL(params);

      const response = await fetchProperties(params);

      setAllProperties(response.items);

      if (isLocalFilter && searchQuery) {
        const filteredItems = response.items.filter(property => 
          property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          property.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setPageItems(filteredItems);
        setTotalCount(filteredItems.length);
      } else {
        setPageItems(response.items);
        setTotalCount(response.total);
      }

      const start = (pageNumber - 1) * 8 + 1;
      const end = Math.min(pageNumber * 8, isLocalFilter ? pageItems.length : response.total);
      setPageContentTrac([start, end, isLocalFilter ? pageItems.length : response.total]);
    } catch (error) {
      console.error("Error loading properties:", error);
    }
  };

  const handleSearchQueryChange = (query: string) => {
    setSearchQuery(query);
    if (isLocalFilter) {
      const filteredItems = allProperties.filter(property =>
        property.title.toLowerCase().includes(query.toLowerCase()) ||
        property.description.toLowerCase().includes(query.toLowerCase())
      );
      
      setTotalCount(filteredItems.length);
      setPageNumber(1);
      const paginatedItems = filteredItems.slice(0, ITEMS_PER_PAGE);
      setPageItems(paginatedItems);
      updatePageContentTrac(1, filteredItems.length);
    }
  };

  useEffect(() => {
    loadProperties();
  }, [
    pageNumber,
    currentSortingOption,
    priceRange,
    squareFootage,
    bedrooms,
    bathrooms,
    propertyTypes,
    listingStatus,
    location,
    searchQuery
  ]);

  const resetFilter = () => {
    router.push('/property-list', { scroll: false });    
    setListingStatus("All");
    setPropertyTypes([]);
    setPriceRange([0, 10000000000]);
    setBedrooms(0);
    setBathrooms(0);
    setLocation("All Cities");
    setSquareFootage([0, 0]);
    setSearchQuery("");
    setCurrentSortingOption("Newest");
    setPageNumber(1);
  };
  
  const filterFunctions = {
    handlelistingStatus: setListingStatus,
    handlepropertyTypes: (type: string) => setPropertyTypes([type]),
    handlepriceRange: setPriceRange,
    handlebedrooms: setBedrooms,
    handlebathrooms: setBathrooms,
    handlelocation: setLocation,
    handlesquirefeet: setSquareFootage,
    resetFilter,
    propertyTypes,
    priceRange,
    listingStatus,
    bedrooms,
    bathrooms,
    location,
    squareFootage,
    setSearchQuery: handleSearchQueryChange,
    localFilter: isLocalFilter
  };

  const toggleFilterMode = () => {
    setIsLocalFilter(!isLocalFilter);
    setSearchQuery('');
  };

  const handleFavoriteUpdate = (updatedProperty: PropertyFormData) => {
    setPageItems(currentItems =>
      currentItems.map(item =>
        item.id === updatedProperty.id ? updatedProperty : item
      )
    );
  };

  const renderListings = () => {
    if (isLoading) {
      return <LoadingProperties />;
    }

    return (
      <>
        <FeaturedListings 
          colstyle={colstyle} 
          data={pageItems} 
          onFavoriteUpdate={handleFavoriteUpdate}
        />
        <div className="row mt-4">
          <div className="col-12">
            <Pagination
              currentPage={pageNumber}
              totalPages={Math.ceil(totalCount / ITEMS_PER_PAGE)}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      </>
    );
  };

  return (
    <section className="pt0 pb90 bgc-f7">
      <div className="container">
        <div className="row gx-xl-5">
          <div className="col-lg-4 d-none d-lg-block">
            <div className="form-check mb-3">
              <input
                type="checkbox"
                className="form-check-input"
                id="localFilterToggle"
                checked={isLocalFilter}
                onChange={toggleFilterMode}
              />
              <label className="form-check-label" htmlFor="localFilterToggle">
                Recherche rapide (filtrage local)
              </label>
            </div>
            <ListingSidebar filterFunctions={filterFunctions} />
          </div>
          <div className="d-lg-none position-fixed bottom-0 start-0 w-100 p-3 filter-button-container" style={{ zIndex: 1000 }}>
            <button
              className="btn btn-primary w-100 rounded-pill"
              onClick={() => setIsMobileFilterOpen(true)}
            >
              <i className="fas fa-filter me-2"></i>
              Filtres
            </button>
          </div>
          <MobileFilter
            isOpen={isMobileFilterOpen}
            onClose={() => setIsMobileFilterOpen(false)}
            filterFunctions={filterFunctions}
          />
          <div className="col-lg-8">
            <div className="row align-items-center mb20">
              <TopFilterBar
                pageContentTrac={pageContentTrac}
                colstyle={colstyle}
                setColstyle={setColstyle}
                setCurrentSortingOption={setCurrentSortingOption}
              />
            </div>

            <div className="row mt15">
              {renderListings()}
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        html, body {
          overflow-y: auto !important;
          height: auto !important;
          position: relative !important;
        }
        
        /* Correction: s'assurer que le bouton de filtre n'empêche pas le scroll en bas de page */
        .filter-button-container {
          padding-bottom: calc(0.75rem + env(safe-area-inset-bottom)) !important;
          background: linear-gradient(to top, rgba(255,255,255,1) 0%, rgba(255,255,255,0.9) 80%, rgba(255,255,255,0) 100%);
        }
        
        /* Ajouter de l'espace en bas pour le bouton fixe sur mobile */
        @media (max-width: 992px) {
          .pb90 {
            padding-bottom: 120px !important;
          }
        }

        .pagination {
          margin-bottom: 0;
        }
        .page-link {
          color: #eb6753;
          border-color: #dee2e6;
          padding: 0.375rem 0.75rem;
        }
        .page-item.active .page-link {
          background-color: #eb6753;
          border-color: #eb6753;
          color: white;
        }
        .page-link:hover {
          color: #eb6753;
          background-color: #e9ecef;
          border-color: #dee2e6;
        }
        .page-item.disabled .page-link {
          color: #6c757d;
        }
      `}</style>
    </section>
  );
}

export default function PropertyFiltering() {
  return (
    <Suspense fallback={<LoadingProperties />}>
      <PropertyFilteringContent />
    </Suspense>
  );
}