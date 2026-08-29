'use client'

import React, { useEffect, useState } from "react";
import Select from "react-select";
import { useApi } from "@/lib/api-client";

interface ApiData {
  id: string;
  title: string;
  description: string;
  enable: boolean;
  createdAt: string;
  updatedAt: string;
}

interface PropertyTypeProps {
  filterFunctions: {
    handlepropertyTypes: (type: string) => void;
    propertyTypes: string[];
  };
}

const PropertyType: React.FC<PropertyTypeProps> = ({ filterFunctions }) => {
  const [propertyTypes, setPropertyTypes] = useState<ApiData[]>([]);
  const [loading, setLoading] = useState(true);
  const api = useApi();

  useEffect(() => {
    const fetchPropertyTypes = async () => {
      try {
        setLoading(true);
        const response = await api.get<ApiData[]>('/types');
        setPropertyTypes(response.filter(type => type.enable));
      } catch (error) {
        console.error('Erreur lors du chargement des types de propriété:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPropertyTypes();
  }, []);

  const customStyles = {
    control: (provided: any) => ({
      ...provided,
      height: '50px',
      minHeight: '50px',
      borderColor: '#ddd',
      boxShadow: 'none',
      '&:hover': {
        borderColor: '#eb6753'
      }
    }),
    option: (provided: any, state: { isSelected: any; isFocused: any; }) => ({
      ...provided,
      backgroundColor: state.isSelected
        ? '#eb6753'
        : state.isFocused
        ? '#eb675312'
        : undefined,
      color: state.isSelected ? 'white' : '#484848',
      '&:hover': {
        backgroundColor: state.isSelected ? '#eb6753' : '#eb675312'
      }
    }),
    placeholder: (provided: any) => ({
      ...provided,
      color: '#777'
    }),
    singleValue: (provided: any) => ({
      ...provided,
      color: '#484848'
    })
  };

  return (
    <Select
      isLoading={loading}
      value={
        filterFunctions.propertyTypes.length > 0
          ? {
              value: filterFunctions.propertyTypes[0],
              label: propertyTypes.find(type => type.id === filterFunctions.propertyTypes[0])?.title || ''
            }
          : null
      }
      onChange={(option) => {
        if (option) {
          filterFunctions.handlepropertyTypes(option.value);
        } else {
          filterFunctions.handlepropertyTypes('');
        }
      }}
      options={[
        { value: '', label: 'Tous les types' },
        ...propertyTypes.map(type => ({
          value: type.id,
          label: type.title
        }))
      ]}
      styles={customStyles}
      placeholder="Sélectionner un type"
      isClearable
      className="select-custom"
      classNamePrefix="select"
    />
  );
};

export default PropertyType;