"use client";

import { Suspense } from "react";
import { usePropertyService } from "@/services/property.service";
import { PropertyFormData } from "@/types/property";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import PaginationTwo from "../../PaginationTwo";
import ListingSidebar from "../../sidebar";
import FeaturedListings from "./FeatuerdListings";
import TopFilterBar from "./TopFilterBar";
import LoadingProperties from "./LoadingProperties";

function PropertyFilteringContent() {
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
    Number(searchParams.get('prixMax')) || 1000000000
  ]);
  
  const [bedrooms, setBedrooms] = useState(() => Number(searchParams.get('bedroom')) || 0);
  const [bathrooms, setBathrooms] = useState(() => Number(searchParams.get('bath')) || 0);
  const [location, setLocation] = useState(() => searchParams.get('city') || 'All Cities');
  const [squareFootage, setSquareFootage] = useState<[number, number]>(() => [
    Number(searchParams.get('surfaceMin')) || 0,
    Number(searchParams.get('surfaceMax')) || 0
  ]);
  
  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('query') || '');

  const updateURL = (params: URLSearchParams) => {
    const newURL = `${window.location.pathname}?${params.toString()}`;
    router.push(newURL, { scroll: false });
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
        sortOrder: currentSortingOption === 'Price Low' ? 'asc' : 'desc'
      });

      updateURL(params);

      const response = await fetchProperties(params);
      
      setProperties(response.items);
      setPageItems(response.items);
      setTotalCount(response.total);
      
      const start = (pageNumber - 1) * 8 + 1;
      const end = Math.min(pageNumber * 8, response.total);
      setPageContentTrac([start, end, response.total]);
    } catch (error) {
      console.error("Error loading properties:", error);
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
    const baseURL = window.location.pathname;
    router.push(baseURL, { scroll: false });

    setListingStatus("All");
    setPropertyTypes([]);
    setPriceRange([0, 1000000000]);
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
    setSearchQuery,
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
        <div className="row">
          {/* <PaginationTwo
            pageCapacity={8}
            totalCount={totalCount}
            pageNumber={pageNumber}
            setPageNumber={setPageNumber}
          /> */}
        </div>
      </>
    );
  };

  return (
    <section className="pt0 pb90 bgc-f7">
      <div className="container">
        <div className="row gx-xl-5">
          <div className="col-lg-4 d-none d-lg-block">
            <ListingSidebar filterFunctions={filterFunctions} />
          </div>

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