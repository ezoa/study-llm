"use client";

import { usePropertyForm } from "@/context/PropertyFormContext";
import { useApi } from "@/lib/api-client";
import { useState } from "react";
import toast from "react-hot-toast";
import DetailsFiled from "./details-field";
import LocationField from "./LocationField";
import PropertyDescription from "./property-description";
import UploadMedia from "./upload-media";
import { PropertyType, Address, ListingType } from "@/types/property";

export const dynamic = "force-dynamic";


const AddPropertyForm = () => {
  const { state, dispatch } = usePropertyForm();
  const api = useApi();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const steps = [
    { id: 1, title: "Description", component: PropertyDescription },
    { id: 2, title: "Médias", component: UploadMedia },
    { id: 3, title: "Localisation", component: LocationField },
    { id: 4, title: "Détails", component: DetailsFiled },
  ];

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1: // Description
        if (!state.title?.trim()) {
          toast.error("Le titre est obligatoire");
          return false;
        }
        if (!state.description?.trim()) {
          toast.error("La description est obligatoire");
          return false;
        }
        if (!state.propertyType || Object.keys(state.propertyType as PropertyType).length === 0) {
          toast.error("Le type de propriété est obligatoire");
          return false;
        }
        if (!state.listingType) {
          toast.error("Le type d'annonce est obligatoire");
          return false;
        }
        if (state.listingType === ListingType.RENT && !state.rentalPrice) {
          toast.error("Le prix de location est obligatoire pour une location");
          return false;
        }
        if (state.listingType === ListingType.SALE && !state.price) {
          toast.error("Le prix de vente est obligatoire pour une vente");
          return false;
        }
        if (state.listingType === ListingType.BOTH && !state.price) {
          toast.error("Le prix de vente est obligatoire pour une vente");
          return false;
        }

        if (state.listingType === ListingType.BOTH && !state.rentalPrice) {
          toast.error("Le prix de location est obligatoire pour une vente");
          return false;
        }
        return true;

      case 2: // Médias
        if (!state.contents || state.contents.length === 0) {
          toast.error("Au moins une image est requise");
          return false;
        }
        return true;

      case 3: // Localisation
        const address = state.address as Address;
        if (!address || Object.keys(address).length === 0) {
          toast.error("L'adresse est obligatoire");
          return false;
        }
        if (!state.addressDetail?.trim()) {
          toast.error("Les détails de l'adresse sont obligatoires");
          return false;
        }
        if (!state.location?.latitude || !state.location?.longitude) {
          toast.error("La position géographique est obligatoire");
          return false;
        }
        return true;

      case 4: // Détails
        if (!state.squareFootage || state.squareFootage <= 0) {
          toast.error("La superficie est obligatoire et doit être supérieure à 0");
          return false;
        }
        if (!state.bedrooms || state.bedrooms <= 0) {
          toast.error("Le nombre de chambres est obligatoire et doit être supérieur à 0");
          return false;
        }
        if (!state.bathrooms || state.bathrooms <= 0) {
          toast.error("Le nombre de salles de bain est obligatoire");
          return false;
        }
        if (typeof state.floors !== 'number' || state.floors < 0) {
          toast.error("Le nombre d'étages doit être valide");
          return false;
        }
        if (!state.furnishingStatus) {
          toast.error("Le statut d'ameublement est obligatoire");
          return false;
        }
        return true;

      default:
        return false;
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      dispatch({ type: "SET_STEP", step: nextStep });
      toast.success(`Étape ${currentStep} validée`);
    }
  };

  const handlePrevious = () => {
    const prevStep = currentStep - 1;
    setCurrentStep(prevStep);
    dispatch({ type: "SET_STEP", step: prevStep });
  };

  const handleSubmit = async () => {
    // Valider toutes les étapes avant la soumission
    for (let step = 1; step <= steps.length; step++) {
      if (!validateStep(step)) {
        setCurrentStep(step);
        dispatch({ type: "SET_STEP", step: step });
        return;
      }
    }

    setIsSubmitting(true);
    dispatch({ type: "SET_LOADING", loading: true });
    dispatch({ type: "SET_ERROR", error: null });

    const promise = api.post("/properties", state);

    toast.promise(promise, {
      loading: "Création en cours...",
      success: "La propriété a été créée avec succès",
      error: (err) => err.response?.data?.message || "Une erreur est survenue",
    });

    try {
      await promise;
      window.location.href = "/dashboard-my-properties";
    } catch (error) {
      console.error("Error submitting property:", error);
      dispatch({ type: "SET_ERROR", error: "Une erreur est survenue lors de la création de la propriété" });
    } finally {
      setIsSubmitting(false);
      dispatch({ type: "SET_LOADING", loading: false });
    }
  };

  const CurrentStepComponent = steps[currentStep - 1].component;

  return (
    <div className="row">
      <div className="col-12">
        <nav className="mb30">
          <div className="nav nav-tabs" role="tablist">
            {steps.map((step) => (
              <button
                key={step.id}
                type="button"
                className={`nav-link ${currentStep === step.id ? "active" : ""}`}
                onClick={() => {
                  if (step.id <= currentStep) {
                    setCurrentStep(step.id);
                    dispatch({ type: "SET_STEP", step: step.id });
                  }
                }}
                disabled={step.id > currentStep}
              >
                {step.id}. {step.title}
              </button>
            ))}
          </div>
        </nav>

        <div className="ps-widget bgc-white bdrs12 p30 mb30">
          {state.error && (
            <div className="alert alert-danger mb30">
              {state.error}
            </div>
          )}
          
          <CurrentStepComponent />

          <div className="d-flex justify-content-between mt30">
            {currentStep > 1 && (
              <button
                className="ud-btn btn-white"
                onClick={handlePrevious}
                type="button"
                disabled={isSubmitting || state.isLoading}
              >
                <i className="fal fa-arrow-left-long me-2"></i>
                Précédent
              </button>
            )}

            <div className="ms-auto">
              {currentStep < steps.length ? (
                <button
                  className="ud-btn btn-thm"
                  onClick={handleNext}
                  type="button"
                  disabled={isSubmitting || state.isLoading}
                >
                  Suivant
                  <i className="fal fa-arrow-right-long ms-2"></i>
                </button>
              ) : (
                <button
                  className="ud-btn btn-thm"
                  onClick={handleSubmit}
                  type="button"
                  disabled={isSubmitting || state.isLoading}
                >
                  {isSubmitting || state.isLoading ? "Création en cours..." : "Créer la propriété"}
                  <i className="fal fa-check ms-2"></i>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddPropertyForm;