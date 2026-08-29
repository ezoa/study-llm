// Fichier: app/property-list/page.tsx
"use client";

import DefaultHeader from "@/components/common/DefaultHeader";
import Footer from "@/components/common/default-footer";
import MobileMenu from "@/components/common/mobile-menu";
import dynamic from "next/dynamic";

// Utilisation de dynamic import pour éviter les problèmes de SSR
const PropertyFiltering = dynamic(
  () => import("@/components/listing/grid-view/grid-default/PropertyFiltering"),
  { ssr: false, loading: () => <div className="text-center py-5">Chargement des propriétés...</div> }
);

const GridDefault = () => {
  return (
    <>
      {/* Main Header Nav */}
      <DefaultHeader />
      {/* End Main Header Nav */}

      {/* Mobile Nav  */}
      <MobileMenu />
      {/* End Mobile Nav  */}

      {/* Breadcumb Sections */}
      <section className="breadcumb-section bgc-f7 py-3">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="breadcumb-style1 text-center">
                <h2 className="title h4 mb-2">Liste des propriétés</h2>
                <div className="breadcumb-list small">
                  <a href="/" className="text-decoration-none">Accueil</a>
                  <a href="/property-list" className="text-decoration-none">Propriétés</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Breadcumb Sections */}

      {/* Property Filtering */}
      <PropertyFiltering />
      {/* Property Filtering */}

      {/* Start Our Footer */}
      <section className="footer-style1 pt60 pb-0">
        <Footer />
      </section>
      {/* End Our Footer */}
    </>
  );
};

export default GridDefault;



// import DefaultHeader from "@/components/common/DefaultHeader";
// import Footer from "@/components/common/default-footer";
// import MobileMenu from "@/components/common/mobile-menu";
// import PropertyFiltering from "@/components/listing/grid-view/grid-default/PropertyFiltering";


// export const metadata = {
//   title: "Gird Default || Baracah - Trouver votre maison de rêvee",
// };

// const GridDefault = () => {
//   return (
//     <>
//       {/* Main Header Nav */}
//       <DefaultHeader />
//       {/* End Main Header Nav */}

//       {/* Mobile Nav  */}
//       <MobileMenu />
//       {/* End Mobile Nav  */}

//       {/* Breadcumb Sections */}
//       <section className="breadcumb-section bgc-f7 py-3">
//         <div className="container">
//           <div className="row">
//             <div className="col-12">
//               <div className="breadcumb-style1 text-center">
//                 <h2 className="title h4 mb-2">Liste des propriétés</h2>
//                 <div className="breadcumb-list small">
//                   <a href="#" className="text-decoration-none">Accueil</a>
//                   <a href="#" className="text-decoration-none">Propriétés</a>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//       {/* End Breadcumb Sections */}

//       {/* Property Filtering */}
//       <PropertyFiltering />
//       {/* Property Filtering */}

//       {/* Start Our Footer */}
//       <section className="footer-style1 pt60 pb-0">
//         <Footer />
//       </section>
//       {/* End Our Footer */}
//     </>
//   );
// };

// export default GridDefault;
