"use client";

import { usePropertyForm } from "@/context/PropertyFormContext";
import { useApi } from "@/lib/api-client";
import {
  PropertyFormData,
  PropertyStatus,
  PropertyType,
} from "@/types/property";
import { useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import Select from "react-select";

const PropertyDescription = () => {
  const api = useApi();
  const { state, dispatch } = usePropertyForm();
  const [propertyTypes, setPropertyTypes] = useState<PropertyType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isMounted = useRef(true);

  const [formData, setFormData] = useState({
    title: state.title || "",
    description: state.description || "",
    propertyType: state.propertyType?.id || "",
    listingType: state.listingType || "rent",
    price: state.price || "",
    rentalPrice: state.rentalPrice || "",
    status: state.status || PropertyStatus.AVAILABLE,
  });

  const listingTypeOptions = [
    { value: "rent", label: "Location" },
    { value: "sale", label: "Vente" },
    { value: "both", label: "Location & Vente" },
  ];

  const statusOptions = Object.values(PropertyStatus).map((status) => ({
    value: status,
    label:
      status === "available"
        ? "Disponible"
        : status === "under_contract"
        ? "En attente"
        : status === "sold"
        ? "Vendu"
        : status === "rented"
        ? "Loué"
        : status === "off_market"
        ? "N'est plus disponible"
        : "En Maintenance",
  }));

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

  const fetchPropertyTypes = useCallback(async () => {
    if (!isMounted.current) return;

    try {
      setError(null);
      setIsLoading(true);
      const response = await api.get<PropertyType[]>("/types");

      console.log("===============> Type de propriétées", response);
      console.log("===============> isMounted.current", isMounted.current);
      console.log(
        "===============> Array.isArray(response)",
        Array.isArray(response)
      );

      // if (isMounted.current) {
      if (Array.isArray(response)) {
        setPropertyTypes(response);
      } else {
        throw new Error("Format de réponse invalide");
      }
      // }
    } catch (error) {
      console.error("Error fetching property types:", error);
      if (isMounted.current) {
        setError("Impossible de charger les types de propriété");
        toast.error("Erreur lors du chargement des types de propriété");
      }
    } finally {
      // if (isMounted.current) {
      setIsLoading(false);
      // }
    }
  }, [api]);

  useEffect(() => {
    fetchPropertyTypes();
    return () => {
      isMounted.current = false;
    };
  }, [fetchPropertyTypes]);

  const handleGlobalUpdate = useCallback(
    (name: keyof PropertyFormData, value: any) => {
      dispatch({
        type: "UPDATE_FIELD",
        field: name,
        value,
      });
    },
    [dispatch]
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
      handleGlobalUpdate(name as keyof PropertyFormData, value);
    },
    [handleGlobalUpdate]
  );

  const handlePropertyTypeChange = useCallback(
    (selected: any) => {
      if (!selected) return;

      const selectedType = propertyTypes.find(
        (type) => type.id === selected.value
      );
      setFormData((prev) => ({ ...prev, propertyType: selected.value }));
      handleGlobalUpdate("propertyType", selectedType);
    },
    [propertyTypes, handleGlobalUpdate]
  );

  const handleListingTypeChange = useCallback(
    (selected: any) => {
      if (!selected) return;
      setFormData((prev) => ({ ...prev, listingType: selected.value }));
      handleGlobalUpdate("listingType", selected.value);
    },
    [handleGlobalUpdate]
  );

  const handleStatusChange = useCallback(
    (selected: any) => {
      if (!selected) return;
      setFormData((prev) => ({ ...prev, status: selected.value }));
      handleGlobalUpdate("status", selected.value);
    },
    [handleGlobalUpdate]
  );

  return (
    <form className="form-style1">
      <div className="row">
        <div className="col-sm-12">
          <div className="mb20">
            <label className="heading-color ff-heading fw600 mb10">Titre</label>
            <input
              type="text"
              name="title"
              className="form-control"
              placeholder="Titre de la propriété"
              value={formData.title}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>

        <div className="col-sm-12">
          <div className="mb20">
            <label className="heading-color ff-heading fw600 mb10">
              Description
            </label>
            <textarea
              name="description"
              className="form-control"
              rows={5}
              placeholder="Description détaillée de la propriété"
              value={formData.description}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>

        <div className="col-sm-6">
          <div className="mb20">
            <label className="heading-color ff-heading fw600 mb10">
              Type de propriété
            </label>
            <div className="position-relative">
              <Select
                isLoading={isLoading}
                isDisabled={isLoading}
                options={propertyTypes.map((type) => ({
                  value: type.id,
                  label: type.title,
                }))}
                value={
                  propertyTypes.length > 0 && formData.propertyType
                    ? {
                        value: formData.propertyType,
                        label:
                          propertyTypes.find(
                            (type) => type.id === formData.propertyType
                          )?.title || "",
                      }
                    : null
                }
                onChange={handlePropertyTypeChange}
                placeholder={
                  isLoading ? "Chargement..." : "Sélectionner le type"
                }
                loadingMessage={() => "Chargement des types de propriété..."}
                noOptionsMessage={() =>
                  error ? "Erreur lors du chargement" : "Aucun type disponible"
                }
                styles={customStyles}
              />
              {error && (
                <div className="mt-2 d-flex align-items-center">
                  <span className="text-danger me-2">{error}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setError(null);
                      fetchPropertyTypes();
                    }}
                    className="btn btn-sm btn-outline-danger"
                  >
                    Réessayer
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="col-sm-6">
          <div className="mb20">
            <label className="heading-color ff-heading fw600 mb10">
              Type d&apos;annonce
            </label>
            <Select
              options={listingTypeOptions}
              value={listingTypeOptions.find(
                (option) => option.value === formData.listingType
              )}
              onChange={handleListingTypeChange}
              placeholder="Sélectionner le type d'annonce"
              styles={customStyles}
            />
          </div>
        </div>
        {formData.listingType !== "rent" && (
        <div className="col-sm-6">
          <div className="mb20">
            <label className="heading-color ff-heading fw600 mb10">
              Prix de vente (FCFA)
            </label>
            <input
              type="number"
              name="price"
              className="form-control"
              placeholder="Prix de vente"
              value={formData.price}
              onChange={handleInputChange}
              required={formData.listingType !== "rent"}
            />
          </div>
        </div>
        )}
        {formData.listingType !== "sale" && (
          <div className="col-sm-6">
            <div className="mb20">
              <label className="heading-color ff-heading fw600 mb10">
                Prix de location (FCFA)
              </label>
              <input
                type="number"
                name="rentalPrice"
                className="form-control"
                placeholder="Prix de location"
                value={formData.rentalPrice}
                onChange={handleInputChange}
                required={formData.listingType !== "sale"}
              />
            </div>
          </div>
        )}

        <div className="col-sm-6 col-xl-4">
          <div className="mb20">
            <label className="heading-color ff-heading fw600 mb10">État</label>
            <Select
              options={statusOptions}
              value={statusOptions.find(
                (option) => option.value === formData.status
              )}
              onChange={handleStatusChange}
              placeholder="Sélectionner l'état"
              styles={customStyles}
            />
          </div>
        </div>
      </div>
    </form>
  );
};

export default PropertyDescription;
