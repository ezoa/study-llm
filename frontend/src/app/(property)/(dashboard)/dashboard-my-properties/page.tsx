// components/property/dashboard/DashboardMyProperties.tsx
"use client";

import DashboardHeader from "@/components/common/DashboardHeader";
import MobileMenu from "@/components/common/mobile-menu";
import FilterHeader from "@/components/property/dashboard/dashboard-my-properties/FilterHeader";
import PropertyDataTable from "@/components/property/dashboard/dashboard-my-properties/PropertyDataTable";
import DboardMobileNavigation from "@/components/property/dashboard/DboardMobileNavigation";
import Footer from "@/components/property/dashboard/Footer";
import SidebarDashboard from "@/components/property/dashboard/SidebarDashboard";
import Pagination from "@/components/property/Pagination";
import { useUserPropertyService } from "@/services/user-property.service";
import { usePropertiesStore } from "@/store/propertiesStore";
import { useCallback, useEffect, useRef } from "react";
import { toast } from "react-hot-toast";

const DashboardMyProperties = () => {
  const { fetchUserProperties, deleteProperty } = useUserPropertyService();
  const initialFetchDone = useRef(false);
  const debounceTimer = useRef<NodeJS.Timeout>();

  const {
    properties,
    filters,
    currentPage,
    totalPages,
    isLoading,
    error,
    setProperties,
    setFilters,
    setCurrentPage,
    setTotalPages,
    setLoading,
    setError,
  } = usePropertiesStore();

  const fetchData = useCallback(
    async (page = currentPage) => {
      if (isLoading) return;

      try {
        setLoading(true);
        setError(null);

        const response = await fetchUserProperties({ page, ...filters });
        if (Array.isArray(response)) {
          setProperties(response);
          setTotalPages(Math.ceil(response.length / 10));
        }
      } catch (error) {
        console.error("Error fetching properties:", error);
        setError("Une erreur est survenue lors du chargement des propriétés");
        toast.error("Erreur lors du chargement des propriétés");
      } finally {
        setLoading(false);
      }
    },
    [fetchUserProperties, filters, currentPage, isLoading]
  );

  useEffect(() => {
    if (!initialFetchDone.current) {
      initialFetchDone.current = true;
      fetchData();
    }

    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, [fetchData]);

  const handleFilterChange = useCallback(
    (newFilters: typeof filters) => {
      setFilters(newFilters);
      setCurrentPage(1);

      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }

      debounceTimer.current = setTimeout(() => {
        fetchData(1);
      }, 500);
    },
    [fetchData, setFilters, setCurrentPage]
  );

  const handlePageChange = useCallback(
    (page: number) => {
      setCurrentPage(page);
      fetchData(page);
    },
    [fetchData, setCurrentPage]
  );

  const handleDelete = useCallback(
    async (propertyId: string) => {
      try {
        await deleteProperty(propertyId);
        toast.success("Propriété supprimée avec succès");
        fetchData(currentPage);
      } catch (error) {
        toast.error("Erreur lors de la suppression");
      }
    },
    [deleteProperty, fetchData, currentPage]
  );

  return (
    <>
      <DashboardHeader />
      <MobileMenu />

      <div className="dashboard_content_wrapper">
        <div className="dashboard dashboard_wrapper pr30 pr0-xl">
          <SidebarDashboard />

          <div className="dashboard__main pl0-md">
            <div className="dashboard__content bgc-f7">
              <div className="row pb40">
                <div className="col-lg-12">
                  <DboardMobileNavigation />
                </div>
              </div>

              <div className="row align-items-center pb40">
                <div className="col-xxl-3">
                  <div className="dashboard_title_area">
                    <h2>Mes Propriétés</h2>
                    <p className="text">Gérez vos propriétés</p>
                  </div>
                </div>
                <div className="col-xxl-9">
                  {/* <FilterHeader
                    filters={filters}
                    onFilterChange={handleFilterChange}
                  /> */}
                </div>
              </div>

              <div className="row">
                <div className="col-xl-12">
                  <div className="ps-widget bgc-white bdrs12 default-box-shadow2 p30 mb30 overflow-hidden position-relative">
                    {error && (
                      <div className="alert alert-danger">
                        {error}
                        <button
                          className="btn btn-link"
                          onClick={() => fetchData()}
                        >
                          Réessayer
                        </button>
                      </div>
                    )}

                    <div className="packages_table table-responsive">
                      <PropertyDataTable
                        properties={properties}
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onDelete={handleDelete}
                        isLoading={isLoading}
                      />

                      {totalPages > 1 && (
                        <div className="mt30">
                          <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={handlePageChange}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Footer />
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardMyProperties;
