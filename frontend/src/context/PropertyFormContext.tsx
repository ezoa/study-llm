"use client";

import {
  Address,
  FurnishingStatus,
  ListingType,
  PropertyFormData,
  PropertyStatus,
  PropertyType,
} from "@/types/property";
import React, { createContext, useContext, useReducer } from "react";

interface PropertyFormState extends PropertyFormData {
  currentStep: number;
  isLoading: boolean;
  error: string | null;
}

type PropertyFormAction =
  | { type: "UPDATE_FIELD"; field: keyof PropertyFormData; value: any }
  | { type: "NEXT_STEP" }
  | { type: "PREV_STEP" }
  | { type: "SET_STEP"; step: number }
  | { type: "SET_LOADING"; loading: boolean }
  | { type: "SET_ERROR"; error: string | null };

const initialState: PropertyFormState = {
  currentStep: 1,
  isLoading: false,
  addressDetail: "",
  error: null,
  title: "",
  description: "",
  propertyType: {} as PropertyType,
  listingType: ListingType.RENT,
  furnishingStatus: FurnishingStatus.FURNISHED,
  address: {} as Address,
  // address_: {},
  // city: {
  //   id: 0,
  //   title: "",
  //   description: "",
  //   type: {
  //     id: 0,
  //     title: "",
  //     description: "",
  //     code: 0,
  //   },
  //   parent: undefined,
  //   enable: false,
  //   createdAt: "",
  //   updatedAt: "",
  // },
  location: {
    latitude: {
      latitude: {
        type: "",
        coordinates: [0, 0],
      },
      longitude: 0,
    },
    longitude: 0,
  },
  price: 0,
  rentalPrice: 0,
  floors: 0,
  squareFootage: 0,
  halfBaths: 0,
  bedrooms: 0,
  bathrooms: 0,
  parkingSpaces: 0,
  yearBuilt: "",
  contents: [],
  amenities: [],
  features: [],
  images: [],
  virtualTour: "",
  id: "",
  isFeatured: false,
  enable: false,
  rating: 0,
  isSmokingAllowed: false,
  isPetFriendly: false,
  insuranceCost: 0,
  propertyTax: 0,
  maintenanceFee: 0,
  createdAt: "",
  updatedAt: "",
  // isMeuble: false,
  status: PropertyStatus.AVAILABLE,
  videos: [],
  ownerId: "",
  owner: undefined,
  visites: [],
  reservations: [],
  isFavorite: false
};

const propertyFormReducer = (
  state: PropertyFormState,
  action: PropertyFormAction
): PropertyFormState => {
  switch (action.type) {
    case "UPDATE_FIELD":
      return { ...state, [action.field]: action.value };
    case "NEXT_STEP":
      return { ...state, currentStep: Math.min(state.currentStep + 1, 5) };
    case "PREV_STEP":
      return { ...state, currentStep: Math.max(state.currentStep - 1, 1) };
    case "SET_STEP":
      return { ...state, currentStep: action.step };
    case "SET_LOADING":
      return { ...state, isLoading: action.loading };
    case "SET_ERROR":
      return { ...state, error: action.error };
    default:
      return state;
  }
};

const PropertyFormContext = createContext<{
  state: PropertyFormState;
  dispatch: React.Dispatch<PropertyFormAction>;
} | null>(null);

export const PropertyFormProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [state, dispatch] = useReducer(propertyFormReducer, initialState);
  return (
    <PropertyFormContext.Provider value={{ state, dispatch }}>
      {children}
    </PropertyFormContext.Provider>
  );
};

export const usePropertyForm = () => {
  const context = useContext(PropertyFormContext);
  if (!context) {
    throw new Error(
      "usePropertyForm must be used within a PropertyFormProvider"
    );
  }
  return context;
};
