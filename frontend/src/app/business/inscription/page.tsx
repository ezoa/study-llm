"use client";
import ProfessionnalNavbar from "@/components/layout/Navbar/professionnal-navbar";
import FooterPage from "@/components/layout/Footer";
import { useInscription } from "./components/useInscription";

export default function BusinessInscriptionPage() {
    const {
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
    } = useInscription();

    const renderStepIndicator = () => (
        <div className="mb-8">
            <div className="flex items-center justify-center space-x-4">
                <div className={`flex items-center space-x-2 ${currentStep >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                        currentStep >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                    }`}>
                        1
                    </div>
                    <span className="hidden sm:inline">Informations Agent</span>
                </div>
                <div className={`w-12 h-0.5 ${currentStep >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                <div className={`flex items-center space-x-2 ${currentStep >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                        currentStep >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                    }`}>
                        2
                    </div>
                    <span className="hidden sm:inline">Informations Agence</span>
                </div>
            </div>
        </div>
    );

    const renderStep1 = () => (
        <div className="space-y-6">
            <div className="mb-8">
                <h2 className="text-2xl font-bold mb-2 text-gray-900">Informations de l'Agent</h2>
                <p className="text-gray-600">Renseignez vos informations personnelles et professionnelles.</p>
            </div>
            
            {/* Name Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-2">
                        Prénom *
                    </label>
                    <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm placeholder-gray-400"
                        placeholder="Votre prénom"
                        required
                    />
                </div>
                <div className="space-y-2">
                    <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700 mb-2">
                        Nom *
                    </label>
                    <input
                        id="lastName"
                        name="lastName"
                        type="text"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm placeholder-gray-400"
                        placeholder="Votre nom"
                        required
                    />
                </div>
            </div>

            {/* Email Field */}
            <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email professionnel *
                </label>
                <div className="relative">
                    <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm placeholder-gray-400"
                        placeholder="votre.email@entreprise.com"
                        required
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Phone Field */}
            <div className="space-y-2">
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Téléphone *
                </label>
                <div className="relative">
                    <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm placeholder-gray-400"
                        placeholder="07 xx xx xx xx"
                        required
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Password Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                        Mot de passe *
                    </label>
                    <div className="relative">
                        <input
                            id="password"
                            name="password"
                            type="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm placeholder-gray-400"
                            placeholder="Minimum 8 caractères"
                            required
                        />
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                        </div>
                    </div>
                </div>
                <div className="space-y-2">
                    <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700 mb-2">
                        Confirmer le mot de passe *
                    </label>
                    <div className="relative">
                        <input
                            id="confirmPassword"
                            name="confirmPassword"
                            type="password"
                            value={formData.confirmPassword}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm placeholder-gray-400"
                            placeholder="Répétez votre mot de passe"
                            required
                        />
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* Next Button */}
            <button
                type="button"
                onClick={handleNextStep}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transform hover:scale-[1.02] transition-all duration-200 shadow-lg hover:shadow-xl"
            >
                Continuer vers l'étape 2
            </button>
        </div>
    );

    const renderStep2 = () => (
        <div className="space-y-6">
            <div className="mb-8">
                <h2 className="text-2xl font-bold mb-2 text-gray-900">Informations de l'Agence</h2>
                <p className="text-gray-600">Choisissez votre type d'agence et renseignez les informations correspondantes.</p>
            </div>

            {/* Agency Type Selection */}
            <div className="space-y-4">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Type d'agence *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div 
                        className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                            formData.agencyType === "new" 
                                ? "border-blue-500 bg-blue-50" 
                                : "border-gray-200 hover:border-gray-300"
                        }`}
                        onClick={() => setFormData(prev => ({ ...prev, agencyType: "new" }))}
                    >
                        <div className="flex items-center space-x-3">
                            <div className={`w-4 h-4 rounded-full border-2 ${
                                formData.agencyType === "new" ? "border-blue-500 bg-blue-500" : "border-gray-300"
                            }`}></div>
                            <div>
                                <h3 className="font-semibold text-gray-900">Nouvelle Agence</h3>
                                <p className="text-sm text-gray-600">Créer une nouvelle agence immobilière</p>
                            </div>
                        </div>
                    </div>

                    <div 
                        className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                            formData.agencyType === "promotion" 
                                ? "border-blue-500 bg-blue-50" 
                                : "border-gray-200 hover:border-gray-300"
                        }`}
                        onClick={() => setFormData(prev => ({ ...prev, agencyType: "promotion" }))}
                    >
                        <div className="flex items-center space-x-3">
                            <div className={`w-4 h-4 rounded-full border-2 ${
                                formData.agencyType === "promotion" ? "border-blue-500 bg-blue-500" : "border-gray-300"
                            }`}></div>
                            <div>
                                <h3 className="font-semibold text-gray-900">Promotion Immobilière</h3>
                                <p className="text-sm text-gray-600">Entreprise de promotion immobilière</p>
                            </div>
                        </div>
                    </div>

                    <div 
                        className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                            formData.agencyType === "existing" 
                                ? "border-blue-500 bg-blue-50" 
                                : "border-gray-200 hover:border-gray-300"
                        }`}
                        onClick={() => setFormData(prev => ({ ...prev, agencyType: "existing" }))}
                    >
                        <div className="flex items-center space-x-3">
                            <div className={`w-4 h-4 rounded-full border-2 ${
                                formData.agencyType === "existing" ? "border-blue-500 bg-blue-500" : "border-gray-300"
                            }`}></div>
                            <div>
                                <h3 className="font-semibold text-gray-900">Agence Existante</h3>
                                <p className="text-sm text-gray-600">Rejoindre une agence existante</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Conditional Fields based on Agency Type */}
            {formData.agencyType === "new" && (
                <div className="space-y-4 p-6 bg-gray-50 rounded-xl">
                    <h3 className="font-semibold text-gray-900 mb-4">Informations de la nouvelle agence</h3>
                    <div className="space-y-2">
                        <label htmlFor="agencyName" className="block text-sm font-semibold text-gray-700 mb-2">
                            Nom de l'agence *
                        </label>
                        <input
                            id="agencyName"
                            name="agencyName"
                            type="text"
                            value={formData.agencyName}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm placeholder-gray-400"
                            placeholder="Nom de votre agence"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="agencyAddress" className="block text-sm font-semibold text-gray-700 mb-2">
                            Adresse de l'agence *
                        </label>
                        <textarea
                            id="agencyAddress"
                            name="agencyAddress"
                            value={formData.agencyAddress}
                            onChange={handleInputChange}
                            rows={3}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm placeholder-gray-400"
                            placeholder="Adresse complète de votre agence"
                        />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label htmlFor="agencyPhone" className="block text-sm font-semibold text-gray-700 mb-2">
                                Téléphone de l'agence
                            </label>
                            <input
                                id="agencyPhone"
                                name="agencyPhone"
                                type="tel"
                                value={formData.agencyPhone}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm placeholder-gray-400"
                                placeholder="Téléphone de l'agence"
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="agencyEmail" className="block text-sm font-semibold text-gray-700 mb-2">
                                Email de l'agence
                            </label>
                            <input
                                id="agencyEmail"
                                name="agencyEmail"
                                type="email"
                                value={formData.agencyEmail}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm placeholder-gray-400"
                                placeholder="contact@agence.com"
                            />
                        </div>
                    </div>
                </div>
            )}

            {formData.agencyType === "promotion" && (
                <div className="space-y-4 p-6 bg-gray-50 rounded-xl">
                    <h3 className="font-semibold text-gray-900 mb-4">Informations de promotion immobilière</h3>
                    <div className="space-y-2">
                        <label htmlFor="promotionCompany" className="block text-sm font-semibold text-gray-700 mb-2">
                            Nom de l'entreprise *
                        </label>
                        <input
                            id="promotionCompany"
                            name="promotionCompany"
                            type="text"
                            value={formData.promotionCompany}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm placeholder-gray-400"
                            placeholder="Nom de votre entreprise de promotion"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="experience" className="block text-sm font-semibold text-gray-700 mb-2">
                            Années d'expérience
                        </label>
                        <select
                            id="experience"
                            name="experience"
                            value={formData.experience}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm"
                        >
                            <option value="">Sélectionnez votre expérience</option>
                            <option value="0-2">0-2 ans</option>
                            <option value="3-5">3-5 ans</option>
                            <option value="6-10">6-10 ans</option>
                            <option value="10+">Plus de 10 ans</option>
                        </select>
                    </div>
                </div>
            )}

            {formData.agencyType === "existing" && (
                <div className="space-y-4 p-6 bg-gray-50 rounded-xl">
                    <h3 className="font-semibold text-gray-900 mb-4">Rejoindre une agence existante</h3>
                    <div className="space-y-2">
                        <label htmlFor="existingAgencyId" className="block text-sm font-semibold text-gray-700 mb-2">
                            Sélectionner une agence *
                        </label>
                        <select
                            id="existingAgencyId"
                            name="existingAgencyId"
                            value={formData.existingAgencyId}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm"
                        >
                            <option value="">Choisissez une agence</option>
                            {agencies.map((agency) => (
                                <option key={agency.id} value={agency.id}>{agency.title}</option>
                            ))}
                        </select>
                    </div>
                </div>
            )}

            {/* Specializations */}
            <div className="space-y-4">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Spécialisations
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {["Résidentiel", "Commercial", "Terrain", "Investissement", "Location", "Vente"].map((spec) => (
                        <label key={spec} className="flex items-center space-x-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={formData.specializations.includes(spec)}
                                onChange={() => handleSpecializationChange(spec)}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <span className="text-sm text-gray-700">{spec}</span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start space-x-3 p-4 bg-blue-50 rounded-xl">
                <input
                    id="acceptTerms"
                    name="acceptTerms"
                    type="checkbox"
                    checked={formData.acceptTerms}
                    onChange={handleInputChange}
                    className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    required
                />
                <label htmlFor="acceptTerms" className="text-sm text-gray-700">
                    J'accepte les{' '}
                    <a href="/terms" className="text-blue-600 hover:text-blue-700 font-medium underline">
                        conditions d'utilisation
                    </a>
                    {' '}et la{' '}
                    <a href="/privacy" className="text-blue-600 hover:text-blue-700 font-medium underline">
                        politique de confidentialité
                    </a>
                </label>
            </div>

            {/* Navigation Buttons */}
            <div className="flex space-x-4">
                <button
                    type="button"
                    onClick={handlePreviousStep}
                    className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-200"
                >
                    Retour
                </button>
                <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transform hover:scale-[1.02] transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                    {loading ? (
                        <div className="flex items-center justify-center space-x-2">
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                            <span>Création du compte...</span>
                        </div>
                    ) : (
                        "Créer mon compte"
                    )}
                </button>
            </div>
        </div>
    );

    return (
        <main className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            <ProfessionnalNavbar />
            <section className="flex-1 flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
                <div className="w-full max-w-6xl bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 flex flex-col lg:flex-row overflow-hidden transform transition-all duration-300 hover:shadow-2xl">
                    {/* LEFT: FORM */}
                    <div className="flex-1 p-8 lg:p-12 flex flex-col justify-center relative">
                        {/* Background decoration */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full -translate-y-16 translate-x-16 opacity-60"></div>
                        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-slate-100 to-blue-100 rounded-full translate-y-12 -translate-x-12 opacity-60"></div>
                        
                        <div className="relative z-10">
                            <div className="mb-8">
                                <h1 className="text-3xl lg:text-4xl font-bold mb-3 text-gray-900 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                                    Inscription Professionnelle
                                </h1>
                                <p className="text-gray-600 text-lg leading-relaxed">
                                    Créez votre compte professionnel en quelques étapes simples.
                                </p>
                            </div>

                            {/* Step Indicator */}
                            {renderStepIndicator()}
                            
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {currentStep === 1 ? renderStep1() : renderStep2()}
                            </form>

                            {/* Google Signup - Only show on step 1 */}
                            {currentStep === 1 && (
                                <>
                                    {/* Divider */}
                                    <div className="relative my-8">
                                        <div className="absolute inset-0 flex items-center">
                                            <div className="w-full border-t border-gray-200"></div>
                                        </div>
                                        <div className="relative flex justify-center text-sm">
                                            <span className="px-4 bg-white/80 backdrop-blur-sm text-gray-500 font-medium">ou</span>
                                        </div>
                                    </div>

                                    {/* Google Signup Button */}
                                    <button
                                        onClick={handleGoogleSignup}
                                        disabled={googleLoading}
                                        className="w-full bg-white border border-gray-200 text-gray-700 py-3 px-6 rounded-xl font-semibold hover:bg-gray-50 hover:border-gray-300 transform hover:scale-[1.02] transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-3"
                                    >
                                        {googleLoading ? (
                                            <div className="flex items-center justify-center space-x-2">
                                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-600"></div>
                                                <span>Création du compte...</span>
                                            </div>
                                        ) : (
                                            <>
                                                <svg className="w-5 h-5" viewBox="0 0 24 24">
                                                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                                                </svg>
                                                <span>S'inscrire avec Google</span>
                                            </>
                                        )}
                                    </button>
                                </>
                            )}
                            
                            <div className="text-center mt-8 pt-6 border-t border-gray-100">
                                <p className="text-gray-600 text-sm">
                                    Déjà un compte ?{' '}
                                    <a 
                                        href="/business/connexion" 
                                        className="text-blue-600 hover:text-blue-700 font-semibold transition-colors duration-200 hover:underline"
                                    >
                                        Se connecter
                                    </a>
                                </p>
                            </div>
                        </div>
                    </div>
                    
                    {/* RIGHT: IMAGE */}
                    <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-indigo-600/20 z-10"></div>
                        <img
                            src="/images/Desktop-immeuble-bureaux.jpg"
                            alt="Inscription professionnelle"
                            className="object-cover w-full h-full min-h-[600px] transform scale-105 transition-transform duration-700 hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent z-20"></div>
                        
                        {/* Overlay content */}
                        <div className="absolute bottom-8 left-8 right-8 z-30 text-white">
                            <h3 className="text-2xl font-bold mb-2">Rejoignez notre réseau</h3>
                            <p className="text-white/90 text-sm leading-relaxed">
                                Accédez à des outils professionnels pour développer votre activité immobilière
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            <FooterPage />
        </main>
    );
} 