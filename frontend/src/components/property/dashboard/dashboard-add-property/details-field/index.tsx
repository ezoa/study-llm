"use client";

import { usePropertyForm } from "@/context/PropertyFormContext";
import { useApi } from "@/lib/api-client";
import { FurnishingStatus, PropertyFormData } from "@/types/property";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import Select from "react-select";

interface AmenityType {
  id: string;
  title: string;
  description: string;
  enable: boolean;
}

interface FeatureType {
  id: string;
  title: string;
  description: string;
  enable: boolean;
}

const DetailsFiled = () => {
  const api = useApi();
  const { state, dispatch } = usePropertyForm();
  const [amenities, setAmenities] = useState<AmenityType[]>([]);
  const [features, setFeatures] = useState<FeatureType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const isMounted = useRef(true);
  const hasInitialFetch = useRef(false);

  const [formData, setFormData] = useState({
    squareFootage: state.squareFootage || "",
    floors: state.floors || "",
    bedrooms: state.bedrooms || "",
    bathrooms: state.bathrooms || "",
    halfBaths: state.halfBaths || "",
    parkingSpaces: state.parkingSpaces || "",
    yearBuilt: state.yearBuilt || "",
    furnishingStatus: state.furnishingStatus || FurnishingStatus.FURNISHED,
    notes: "",
  });

  // Options mémorisées
  const furnishingOptions = [
    { value: FurnishingStatus.FURNISHED, label: "Meublé" },
    // { value: FurnishingStatus.SEMI_FURNISHED, label: "Semi meublé" },
    { value: FurnishingStatus.UNFURNISHED, label: "Non meublé" },
  ];

  const customStyles = {
    control: (base: any) => ({
      ...base,
      height: 50,
      minHeight: 50,
    }),
    option: (styles: any, { isFocused, isSelected }: any) => ({
      ...styles,
      backgroundColor: isSelected
        ? "#eb6753"
        : isFocused
        ? "#eb675312"
        : undefined,
      color: isSelected ? "white" : styles.color,
    }),
  };

  // Fetch initial des données
  useEffect(() => {
    if (!hasInitialFetch.current) {
      hasInitialFetch.current = true;

      const fetchData = async () => {
        try {
          setError(null);
          const [amenitiesData, featuresData] = await Promise.all([
            api.get<AmenityType[]>("/amneties"),
            api.get<FeatureType[]>("/features"),
          ]);

          // if (isMounted.current) {
          if (Array.isArray(amenitiesData)) {
            setAmenities(amenitiesData);
          }
          if (Array.isArray(featuresData)) {
            setFeatures(featuresData);
          }
          // }
        } catch (error) {
          console.error("Erreur lors du chargement des données:", error);
          // if (isMounted.current) {
          setError("Erreur lors du chargement des données");
          toast.error("Erreur lors du chargement des données");
          // }
        } finally {
          // if (isMounted.current) {
          setLoading(false);
          // }
        }
      };

      fetchData();
    }

    return () => {
      isMounted.current = false;
    };
  }, [api]);

  const handleRetry = useCallback(() => {
    setLoading(true);
    setError(null);
    hasInitialFetch.current = false;
  }, []);

  const updateGlobalState = useCallback(
    (name: keyof PropertyFormData, value: any) => {
      dispatch({
        type: "UPDATE_FIELD",
        field: name,
        value,
      });
    },
    [dispatch]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      const processedValue = e.target.type === "number" ? Number(value) : value;

      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));

      if (name in state) {
        updateGlobalState(name as keyof PropertyFormData, processedValue);
      }
    },
    [updateGlobalState, state]
  );

  const handleFurnishingChange = useCallback(
    (selected: any) => {
      const value = selected?.value as FurnishingStatus;
      setFormData((prev) => ({
        ...prev,
        furnishingStatus: value,
      }));
      updateGlobalState("furnishingStatus", value);
    },
    [updateGlobalState]
  );

  // const handleToggleAmenity = useCallback(
  //   (id: string) => {
  //     const currentAmenities = state.amenities || [];
  //     const updatedAmenities = currentAmenities.includes(id)
  //       ? currentAmenities.filter((amenityId) => amenityId !== id)
  //       : [...currentAmenities, id];

  //     dispatch({
  //       type: "UPDATE_FIELD",
  //       field: "amenities",
  //       value: updatedAmenities,
  //     });
  //   },
  //   [dispatch, state.amenities]
  // );

  const handleToggleFeature = useCallback(
    (id: string) => {
      const currentFeatures = state.features || [];
      const updatedFeatures = currentFeatures.includes(id)
        ? currentFeatures.filter((featureId) => featureId !== id)
        : [...currentFeatures, id];

      dispatch({
        type: "UPDATE_FIELD",
        field: "features",
        value: updatedFeatures,
      });
    },
    [dispatch, state.features]
  );

  if (error) {
    return (
      <div className="text-center p-4">
        <p className="text-danger mb-3">{error}</p>
        <button onClick={handleRetry} className="btn btn-primary">
          Réessayer
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="text-center p-4">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="ps-widget bgc-white bdrs12 p30 overflow-hidden position-relative">
      {/* Section Détails */}
      <div className="mb40">
        <h4 className="title fz17 mb30">Détails de la propriété</h4>
        <div className="row">
          <div className="col-sm-6 col-xl-4">
            <div className="mb20">
              <label className="heading-color ff-heading fw600 mb10">
                Surface (m²)
              </label>
              <input
                type="number"
                name="squareFootage"
                className="form-control"
                placeholder="Surface totale"
                value={formData.squareFootage}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="col-sm-6 col-xl-4">
            <div className="mb20">
              <label className="heading-color ff-heading fw600 mb10">
                Nombre d&apos;étages
              </label>
              <input
                type="number"
                name="floors"
                className="form-control"
                placeholder="Nombre d'étages"
                value={formData.floors}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="col-sm-6 col-xl-4">
            <div className="mb20">
              <label className="heading-color ff-heading fw600 mb10">
                Chambres
              </label>
              <input
                type="number"
                name="bedrooms"
                className="form-control"
                placeholder="Nombre de chambres"
                value={formData.bedrooms}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="col-sm-6 col-xl-4">
            <div className="mb20">
              <label className="heading-color ff-heading fw600 mb10">
                Salles de bain complètes
              </label>
              <input
                type="number"
                name="bathrooms"
                className="form-control"
                placeholder="Nombre de salles de bain"
                value={formData.bathrooms}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="col-sm-6 col-xl-4">
            <div className="mb20">
              <label className="heading-color ff-heading fw600 mb10">
                Demi-salles de bain
              </label>
              <input
                type="number"
                name="halfBaths"
                className="form-control"
                placeholder="Nombre de demi-salles de bain"
                value={formData.halfBaths}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="col-sm-6 col-xl-4">
            <div className="mb20">
              <label className="heading-color ff-heading fw600 mb10">
                Places de parking
              </label>
              <input
                type="number"
                name="parkingSpaces"
                className="form-control"
                placeholder="Nombre de places"
                value={formData.parkingSpaces}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="col-sm-6 col-xl-4">
            <div className="mb20">
              <label className="heading-color ff-heading fw600 mb10">
                Année de construction
              </label>
              <input
                type="text"
                name="yearBuilt"
                className="form-control"
                placeholder="AAAA"
                value={formData.yearBuilt}
                onChange={handleChange}
                min="1900"
                pattern="\d{4}"
              />
            </div>
          </div>

          <div className="col-sm-6 col-xl-4">
            <div className="mb20">
              <label className="heading-color ff-heading fw600 mb10">
                État du mobilier
              </label>
              <Select
                options={furnishingOptions}
                styles={customStyles}
                value={furnishingOptions.find(
                  (option) => option.value === formData.furnishingStatus
                )}
                onChange={handleFurnishingChange}
                placeholder="Sélectionner l'état"
                isSearchable={false}
              />
            </div>
          </div>

          <div className="col-sm-12">
            <div className="mb20">
              <label className="heading-color ff-heading fw600 mb10">
                Notes supplémentaires
              </label>
              <textarea
                name="notes"
                className="form-control"
                rows={4}
                placeholder="Informations complémentaires sur la propriété"
                value={formData.notes}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section Équipements */}
      <div className="mb40">
        <h4 className="title fz17 mb30">Équipements</h4>
        <div className="row">
          {/* {amenities.map((amenity) => (
            <div key={amenity.id} className="col-sm-6 col-md-4 mb15">
              <label className="custom_checkbox d-flex align-items-center">
                <input
                  type="checkbox"
                  checked={state.amenities?.includes(amenity.id)}
                  onChange={() => handleToggleAmenity(amenity.id)}
                />
                <span className="checkmark"></span>
                <span className="ms-2">{amenity.title}</span>
                {amenity.description && (
                  <small className="text-muted ms-2">
                    ({amenity.description})
                  </small>
                )}
              </label>
            </div>
          ))} */}
        </div>
      </div>

      {/* Section Caractéristiques */}
      <div className="mb40">
        <h4 className="title fz17 mb30">Caractéristiques</h4>
        <div className="row">
          {features.map((feature) => (
            <div key={feature.id} className="col-sm-6 col-md-4 mb15">
              <label className="custom_checkbox d-flex align-items-center">
                <input
                  type="checkbox"
                  checked={state.features?.includes(feature.id)}
                  onChange={() => handleToggleFeature(feature.id)}
                />
                <span className="checkmark"></span>
                <span className="ms-2">{feature.title}</span>
                {feature.description && (
                  <small className="text-muted ms-2">
                    ({feature.description})
                  </small>
                )}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Compteurs */}
      <div className="mt30 pt20 border-top">
        <div className="d-flex justify-content-between">
          <div>
            <strong>Équipements sélectionnés:</strong>{" "}
            {/* {state.amenities?.length || 0} */}
          </div>
          <div>
            <strong>Caractéristiques sélectionnées:</strong>{" "}
            {state.features?.length || 0}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsFiled;
