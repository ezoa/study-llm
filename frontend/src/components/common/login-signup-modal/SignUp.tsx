"use client";

import { useApi } from "@/lib/api-client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Select from "react-select";

interface Agency {
  id: number;
  title: string;
  description: string;
  email: string;
  contact: string;
  establismentDate: string;
}

interface SignUpProps {
  onSignupSuccess?: () => void;
}

const SignUp = ({ onSignupSuccess }: SignUpProps) => {
  const router = useRouter();
  const api = useApi();
  const [loading, setLoading] = useState(false);
  const [agencies, setAgencies] = useState<Agency[]>([]);
  const [wantsAgency, setWantsAgency] = useState(false);
  const [createNewAgency, setCreateNewAgency] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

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

  const userTypeOptions = [
    { value: "USER", label: "Utilisateur" },
    { value: "AGENT", label: "Agent Immobilier" },
  ];

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contact: "",
    password: "",
    userType: "USER" as "USER" | "AGENT",
    existingAgencyId: "",
    selectedAgency: null as Agency | null,
    agency: {
      title: "",
      description: "",
      email: "",
      contact: "",
      establismentDate: new Date().toISOString().split("T")[0],
    },
  });

  const fetchAgencies = async () => {
    if (formData.userType === "AGENT" && wantsAgency && !createNewAgency) {
      setIsLoading(true);
      try {
        const response = await api.get<Agency[]>("/agencies");
        setAgencies(response);
      } catch (error) {
        console.error("Erreur lors du chargement des agences:", error);
        setError("Erreur lors du chargement des agences");
      } finally {
        setIsLoading(false);
      }
    }
  };
  
  useEffect(() => {
    fetchAgencies();
  }, [formData.userType, createNewAgency, wantsAgency]);

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setLoading(true);
  //   setError(null);

  //   try {
  //     const payload = {
  //       firstName: formData.firstName,
  //       lastName: formData.lastName,
  //       email: formData.email,
  //       contact: formData.contact,
  //       password: formData.password,
  //       userType: formData.userType,
  //     };

  //     if (formData.userType === "AGENT" && wantsAgency) {
  //       if (createNewAgency) {
  //         Object.assign(payload, {
  //           agency: formData.agency,
  //         });
  //       } else if (formData.existingAgencyId) {
  //         Object.assign(payload, {
  //           agency: { id: Number(formData.existingAgencyId) },
  //         });
  //       }
  //     }

  //     await api.post("/users", payload);
  //     if (onSignupSuccess) {
  //       onSignupSuccess();
  //     }
  //   } catch (error: any) {
  //     console.error("Erreur d'inscription:", error);
  //     setError(error.response?.data?.message || "Une erreur est survenue lors de l'inscription");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
  
    try {
      const payload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        contact: formData.contact,
        password: formData.password,
        userType: formData.userType,
      };
  
      if (formData.userType === "AGENT" && wantsAgency) {
        if (createNewAgency) {
          Object.assign(payload, {
            agency: formData.agency,
          });
        } else if (formData.selectedAgency) {
          Object.assign(payload, {
            agency: formData.selectedAgency,
          });
        }
      }
  
      console.log('Payload envoyé:', payload);
  
      await api.post("/users", payload);
      if (onSignupSuccess) {
        onSignupSuccess();
      }
    } catch (error: any) {
      console.error("Erreur d'inscription:", error);
      setError(error.response?.data?.message || "Une erreur est survenue lors de l'inscription");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    if (error) setError(null);
    
    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setFormData((prev) => {
        if (parent === "agency") {
          return {
            ...prev,
            agency: {
              ...prev.agency,
              [child]: value,
            },
          };
        }
        return prev;
      });
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleUserTypeChange = (selected: any) => {
    if (!selected) return;
    setFormData(prev => ({ ...prev, userType: selected.value }));
    // Réinitialiser les options d'agence lors du changement de type d'utilisateur
    if (selected.value !== "AGENT") {
      setWantsAgency(false);
      setCreateNewAgency(false);
    }
  };

  // const handleAgencyChange = (selected: any) => {
  //   if (!selected) return;
  //   setFormData(prev => ({
  //     ...prev,
  //     existingAgencyId: String(selected.value)
  //   }));
  // };

  const handleAgencyChange = (selected: any) => {
    if (!selected) {
      setFormData(prev => ({
        ...prev,
        existingAgencyId: "",
        selectedAgency: null
      }));
      return;
    }
  
    const selectedAgency = agencies.find(agency => agency.id === selected.value);
    setFormData(prev => ({
      ...prev,
      existingAgencyId: String(selected.value),
      selectedAgency: selectedAgency || null
    }));
  
    console.log('Agence sélectionnée:', selectedAgency);
  };

  return (
    <form className="form-style1" onSubmit={handleSubmit}>
      {error && (
        <div className="alert alert-danger alert-dismissible fade show mb25" role="alert">
          {error}
          <button 
            type="button" 
            className="btn-close" 
            onClick={() => setError(null)} 
            aria-label="Close"
          ></button>
        </div>
      )}

      <div className="row">
        <div className="col-sm-6 mb25">
          <label className="form-label fw600 dark-color">Prénom</label>
          <input
            type="text"
            name="firstName"
            className="form-control"
            placeholder="Votre prénom"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-sm-6 mb25">
          <label className="form-label fw600 dark-color">Nom</label>
          <input
            type="text"
            name="lastName"
            className="form-control"
            placeholder="Votre nom"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="row">
        <div className="col-sm-6 mb25">
          <label className="form-label fw600 dark-color">Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            placeholder="Votre email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-sm-6 mb25">
          <label className="form-label fw600 dark-color">Téléphone</label>
          <input
            type="tel"
            name="contact"
            className="form-control"
            placeholder="Ex: 0779929994"
            value={formData.contact}
            onChange={handleChange}
            pattern="^0[1-9][0-9]{8}$"
            title="Veuillez entrer un numéro de téléphone valide (10 chiffres commençant par 0)"
            required
          />
        </div>
      </div>

      <div className="mb25">
        <label className="form-label fw600 dark-color">Type de compte</label>
        <Select
          options={userTypeOptions}
          value={userTypeOptions.find(option => option.value === formData.userType)}
          onChange={handleUserTypeChange}
          placeholder="Sélectionner le type de compte"
          styles={customStyles}
        />
      </div>

      {formData.userType === "AGENT" && (
        <div className="mb25">
          <div className="form-check mb20">
            <input
              type="checkbox"
              className="form-check-input"
              id="wantsAgency"
              checked={wantsAgency}
              onChange={(e) => {
                setWantsAgency(e.target.checked);
                if (!e.target.checked) {
                  setCreateNewAgency(false);
                  setFormData(prev => ({
                    ...prev,
                    existingAgencyId: "",
                    agency: {
                      title: "",
                      description: "",
                      email: "",
                      contact: "",
                      establismentDate: new Date().toISOString().split("T")[0],
                    }
                  }));
                }
              }}
            />
            <label className="form-check-label ms-2" htmlFor="wantsAgency">
              Je souhaite être rattaché à une agence
            </label>
          </div>

          {wantsAgency && (
            <div className="agency-section bg-light p20 rounded">
              <div className="mb20">
                <label className="form-label fw600 dark-color d-block mb10">
                  Type d&apos;agence
                </label>
                <div className="form-check form-check-inline">
                  <input
                    type="radio"
                    className="form-check-input"
                    id="newAgency"
                    checked={createNewAgency}
                    onChange={() => setCreateNewAgency(true)}
                  />
                  <label className="form-check-label ms-2" htmlFor="newAgency">
                    Nouvelle agence
                  </label>
                </div>
                <div className="form-check form-check-inline">
                  <input
                    type="radio"
                    className="form-check-input"
                    id="existingAgency"
                    checked={!createNewAgency}
                    onChange={() => setCreateNewAgency(false)}
                  />
                  <label className="form-check-label ms-2" htmlFor="existingAgency">
                    Agence existante
                  </label>
                </div>
              </div>

              {createNewAgency ? (
                <div className="new-agency-form">
                  <div className="row">
                    <div className="col-12 mb25">
                      <label className="form-label fw600 dark-color">
                        Nom de l&apos;agence
                      </label>
                      <input
                        type="text"
                        name="agency.title"
                        className="form-control"
                        value={formData.agency.title}
                        onChange={handleChange}
                        required={wantsAgency && createNewAgency}
                      />
                    </div>

                    <div className="col-12 mb25">
                      <label className="form-label fw600 dark-color">
                        Description
                      </label>
                      <textarea
                        name="agency.description"
                        className="form-control"
                        rows={3}
                        value={formData.agency.description}
                        onChange={handleChange}
                        required={wantsAgency && createNewAgency}
                      />
                    </div>

                    <div className="col-sm-6 mb25">
                      <label className="form-label fw600 dark-color">
                        Email de l&apos;agence
                      </label>
                      <input
                        type="email"
                        name="agency.email"
                        className="form-control"
                        value={formData.agency.email}
                        onChange={handleChange}
                        required={wantsAgency && createNewAgency}
                      />
                    </div>

                    <div className="col-sm-6 mb25">
                      <label className="form-label fw600 dark-color">
                        Contact de l&apos;agence
                      </label>
                      <input
                        type="tel"
                        name="agency.contact"
                        className="form-control"
                        value={formData.agency.contact}
                        onChange={handleChange}
                        pattern="^0[1-9][0-9]{8}$"
                        title="Veuillez entrer un numéro de téléphone valide (10 chiffres commençant par 0)"
                        required={wantsAgency && createNewAgency}
                      />
                    </div>

                    <div className="col-12 mb25">
                      <label className="form-label fw600 dark-color">
                        Date de création
                      </label>
                      <input
                        type="date"
                        name="agency.establismentDate"
                        className="form-control"
                        value={formData.agency.establismentDate}
                        onChange={handleChange}
                        required={wantsAgency && createNewAgency}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mb25">
                  <label className="form-label fw600 dark-color">
                    Sélectionner une agence
                  </label>
                  
                  {!agencies.length && !isLoading && (
                    <div className="alert alert-warning d-flex align-items-center justify-content-between mb-2">
                      <span>Aucune agence</span>
                      <button 
                        type="button" 
                        className="btn btn-sm btn-outline-warning"
                        onClick={() => fetchAgencies()}
                      >
                        <i className="far fa-sync-alt me-1"></i>
                        Actualiser
                      </button>
                    </div>
                  )}
                
                  {/* <Select
                    options={agencies.map(agency => ({
                      value: agency.id,
                      label: agency.title
                    }))}
                    value={agencies.length > 0 && formData.existingAgencyId ? {
                      value: Number(formData.existingAgencyId),
                      label: agencies.find(a => a.id === Number(formData.existingAgencyId))?.title || ""
                    } : null}
                    onChange={handleAgencyChange}
                    placeholder="Choisir une agence"
                    styles={customStyles}
                    isLoading={isLoading}
                    required={wantsAgency && !createNewAgency}
                  /> */}

                  <Select
                    options={agencies.map(agency => ({
                      value: agency.id,
                      label: agency.title,
                    }))}
                    value={formData.existingAgencyId ? {
                      value: Number(formData.existingAgencyId),
                      label: formData.selectedAgency?.title || ""
                    } : null}
                    onChange={handleAgencyChange}
                    placeholder="Choisir une agence"
                    styles={customStyles}
                    isLoading={isLoading}
                    required={wantsAgency && !createNewAgency}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      )}

      <div className="mb25">
        <label className="form-label fw600 dark-color">Mot de passe</label>
        <div className="input-group">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            className="form-control"
            placeholder="Créez votre mot de passe"
            value={formData.password}
            onChange={handleChange}
            required
          />


          <span 
            className="input-group-text cursor-pointer"
            onClick={() => setShowPassword(!showPassword)}
          >
            <i className={`far ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
          </span>
        </div>
      </div>

      <div className="d-grid mb20">
        <button className="ud-btn btn-thm" type="submit" disabled={loading}>
          {loading ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              ></span>
              Création en cours...
            </>
          ) : (
            <>
              Créer mon compte <i className="fal fa-arrow-right-long"></i>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default SignUp;