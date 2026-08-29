// "use client";

// import DashboardHeader from "@/components/common/DashboardHeader";
// import MobileMenu from "@/components/common/mobile-menu";
// import PropertyDataTable from "@/components/property/dashboard/dashboard-my-properties/PropertyDataTable";
// import DboardMobileNavigation from "@/components/property/dashboard/DboardMobileNavigation";
// import Footer from "@/components/property/dashboard/Footer";
// import SidebarDashboard from "@/components/property/dashboard/SidebarDashboard";
// import Pagination from "@/components/property/Pagination";
// import { useUserPropertyService } from "@/services/user-property.service";
// import { PropertyFormData } from "@/types/property"; // Ajout du type PropertyFormData
// import { useCallback, useEffect, useState } from "react";
// import FilterHeader from "../../../../components/property/dashboard/dashboard-my-properties/FilterHeader";

// // export const metadata = {
// //   title: "Dashboard Properties || Baracah - Trouver votre maison de rêvee",
// // };

// const DashboardMyProperties = () => {
//   const [properties, setProperties] = useState<PropertyFormData[]>([]);
//   const [filters, setFilters] = useState({
//     search: "",
//     propertyType: "",
//     bedrooms: 0,
//   });
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(0);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const { fetchUserProperties } = useUserPropertyService();

//   const fetchData = useCallback(
//     async (page = 1) => {
//       if (isLoading) return;
//       setIsLoading(true);
//       setError(null);

//       try {
//         const response = await fetchUserProperties({ page, ...filters });
//         if (Array.isArray(response)) {
//           setProperties(response);
//         }
//         setProperties(response as PropertyFormData[]);
//       } catch (err) {
//         console.error("Error fetching user properties:", err);
//         setError(
//           "Une erreur est survenue lors de la récupération des propriétés."
//         );
//       } finally {
//         setIsLoading(false);
//       }
//     },
//     [fetchUserProperties, filters, isLoading]
//   ); // Dépendances de fetchData

//   const handleFilterChange = useCallback(
//     (newFilters: typeof filters) => {
//       setFilters(newFilters);
//       fetchData();
//     },
//     [fetchData]
//   );

//   const handlePageChange = useCallback(
//     (page: number) => {
//       setCurrentPage(page);
//       fetchData(page);
//     },
//     [fetchData]
//   );

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   return (
//     <>
//       {/* Main Header Nav */}
//       <DashboardHeader />
//       {/* End Main Header Nav */}

//       {/* Mobile Nav  */}
//       <MobileMenu />
//       {/* End Mobile Nav  */}

//       {/* dashboard_content_wrapper */}
//       <div className="dashboard_content_wrapper">
//         <div className="dashboard dashboard_wrapper pr30 pr0-xl">
//           <SidebarDashboard />
//           {/* End .dashboard__sidebar */}

//           <div className="dashboard__main pl0-md">
//             <div className="dashboard__content bgc-f7">
//               <div className="row pb40">
//                 <div className="col-lg-12">
//                   <DboardMobileNavigation />
//                 </div>
//                 {/* End .col-12 */}
//               </div>
//               {/* End .row */}

//               <div className="row align-items-center pb40">
//                 <div className="col-xxl-3">
//                   <div className="dashboard_title_area">
//                     <h2>My Properties</h2>
//                     <p className="text">We are glad to see you again!</p>
//                   </div>
//                 </div>
//                 <div className="col-xxl-9">
//                   <FilterHeader
//                     filters={filters}
//                     onFilterChange={handleFilterChange}
//                   />
//                 </div>
//               </div>
//               {/* End .row */}

//               <div className="row">
//                 <div className="col-xl-12">
//                   <div className="ps-widget bgc-white bdrs12 default-box-shadow2 p30 mb30 overflow-hidden position-relative">
//                     <div className="packages_table table-responsive">
//                       <PropertyDataTable
//                         properties={properties}
//                         currentPage={currentPage}
//                         totalPages={totalPages}
//                         onDelete={function (propertyId: string): void {
//                           throw new Error("Function not implemented.");
//                         }}
//                       />

//                       <div className="mt30">
//                         <Pagination
//                           currentPage={currentPage}
//                           totalPages={totalPages}
//                           onPageChange={handlePageChange}
//                         />
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//               {/* End .row */}
//             </div>
//             {/* End .dashboard__content */}

//             <Footer />
//           </div>
//           {/* End .dashboard__main */}
//         </div>
//       </div>
//       {/* dashboard_content_wrapper */}
//     </>
//   );
// };

// export default DashboardMyProperties;
