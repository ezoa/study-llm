"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { ListingType } from "@/types/property";
import { motion } from "framer-motion";
import { useTranslations } from 'next-intl';
import { debounce } from 'lodash';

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
  const t = useTranslations('common');
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState(
    (searchParams.get("serviceType") as ListingType) || ListingType.SALE
  );
  
  // Nouveaux états pour l'autocomplétion
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [city, setCity] = useState<{
    name: string;
    latitude: number;
    longitude: number;
    display_name: string;
  } | null>(null);

  const updateSearchParams = (serviceType: string, query: string, cityParam?: string) => {
    const params = new URLSearchParams();
    
    if (serviceType) {
      params.set("serviceType", serviceType.toLowerCase());
    }
    
    if (query) {
      params.set("query", query);
    }

    if (cityParam) {
      params.set("city", cityParam);
    }

    router.push(`/?${params.toString()}`);
  };

  const handleTabClick = (tab: ListingType) => {
    setActiveTab(tab);
    updateSearchParams(tab, searchQuery, city?.name);
  };

  // Fonction debounce pour les suggestions (en dehors du useCallback pour éviter les recréations inutiles)
  const debouncedFetchSuggestions = useCallback(
    debounce(async (query: string) => {
      setIsLoading(true);
      try {
        // Améliorer les paramètres de la requête
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?` +
          `q=${encodeURIComponent(query)}` +
          `&format=json` +
          `&polygon=0` + // Pas besoin de polygones
          `&addressdetails=1` +
          `&countrycodes=ci` + // Limiter à la Côte d'Ivoire
          `&limit=10` + // Limiter à 10 résultats
          `&dedupe=1` + // Supprimer les doublons
          `&bounded=1` // Limiter les résultats à la zone approximative
        );
        
        const data = await response.json();
        
        // Filtrer pour ne garder que les résultats pertinents en Côte d'Ivoire
        const filteredResults = data.filter((item: any) => {
          const isInIvoryCoast = 
            item.address?.country === "Côte d'Ivoire" || 
            item.address?.country === "Ivory Coast" ||
            item.address?.country_code === "ci";
          
          // Vérifier que c'est une ville ou un quartier (pas une route ou un bâtiment)
          const isSignificantLocation = 
            item.type === "city" || 
            item.type === "town" || 
            item.type === "village" || 
            item.type === "suburb" ||
            item.type === "district" ||
            item.type === "neighbourhood" ||
            !item.type; // Pour inclure les résultats sans type spécifié
          
          return isInIvoryCoast && isSignificantLocation;
        });
        
        setSuggestions(filteredResults);
      } catch (error) {
        console.error("Error fetching address suggestions:", error);
        setSuggestions([]);
      } finally {
        setIsLoading(false);
      }
    }, 300), // 300ms de délai avant d'exécuter la requête
    []
  );

  const handleSearch = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const query = event.target.value;
    setSearchQuery(query);
    
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }
    
    // Appliquer le debounce
    debouncedFetchSuggestions(query);
  }, [debouncedFetchSuggestions]);

  const handleSuggestionSelect = useCallback((suggestion: any) => {
    const { lat, lon, display_name } = suggestion;
    const parsedLat = parseFloat(lat);
    const parsedLon = parseFloat(lon);
    
    // Extraire le nom de la ville du display_name
    const cityName = suggestion.address?.city || 
                     suggestion.address?.town || 
                     suggestion.address?.village || 
                     suggestion.address?.suburb ||
                     suggestion.address?.municipality ||
                     suggestion.display_name.split(",")[0];
    
    setCity({
      name: cityName,
      latitude: parsedLat,
      longitude: parsedLon,
      display_name
    });
    
    setSearchQuery(display_name);
    setSuggestions([]); // Fermer la liste des suggestions
    updateSearchParams(activeTab, display_name, cityName);
  }, [activeTab, updateSearchParams]);

  // Fonction pour le rendu personnalisé des suggestions
  const renderSuggestion = (suggestion: any) => {
    // Extraire le nom de la localité
    const locality = suggestion.address?.city || 
                    suggestion.address?.town || 
                    suggestion.address?.village || 
                    suggestion.address?.suburb ||
                    suggestion.address?.neighbourhood ||
                    suggestion.name ||
                    suggestion.display_name.split(",")[0];
    
    // Extraire le district/région si disponible
    const district = suggestion.address?.state_district || 
                    suggestion.address?.county || 
                    suggestion.address?.state || "";
    
    return (
      <div className="suggestion-content">
        <div className="suggestion-primary">{locality}</div>
        {district && <div className="suggestion-secondary">{district}, Côte d'Ivoire</div>}
      </div>
    );
  };

  const tabs = [
    { id: ListingType.SALE, label: t('buyProperty') },
    { id: ListingType.RENT, label: t('rentProperty') },
    { id: ListingType.BOTH, label: t('furnished') },
  ];

  const handleAdvancedSearch = () => {
    const params = new URLSearchParams();
    if (activeTab) {
      params.set("serviceType", activeTab.toLowerCase());
    }
    if (searchQuery) {
      params.set("query", searchQuery);
    }
    if (city) {
      params.set("city", city.name);
      params.set("lat", city.latitude.toString());
      params.set("lng", city.longitude.toString());
    }
    router.push(`/property-list?${params.toString()}`);
  };

  useEffect(() => {
    const serviceType = searchParams.get("serviceType");
    const query = searchParams.get("query");
    const cityParam = searchParams.get("city");
    
    if (serviceType) {
      setActiveTab(serviceType as ListingType);
    }
    if (query) {
      setSearchQuery(query);
    }
    if (cityParam && searchParams.get("lat") && searchParams.get("lng")) {
      setCity({
        name: cityParam,
        latitude: parseFloat(searchParams.get("lat") || "0"),
        longitude: parseFloat(searchParams.get("lng") || "0"),
        display_name: query || cityParam
      });
    }
  }, [searchParams]);

  return (
    <div className="advance-search-tab mt70 mt30-md mx-auto animate-up-3">
      <ul className="nav nav-tabs p-0 m-0 d-flex" style={{ flexWrap: 'nowrap' }}>
        {tabs.map((tab) => (
          <li className="nav-item d-inline-block" key={tab.id}><button className={`nav-link ${activeTab === tab.id ? "active" : ""}`} onClick={() => handleTabClick(tab.id as ListingType)}>{tab.label}</button></li>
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
                          placeholder={`${t('location')}`}
                        />
                        {isLoading && (
                          <div className="search-loader">
                            <div className="spinner-border spinner-border-sm" role="status">
                              <span className="visually-hidden">Chargement...</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </form>
                    
                    {suggestions.length > 0 && (
                      <motion.div
                        className="autocomplete-suggestions"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {suggestions.map((suggestion, index) => (
                          <div
                            key={index}
                            className="suggestion-item"
                            onClick={() => handleSuggestionSelect(suggestion)}
                          >
                            {renderSuggestion(suggestion)}
                          </div>
                        ))}
                      </motion.div>
                    )}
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

      <style jsx>{`
        .autocomplete-suggestions {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          z-index: 1000;
          max-height: 250px;
          overflow-y: auto;
          background: white;
          border: 1px solid #ddd;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
          margin-top: 4px;
        }

        .suggestion-item {
          padding: 12px 15px;
          cursor: pointer;
          transition: background-color 0.2s;
          border-bottom: 1px solid #f0f0f0;
          font-size: 14px;
          color: #444;
        }

        .suggestion-item:hover {
          background-color: #f8f9fa;
          color: #eb6753;
        }

        .suggestion-item:last-child {
          border-bottom: none;
        }

        .suggestion-content {
          display: flex;
          flex-direction: column;
        }

        .suggestion-primary {
          font-weight: 500;
          color: #333;
        }

        .suggestion-secondary {
          font-size: 12px;
          color: #777;
          margin-top: 2px;
        }

        .box-search {
          position: relative;
        }

        .search-loader {
          position: absolute;
          right: 15px;
          top: 50%;
          transform: translateY(-50%);
          color: #777;
        }
      `}</style>
    </div>
  );
};

export default SearchContent;