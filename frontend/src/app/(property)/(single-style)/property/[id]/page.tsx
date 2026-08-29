"use client";
import DefaultHeader from "@/components/common/DefaultHeader";
import Footer from "@/components/common/default-footer";
import MobileMenu from "@/components/common/mobile-menu";
// import EnergyClass from "@/components/property/property-single-style/common/EnergyClass";
// import FloorPlans from "@/components/property/property-single-style/common/FloorPlans";
// import HomeValueChart from "@/components/property/property-single-style/common/HomeValueChart";
// import MortgageCalculator from "@/components/property/property-single-style/common/MortgageCalculator";
// import NearbySimilarProperty from "@/components/property/property-single-style/common/NearbySimilarProperty";
import OverView from "@/components/property/property-single-style/common/OverView";
import PropertyDetails from "@/components/property/property-single-style/common/PropertyDetails";
// import PropertyFeaturesAminites from "@/components/property/property-single-style/common/PropertyFeaturesAminites";
import PropertyHeader from "@/components/property/property-single-style/common/PropertyHeader";
import { usePropertyDetail } from "@/hooks/usePropertyDetail";
// import PropertyNearby from "@/components/property/property-single-style/common/PropertyNearby";
// import PropertyVideo from "@/components/property/property-single-style/common/PropertyVideo";
import ProperytyDescriptions from "@/components/property/property-single-style/common/ProperytyDescriptions";
import ReviewBoxForm from "@/components/property/property-single-style/common/ReviewBoxForm";
// import VirtualTour360 from "@/components/property/property-single-style/common/VirtualTour360";
// import WalkScore from "@/components/property/property-single-style/common/WalkScore";
import InfoWithForm from "@/components/property/property-single-style/common/more-info";
// import PropertyViews from "@/components/property/property-single-style/common/property-view";
import NearbySimilarProperty from "@/components/property/property-single-style/common/NearbySimilarProperty";
import AllReviews from "@/components/property/property-single-style/common/reviews";
import ContactWithAgent from "@/components/property/property-single-style/sidebar/ContactWithAgent";
import ScheduleBooking from "@/components/property/property-single-style/sidebar/ScheduleBooking";
import Link from "next/link";
import LoadingPropertyDetail from "@/components/property/property-single-style/LoadingPropertyDetail";
import PropertyAddress from "@/components/property/property-single-style/common/PropertyAddress";
import PropertyGallery from "@/components/property/property-single-style/single-v1/PropertyGallery";

// export const metadata = {
//   title: "Property Single V1 || Baracah - Trouver votre maison de rêvee",
// };

