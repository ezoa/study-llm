"use client";

import { usePropertyForm } from "@/context/PropertyFormContext";
import { useApi } from "@/lib/api-client";
import { useState } from "react";
import toast from "react-hot-toast";
import DetailsFiled from "./details-field";
import LocationField from "./LocationField";
import PropertyDescription from "./property-description";
import UploadMedia from "./upload-media";

const AddPropertyForm = () => {
  const { state, dispatch } = usePropertyForm();
  const api = useApi();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  console.log("Current state:", state);
  console.log("Current step:", currentStep);

  const steps = [
    { id: 1, title: "Description", component: PropertyDescription },
    { id: 2, title: "Médias", component: UploadMedia },
    { id: 3, title: "Localisation", component: LocationField },
    { id: 4, title: "Détails", component: DetailsFiled },
  ];

  //   const validateStep = (step: number): boolean => {
  //     switch (step) {
  //       case 1:
  //         return !!state.title && !!state.description && !!state.propertyType;
  //       case 2:
  //         return state.images.length > 0;
  //       case 3:
  //         return !!state.address && !!state.city;
  //       case 4:
  //         return !!state.squareFootage && !!state.bedrooms;
  //       case 5:
  //         return true;
  //       default:
  //         return false;
  //     }
  //   };

  //   const handleNext = () => {
  //     if (validateStep(state.currentStep)) {
  //       dispatch({ type: "NEXT_STEP" });
  //     } else {
  //       toast.error("Veuillez remplir tous les champs obligatoires!");
  //     }
  //   };

  //   const handlePrevious = () => {
  //     dispatch({ type: "PREV_STEP" });
  //   };

  const validateStep = (step: number): boolean => {
    console.log("Validating step:", step);
    // Pour le moment, retournons true pour tester la navigation
    return true;
  };

  const handleNext = () => {
    console.log("Handling next step");
    if (validateStep(currentStep)) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      dispatch({ type: "SET_STEP", step: nextStep });
      console.log("Moving to step:", nextStep);
      toast.success(`Étape ${currentStep} validée`);
    } else {
      toast.error("Veuillez remplir tous les champs obligatoires");
    }
  };

  const handlePrevious = () => {
    const prevStep = currentStep - 1;
    setCurrentStep(prevStep);
    dispatch({ type: "SET_STEP", step: prevStep });
  };

  const handleSubmit = async () => {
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
    }
  };

  const CurrentStepComponent = steps[currentStep - 1].component;

  return (
    <div className="row">
      <div className="col-12">
        {/* Navigation des étapes */}
        <nav className="mb30">
          <div className="nav nav-tabs" role="tablist">
            {steps.map((step) => (
              <button
                key={step.id}
                type="button"
                className={`nav-link ${
                  currentStep === step.id ? "active" : ""
                }`}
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

        {/* Contenu de l'étape courante */}
        <div className="ps-widget bgc-white bdrs12 p30 mb30">
          <CurrentStepComponent />

          {/* Boutons de navigation */}
          <div className="d-flex justify-content-between mt30">
            {currentStep > 1 && (
              <button
                className="ud-btn btn-white"
                onClick={handlePrevious}
                type="button"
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
                >
                  Suivant
                  <i className="fal fa-arrow-right-long ms-2"></i>
                </button>
              ) : (
                <button
                  className="ud-btn btn-thm"
                  onClick={handleSubmit}
                  type="button"
                >
                  Créer la propriété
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
