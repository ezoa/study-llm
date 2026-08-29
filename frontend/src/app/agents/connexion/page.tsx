"use client";
import ProfessionnalNavbar from "@/components/layout/Navbar/professionnal-navbar";
import FooterPage from "@/components/layout/Footer";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BusinessLoginPage() {
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        // Simuler une requête API (à remplacer par la vraie logique)
        setTimeout(() => {
            setLoading(false);
            if (phone.length < 6 || password.length < 6) {
                setError("Numéro de téléphone ou mot de passe invalide.");
            } else {
                router.push("/business/dashboard");
            }
        }, 1000);
    };

    const handleGoogleLogin = async () => {
        setError("");
        setGoogleLoading(true);
        // Simuler une connexion Google (à remplacer par la vraie logique)
        setTimeout(() => {
            setGoogleLoading(false);
            router.push("/business/dashboard");
        }, 1000);
    };

    return (
        <main className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            <ProfessionnalNavbar />
            <section className="flex-1 flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
                <div className="w-full max-w-5xl bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 flex flex-col lg:flex-row overflow-hidden transform transition-all duration-300 hover:shadow-2xl">
                    {/* LEFT: FORM */}
                    <div className="flex-1 p-8 lg:p-12 flex flex-col justify-center relative">
                        {/* Background decoration */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full -translate-y-16 translate-x-16 opacity-60"></div>
                        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-slate-100 to-blue-100 rounded-full translate-y-12 -translate-x-12 opacity-60"></div>
                        
                        <div className="relative z-10">
                            <div className="mb-8">
                                <h1 className="text-3xl lg:text-4xl font-bold mb-3 text-gray-900 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                                    Connexion Professionnelle
                                </h1>
                                <p className="text-gray-600 text-lg leading-relaxed">
                                    Accédez à votre espace professionnel pour gérer vos annonces et vos promotions immobilières.
                                </p>
                            </div>
                            
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Téléphone
                                    </label>
                                    <div className="relative">
                                        <input
                                            id="phone"
                                            type="text"
                                            value={phone}
                                            onChange={e => setPhone(e.target.value)}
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
                                
                                <div className="space-y-2">
                                    <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Mot de passe
                                    </label>
                                    <div className="relative">
                                        <input
                                            id="password"
                                            type="password"
                                            value={password}
                                            onChange={e => setPassword(e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm placeholder-gray-400"
                                            placeholder="Votre mot de passe"
                                            required
                                        />
                                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                                
                                {error && (
                                    <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center space-x-2">
                                        <svg className="h-5 w-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <span className="text-red-700 text-sm font-medium">{error}</span>
                                    </div>
                                )}
                                
                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transform hover:scale-[1.02] transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <div className="flex items-center justify-center space-x-2">
                                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                            <span>Connexion en cours...</span>
                                        </div>
                                    ) : (
                                        "Se connecter"
                                    )}
                                </button>
                            </form>

                            {/* Divider */}
                            <div className="relative my-8">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-200"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-4 bg-white/80 backdrop-blur-sm text-gray-500 font-medium">ou</span>
                                </div>
                            </div>

                            {/* Google Login Button */}
                            <button
                                onClick={handleGoogleLogin}
                                disabled={googleLoading}
                                className="w-full bg-white border border-gray-200 text-gray-700 py-3 px-6 rounded-xl font-semibold hover:bg-gray-50 hover:border-gray-300 transform hover:scale-[1.02] transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-3"
                            >
                                {googleLoading ? (
                                    <div className="flex items-center justify-center space-x-2">
                                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-600"></div>
                                        <span>Connexion en cours...</span>
                                    </div>
                                ) : (
                                    <>
                                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                                        </svg>
                                        <span>Continuer avec Google</span>
                                    </>
                                )}
                            </button>
                            
                            <div className="text-center mt-8 pt-6 border-t border-gray-100">
                                <p className="text-gray-600 text-sm">
                                    Pas encore de compte ?{' '}
                                    <a 
                                        href="/inscription" 
                                        className="text-blue-600 hover:text-blue-700 font-semibold transition-colors duration-200 hover:underline"
                                    >
                                        Créer un compte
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
                            alt="Connexion professionnelle"
                            className="object-cover w-full h-full min-h-[500px] transform scale-105 transition-transform duration-700 hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent z-20"></div>
                        
                        {/* Overlay content */}
                        <div className="absolute bottom-8 left-8 right-8 z-30 text-white">
                            <h3 className="text-2xl font-bold mb-2">Espace Professionnel</h3>
                            <p className="text-white/90 text-sm leading-relaxed">
                                Gérez vos annonces immobilières avec des outils professionnels avancés
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            <FooterPage />
        </main>
    );
}