export default function PropertyDetail({ params }: { params: { id: string } }) {
  const { property, loading, error } = usePropertyDetail(params.id);

  if (loading) {
    return (
      <div>
        <DefaultHeader />
        <MobileMenu />

        <LoadingPropertyDetail />
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container text-center py-5">
        <div className="error-content bgc-white p30 bdrs12 default-box-shadow2">
          <i className="fas fa-exclamation-triangle text-warning fs-1 mb20"></i>
          <h3 className="mb10">Une erreur est survenue</h3>
          <p className="text-muted mb20">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="ud-btn btn-thm"
          >
            Réessayer
          </button>
        </div>
        <style jsx>{`
          .error-container {
            min-height: 60vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background-color: #f7f7f7;
          }
          .error-content {
            max-width: 400px;
            width: 90%;
            text-align: center;
          }
        `}</style>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="not-found-container text-center py-5">
        <div className="not-found-content bgc-white p30 bdrs12 default-box-shadow2">
          <i className="fas fa-home text-thm fs-1 mb20"></i>
          <h3 className="mb10">Propriété non trouvée</h3>
          <p className="text-muted mb20">
            La propriété que vous recherchez n'existe pas ou a été supprimée.
          </p>
          <Link href="/property-list" className="ud-btn btn-thm">
            Voir toutes les propriétés
          </Link>
        </div>
        <style jsx>{`
          .not-found-container {
            min-height: 60vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background-color: #f7f7f7;
          }
          .not-found-content {
            max-width: 400px;
            width: 90%;
            text-align: center;
          }
        `}</style>
      </div>
    );
  }
  return (
    <>
      {/* Main Header Nav */}
      <DefaultHeader />
      {/* End Main Header Nav */}

      {/* Mobile Nav  */}
      <MobileMenu />
      {/* End Mobile Nav  */}

      {/* Property All Single V1 */}
      <section className="pt60 pb90 bgc-f7">
        <div className="container">
          <div className="row">
            <PropertyHeader property={property} />
          </div>
          {/* End .row */}

          <div className="row mb30 mt30">
            <PropertyGallery property={property} />
          </div>
          {/* End .row */}

          <div className="row wrap">
            <div className="col-lg-8">
              <div className="ps-widget bgc-white bdrs12 default-box-shadow2 p30 mb30 overflow-hidden position-relative">
                {/* <h4 className="title fz17 mb30">Overview</h4> */}
                <div className="row">
                  <OverView property={property} />
                </div>
              </div>
              {/* End .ps-widget */}

              <div className="ps-widget bgc-white bdrs12 default-box-shadow2 p20 mb30 overflow-hidden position-relative">
                <h4 className="title fz17 mb30">Property Description</h4>
                <ProperytyDescriptions property={property} />
                {/* End property description */}

                <h4 className="title fz17 mb30 mt50">Property Details</h4>
                <div className="row">
                  <PropertyDetails property={property} />
                </div>
              </div>
              {/* End .ps-widget */}

              <div className="ps-widget bgc-white bdrs12 default-box-shadow2 p30 mb30 overflow-hidden position-relative">
                <h4 className="title fz17 mb30 mt30 d-none d-lg-block">Address</h4>
                <div className="row">
                  <PropertyAddress property={property} />
                </div>
              </div>
              {/* End .ps-widget */}

              <div className="ps-widget bgc-white bdrs12 default-box-shadow2 p30 mb30 overflow-hidden position-relative">
                <h4 className="title fz17 mb30">Features &amp; Amenities</h4>
                <div className="row">{/* <PropertyFeaturesAminites /> */}</div>
              </div>
              {/* End .ps-widget */}

              {/* <div className="ps-widget bgc-white bdrs12 default-box-shadow2 p30 mb30 overflow-hidden position-relative">
                <h4 className="title fz17 mb30">Get More Information</h4>
                <InfoWithForm />
              </div> */}
              {/* End .ps-widget */}

              <div className="ps-widget bgc-white bdrs12 default-box-shadow2 p30 mb30 overflow-hidden position-relative">
                <div className="row">
                  {/* <AllComments /> */}
                  <AllReviews propertyId={property.id} />
                </div>
                <h4 className="title fz17 mb30">Laisser un commentaire</h4>
                <div className="row">
                  <ReviewBoxForm propertyId={property.id} />
                </div>
              </div>
              {/* End .ps-widget */}

              {/* End .ps-widget */}
            </div>
            {/* End .col-8 */}

            <div className="col-lg-4">
              <div className="column">
                {/* <div className="default-box-shadow1 bdrs12 bdr1 p30 mb30-md bgc-white position-relative">
                  <h4 className="form-title mb5">Schedule a tour</h4>
                  <p className="text">Choose your preferred day</p>
                  <ScheduleTour />
                </div> */}

                <div className="default-box-shadow1 bdrs12 bdr1 mb30-md bgc-white position-relative">
                  <ScheduleBooking property={property} />
                </div>
                {/* End .Schedule a tour */}

                {/* <div className="agen-personal-info position-relative bgc-white default-box-shadow1 bdrs12 p30 mt30">
                  <div className="widget-wrapper mb-0">
                    <h6 className="title fz17 mb30">Get More Information</h6>
                    <ContactWithAgent />
                  </div>
                </div> */}
              </div>
            </div>
          </div>
          {/* End .row */}

          <div className="row mt30 align-items-center justify-content-between">
            {/* <div className="col-auto">
              <div className="main-title">
                <h2 className="title">Discover Our Featured Listings</h2>
                <p className="paragraph">
                  Aliquam lacinia diam quis lacus euismod
                </p>
              </div>
            </div> */}
            {/* End header */}

            <div className="col-auto mb30">
              <div className="row align-items-center justify-content-center">
                {/* <div className="col-auto">
                  <button className="featured-prev__active swiper_button">
                    <i className="far fa-arrow-left-long" />
                  </button>
                </div> */}
                {/* End prev */}

                {/* <div className="col-auto">
                  <div className="pagination swiper--pagination featured-pagination__active" />
                </div> */}
                {/* End pagination */}

                {/* <div className="col-auto">
                  <button className="featured-next__active swiper_button">
                    <i className="far fa-arrow-right-long" />
                  </button>
                </div> */}
                {/* End Next */}
              </div>
              {/* End .col for navigation and pagination */}
            </div>
            {/* End .col for navigation and pagination */}
          </div>
          {/* End .row */}

          <div className="row">
            <div className="col-lg-12">
              <div className="property-city-slider">
                {/* <NearbySimilarProperty /> */}
              </div>
            </div>
          </div>
          {/* End .row */}
        </div>
        {/* End .container */}
      </section>
      {/* End Property All Single V1  */}

      {/* Start Our Footer */}
      <section className="footer-style1 pt60 pb-0">
        <Footer />
      </section>
      {/* End Our Footer */}
    </>
  );
}
