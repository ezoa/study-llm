'use client'

import React from "react";
import SearchBox from "./SearchBox";
import ListingStatus from "./ListingStatus";
import PropertyType from "./PropertyType";
import PriceSlider from "./PriceRange";
import Bedroom from "./Bedroom";
import Bathroom from "./Bathroom";
import Location from "./Location";
import SquareFeet from "./SquareFeet";

interface ListingSidebarProps {
  filterFunctions: any;
  isMobile?: boolean;
}

const ListingSidebar: React.FC<ListingSidebarProps> = ({ filterFunctions, isMobile = false }) => {
  return (
    <div className={isMobile ? "" : "list-sidebar-style1"}>
      <div className={isMobile ? "mb-4" : "widget-wrapper"}>
        <h6 className={isMobile ? "fw-bold mb-3" : "list-title"}>Find your home</h6>
        <SearchBox filterFunctions={filterFunctions} />
      </div>

      <div className={isMobile ? "mb-4" : "widget-wrapper"}>
        <h6 className={isMobile ? "fw-bold mb-3" : "list-title"}>Property Type</h6>
        <div className="checkbox-style1">
          <PropertyType filterFunctions={filterFunctions} />
        </div>
      </div>

      <div className={isMobile ? "mb-4" : "widget-wrapper"}>
        <h6 className={isMobile ? "fw-bold mb-3" : "list-title"}>Listing Status</h6>
        <div className="radio-element">
          <ListingStatus filterFunctions={filterFunctions} />
        </div>
      </div>

      <div className={isMobile ? "mb-4" : "widget-wrapper"}>
        <h6 className={isMobile ? "fw-bold mb-3" : "list-title"}>Price Range (FCFA)</h6>
        <div className="range-slider-style1">
          <PriceSlider filterFunctions={filterFunctions} />
        </div>
      </div>

      <div className={isMobile ? "mb-4" : "widget-wrapper"}>
        <h6 className={isMobile ? "fw-bold mb-3" : "list-title"}>Bedrooms</h6>
        <div className="d-flex">
          <Bedroom filterFunctions={filterFunctions} />
        </div>
      </div>

      <div className={isMobile ? "mb-4" : "widget-wrapper"}>
        <h6 className={isMobile ? "fw-bold mb-3" : "list-title"}>Bathrooms</h6>
        <div className="d-flex">
          <Bathroom filterFunctions={filterFunctions}  />
        </div>
      </div>

      <div className={isMobile ? "mb-4" : "widget-wrapper"}>
        <h6 className={isMobile ? "fw-bold mb-3" : "list-title"}>Square Feet</h6>
        <SquareFeet filterFunctions={filterFunctions}/>
      </div>

      <div className={`reset-area d-flex align-items-center justify-content-between ${isMobile ? "mt-4" : ""}`}>
        <div 
          onClick={() => filterFunctions.resetFilter()} 
          className="reset-button cursor"
        >
          <span className="flaticon-turn-back" />
          <u>Reset all filters</u>
        </div>
      </div>

      {isMobile && (
        <style jsx>{`
          h6 {
            font-size: 16px;
            color: #484848;
          }
          
          .mb-4 {
            margin-bottom: 1.5rem !important;
          }
          
          .mt-4 {
            margin-top: 1.5rem !important;
          }
        `}</style>
      )}
    </div>
  );
};

export default ListingSidebar;