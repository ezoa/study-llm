"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { ICreatePropertyDto } from "@/types/property";
import { usePropertyApi } from "@/hooks/property/usePropertyApi";
import { usePropertyTypesList } from "@/hooks/property/usePropertyTypeApi";
import { useCommoditiesList } from "@/hooks/property/useCommodityApi";
import { propertyFormSchema, PropertyFormValues } from "@/components/forms/property/create-property.form";

export const useAddPropertyForm = () => {
  const router = useRouter();
  const { create, loading, error } = usePropertyApi();
  const { propertyTypes, loading: loadingTypes } = usePropertyTypesList();
  const { commodities, loading: loadingCommodities } = useCommoditiesList();
  const [selectedCommodites, setSelectedCommodites] = useState<string[]>([]);
  const [currentStep, setCurrentStep] = useState("general");
  const [validatedSteps, setValidatedSteps] = useState<Set<string>>(new Set());

  const steps = ["general", "details", "location", "media"];
  const currentStepIndex = steps.indexOf(currentStep);
  const isLastStep = currentStepIndex === steps.length - 1;

  const form = useForm<PropertyFormValues>({
    resolver: zodResolver(propertyFormSchema),
    defaultValues: {
      nom: "",
      description: "",
      typePropriete: "",
      nombreChambres: 0,
      nombreSallesBain: 0,
      nombreSallesDouche: 0,
      nombreParking: 0,
      contientPiscine: false,
      contientJacuzzi: false,
      surfaceHabitable: 0,
      surfaceTotale: 0,
      anneeConstruction: new Date().getFullYear(),
      nombreNiveaux: 1,
      commodites: [],
      contents: [],
      localisation: {
        placeId: "",
        name: "",
        subtitle: "",
        formattedAddress: "",
        latitude: 0,
        longitude: 0,
        city: "",
        subLocality: "",
        country: "",
        areas: [],
        googleMapsUri: "",
        timeZone: ""
      },
      agent: "",
      agency: ""
    }
  });

  const getFieldsForStep = (step: string): (keyof PropertyFormValues)[] => {
    switch (step) {
      case "general":
        return ["nom", "description", "typePropriete"];
      case "details":
        return ["surfaceHabitable", "surfaceTotale", "nombreChambres", "nombreSallesBain", "nombreSallesDouche", "nombreParking", "nombreNiveaux", "anneeConstruction"];
      case "location":
        return ["localisation"];
      case "media":
        return ["contents"];
      default:
        return [];
    }
  };

  const handleNext = async () => {
    if (!isLastStep) {
      // Validation des champs de l'étape actuelle
      const fieldsToValidate = getFieldsForStep(currentStep);
      const isValid = await form.trigger(fieldsToValidate);
      
      if (isValid) {
        // Marquer l'étape actuelle comme validée
        setValidatedSteps(prev => new Set([...prev, currentStep]));
        const nextStep = steps[currentStepIndex + 1];
        setCurrentStep(nextStep);
      }
    }
  };

  const handlePrevious = () => {
    if (currentStepIndex > 0) {
      const prevStep = steps[currentStepIndex - 1];
      setCurrentStep(prevStep);
    }
  };

  const handleTabChange = async (newStep: string) => {
    // Validation des champs de l'étape actuelle avant de permettre le changement
    const fieldsToValidate = getFieldsForStep(currentStep);
    const isValid = await form.trigger(fieldsToValidate);
    
    if (isValid) {
      // Marquer l'étape actuelle comme validée
      setValidatedSteps(prev => new Set([...prev, currentStep]));
      setCurrentStep(newStep);
    }
  };

  const handleCommoditeToggle = (commodite: string) => {
    setSelectedCommodites(prev => 
      prev.includes(commodite) 
        ? prev.filter(c => c !== commodite)
        : [...prev, commodite]
    );
  };

  const onSubmit = async (values: PropertyFormValues) => {
    try {
      const propertyData: ICreatePropertyDto = {
        ...values,
        commodites: selectedCommodites
      };

      const result = await create(propertyData);
      if (result) {
        // Redirection vers la liste des propriétés
        router.push("/espaces/agent/proprietes");
      }
    } catch (err) {
      console.error("Erreur lors de la création:", err);
    }
  };

  const handleCancel = () => {
    router.back();
  };

  return {
    // Form state
    form,
    currentStep,
    currentStepIndex,
    isLastStep,
    steps,
    validatedSteps,
    
    // Data
    propertyTypes,
    commodities,
    selectedCommodites,
    
    // Loading states
    loading,
    loadingTypes,
    loadingCommodities,
    
    // Error state
    error,
    
    // Actions
    handleNext,
    handlePrevious,
    handleTabChange,
    handleCommoditeToggle,
    onSubmit,
    handleCancel,
    
    // Validation
    getFieldsForStep
  };
};
