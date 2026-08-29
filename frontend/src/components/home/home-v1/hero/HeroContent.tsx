"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, Suspense } from "react";
import { ListingType } from "@/types/property";

// Composant de chargement
const LoadingState = () => (
  <div className="advance-search-tab mt70 mt30-md mx-auto">
    <div className="text-center">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  </div>
);

// Composant qui contient la logique des recherches
const SearchContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState(
    (searchParams.get("serviceType") as ListingType) || ListingType.SALE
  );

  const updateSearchParams = (serviceType: string, query: string) => {
    const params = new URLSearchParams();
    
    if (serviceType) {
      params.set("serviceType", serviceType.toLowerCase());
    }
    
    if (query) {
      params.set("query", query);
    }

    router.push(`/?${params.toString()}`);
  };

  const handleTabClick = (tab: ListingType) => {
    setActiveTab(tab);
    updateSearchParams(tab, searchQuery);
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const query = event.target.value;
    setSearchQuery(query);
    updateSearchParams(activeTab, query);
  };

  const tabs = [
    { id: ListingType.SALE, label: "Buy" },
    { id: ListingType.RENT, label: "Rent" },
    // { id: ListingType.BOTH, label: "Both" },
    { id: ListingType.BOTH, label: "Meublé" },
  ];

  const handleAdvancedSearch = () => {
    const params = new URLSearchParams();
    if (activeTab) {
      params.set("serviceType", activeTab.toLowerCase());
    }
    if (searchQuery) {
      params.set("query", searchQuery);
    }
    router.push(`/property-list?${params.toString()}`);
  };

  useEffect(() => {
    const serviceType = searchParams.get("serviceType");
    const query = searchParams.get("query");
    
    if (serviceType) {
      setActiveTab(serviceType as ListingType);
    }
    if (query) {
      setSearchQuery(query);
    }
  }, [searchParams]);

  return (
    <div className="advance-search-tab mt70 mt30-md mx-auto animate-up-3">
      <ul className="nav nav-tabs p-0 m-0">
        {tabs.map((tab) => (
          <li className="nav-item" key={tab.id}>
            <button
              className={`nav-link ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => handleTabClick(tab.id as ListingType)}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>

      <div className="tab-content">
        {tabs.map((tab) => (
          <div
            className={`${activeTab === tab.id ? "active" : ""} tab-pane`}
            key={tab.id}
          >
            <div className="advance-content-style1">
              <div className="row">
                <div className="col-md-8 col-lg-9">
                  <div className="advance-search-field position-relative text-start">
                    <form className="form-search position-relative" onSubmit={(e) => e.preventDefault()}>
                      <div className="box-search">
                        <span className="icon flaticon-home-1" />
                        <input
                          className="form-control bgc-f7 bdrs12"
                          type="text"
                          name="search"
                          value={searchQuery}
                          onChange={handleSearch}
                          placeholder={`Enter an address, neighborhood, city, or ZIP code for ${tab.label}`}
                        />
                      </div>
                    </form>
                  </div>
                </div>

                <div className="col-md-4 col-lg-3">
                  <div className="d-flex align-items-center justify-content-start justify-content-md-center mt-3 mt-md-0">
                    <button
                      className="advance-search-btn"
                      type="button"
                      data-bs-toggle="modal"
                      data-bs-target="#advanceSeachModal"
                    >
                      <span className="flaticon-settings" /> Advanced
                    </button>
                    <button
                      className="advance-search-icon ud-btn btn-thm ms-4"
                      onClick={handleAdvancedSearch}
                      type="button"
                    >
                      <span className="flaticon-search" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Composant principal qui enveloppe le contenu dans Suspense
const HeroContent = () => {
  return (
    <Suspense fallback={<LoadingState />}>
      <SearchContent />
    </Suspense>
  );
};

export default HeroContent;