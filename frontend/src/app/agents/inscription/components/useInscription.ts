import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { registerAgent, CreateAgentRegistrationDto } from "@/service/agent-registration.service";
import { toast } from "sonner";
import { fetchActiveAgencies } from "@/service/agency.service";
import { IAgency } from "@/types/agency";

export function useInscription() {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        acceptTerms: false,
        agencyType: "",
        company: "",
        agencyName: "",
        agencyAddress: "",
        agencyPhone: "",
        agencyEmail: "",
        existingAgencyId: "",
        promotionCompany: "",
        licenseNumber: "",
        experience: "",
        specializations: [] as string[]
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const router = useRouter();
    const [agencies, setAgencies] = useState<IAgency[]>([]);

    useEffect(() => {
        if (formData.agencyType === "existing") {
            fetchActiveAgencies().then(setAgencies);
        }
    }, [formData.agencyType]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSpecializationChange = (specialization: string) => {
        setFormData(prev => ({
            ...prev,
            specializations: prev.specializations.includes(specialization)
                ? prev.specializations.filter(s => s !== specialization)
                : [...prev.specializations, specialization]
        }));
    };

    const validateStep1 = () => {
        if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.password || !formData.confirmPassword) {
            setError("Veuillez remplir tous les champs obligatoires.");
            return false;
        }
        if (formData.password !== formData.confirmPassword) {
            setError("Les mots de passe ne correspondent pas.");
            return false;
        }
        if (formData.password.length < 8) {
            setError("Le mot de passe doit contenir au moins 8 caractères.");
            return false;
        }
        return true;
    };

    const validateStep2 = () => {
        if (!formData.agencyType) {
            setError("Veuillez sélectionner un type d'agence.");
            return false;
        }
        if (formData.agencyType === "new" && (!formData.agencyName || !formData.agencyAddress)) {
            setError("Veuillez remplir les informations de votre nouvelle agence.");
            return false;
        }
        if (formData.agencyType === "promotion" && !formData.promotionCompany) {
            setError("Veuillez spécifier votre entreprise de promotion immobilière.");
            return false;
        }
        if (formData.agencyType === "existing" && !formData.existingAgencyId) {
            setError("Veuillez sélectionner une agence existante.");
            return false;
        }
        if (!formData.acceptTerms) {
            setError("Vous devez accepter les conditions d'utilisation.");
            return false;
        }
        return true;
    };

    const handleNextStep = () => {
        setError("");
        if (currentStep === 1 && validateStep1()) {
            setCurrentStep(2);
        }
    };

    const handlePreviousStep = () => {
        setCurrentStep(currentStep - 1);
        setError("");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        if (currentStep === 2 && validateStep2()) {
            setLoading(true);
            try {
                const registrationData: CreateAgentRegistrationDto = {
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    email: formData.email,
                    contact: formData.phone,
                    password: formData.password,
                    confirmPassword: formData.confirmPassword,
                    acceptTerms: formData.acceptTerms,
                    agencyType: formData.agencyType === 'new' ? 'AGENCY' : formData.agencyType === 'promotion' ? 'PROMOTION' : formData.agencyType === 'existing' ? 'EXISTING' : 'AGENCY',
                    agencyName: formData.agencyName,
                    agencyAddress: formData.agencyAddress,
                    agencyPhone: formData.agencyPhone,
                    agencyEmail: formData.agencyEmail,
                    promotionCompany: formData.promotionCompany,
                    experience: formData.experience,
                    existingAgencyId: formData.existingAgencyId,
                    specializations: formData.specializations,
                };
                const response = await registerAgent(registrationData);
                if (response.hasError) {
                    setError(response.error || "Erreur lors de l'inscription");
                    toast.error(response.error || "Erreur lors de l'inscription");
                } else {
                    toast.success("Inscription réussie !");
                    router.push("/business/dashboard");
                }
            } catch (error) {
                console.error("Registration error:", error);
                setError("Erreur lors de l'inscription");
                toast.error("Erreur lors de l'inscription");
            } finally {
                setLoading(false);
            }
        }
    };

    // Note: We use sessionStorage for client-side session. Do NOT import server-only session functions here.
    const handleGoogleSignup = () => {
        const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
        const googleUrl = `${backendUrl}/agent/auth/google-login`;
        const popup = window.open(
            googleUrl,
            "googleSignup",
            "width=500,height=600"
        );
        const handleMessage = (event: MessageEvent) => {
            if (event.data && event.data.type === "AGENT_GOOGLE_AUTH" && event.data.token) {
                // Store token in sessionStorage for client-side session
                sessionStorage.setItem("access_token", event.data.token.accessToken);
                sessionStorage.setItem("refresh_token", event.data.token.refreshToken);
                popup?.close();
                window.removeEventListener("message", handleMessage);
                window.location.href = "/business/dashboard";
            }
        };
        window.addEventListener("message", handleMessage);
    };

    return {
        currentStep,
        setCurrentStep,
        formData,
        setFormData,
        error,
        setError,
        loading,
        setLoading,
        googleLoading,
        setGoogleLoading,
        agencies,
        setAgencies,
        handleInputChange,
        handleSpecializationChange,
        handleNextStep,
        handlePreviousStep,
        handleSubmit,
        handleGoogleSignup,
    };
} 