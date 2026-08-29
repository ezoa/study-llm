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
import { toast } from "sonner";
import { ICommoditeDto } from "@/types/commodite";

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

  // Fonction pour mapper les noms des commodités vers leurs IDs
  const mapCommodityNamesToIds = (commodityNames: string[]): string[] => {
    return commodityNames
      .map(name => {
        const commodity = commodities.find(c => c.nom === name);
        return commodity?.id;
      })
      .filter((id): id is string => id !== undefined);
  };

  const handleNext = async () => {
    if (!isLastStep) {
      // Validation des champs de l'étape actuelle
      const fieldsToValidate = getFieldsForStep(currentStep);
      console.log("🔍 handleNext - Validation de l'étape:", currentStep, "Champs à valider:", fieldsToValidate);
      
      const isValid = await form.trigger(fieldsToValidate);
      console.log("✅ handleNext - Résultat de la validation:", isValid);
      
      if (!isValid) {
        console.log("❌ handleNext - Erreurs de validation:", form.formState.errors);
      }
      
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
    console.log("🔍 Validation de l'étape:", currentStep, "Champs à valider:", fieldsToValidate);
    
    const isValid = await form.trigger(fieldsToValidate);
    console.log("✅ Résultat de la validation:", isValid);
    
    if (!isValid) {
      console.log("❌ Erreurs de validation:", form.formState.errors);
    }
    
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

  // Fonctions pour la gestion des images
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      
      // Vérifier le type de fichier
      if (!file.type.startsWith('image/')) {
        alert('Veuillez sélectionner une image valide');
        return;
      }

      // Vérifier la taille (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('L\'image ne doit pas dépasser 5MB');
        return;
      }

      // Convertir en base64
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        if (result) {
          const currentImages = form.getValues('contents') || [];
          form.setValue('contents', [...currentImages, result]);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageRemove = (index: number) => {
    const currentImages = form.getValues('contents') || [];
    const newImages = currentImages.filter((_, i) => i !== index);
    form.setValue('contents', newImages);
  };

  const onSubmit = async (values: PropertyFormValues) => {
    try {
      // Mapper les noms des commodités vers leurs IDs
      const commodityIds = mapCommodityNamesToIds(selectedCommodites);
      console.log("📦 Commodités sélectionnées (noms):", selectedCommodites);
      console.log("🆔 Commodités mappées (IDs):", commodityIds);

      const propertyData: ICreatePropertyDto = {
        ...values,
        commodites: commodityIds, // Utiliser les IDs au lieu des noms
        //agent: null, // TODO: Remplacer par l'ID de l'utilisateur connecté
        // agent: getCurrentUserAgentId(), // Exemple: récupérer l'ID de l'agent connecté
        //agency: null // TODO: Remplacer par l'ID de l'agence de l'utilisateur connecté
        // agency: getCurrentUserAgencyId(), // Exemple: récupérer l'ID de l'agence de l'agent connecté
      };
      delete propertyData.agent;
      delete propertyData.agency;

      const result = await create(propertyData);
      
      if (result) {
        // Redirection vers la page de succès avec le nom de la propriété
        const successUrl = `/espaces/agent/proprietes/success?propertyName=${encodeURIComponent(values.nom)}`;
        router.push(successUrl);
      } else {
        toast.error(error as string);
      }
    } catch (err) {
      toast.error(err as string);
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
    handleImageUpload,
    handleImageRemove,
    onSubmit,
    handleCancel,
    
    // Validation
    getFieldsForStep,
    
    // Utility functions
    mapCommodityNamesToIds
  };
};
