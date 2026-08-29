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
                router.push("/dashboard");
            }
        }, 1000);
    };

    return (
        <main className="min-h-screen flex flex-col bg-gray-50">
            <ProfessionnalNavbar />
            <section className="flex-1 flex items-center justify-center py-12 px-4">
                <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg border flex flex-col md:flex-row overflow-hidden">
                    {/* LEFT: FORM */}
                    <div className="flex-1 p-8 flex flex-col justify-center">
                        <h1 className="text-2xl font-bold mb-2 text-gray-900">Connexion Professionnelle</h1>
                        <p className="text-gray-500 mb-6">Accédez à votre espace professionnel pour gérer vos annonces et vos promotions immobilières.</p>
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                                <input
                                    id="phone"
                                    type="text"
                                    value={phone}
                                    onChange={e => setPhone(e.target.value)}
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
                                    placeholder="07 xx xx xx xx"
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
                                <input
                                    id="password"
                                    type="password"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
                                    placeholder="Votre mot de passe"
                                    required
                                />
                            </div>
                            {error && <div className="text-red-600 text-sm">{error}</div>}
                            <button
                                type="submit"
                                className="w-full bg-[var(--primary-color)] text-white py-2 rounded-lg font-semibold hover:bg-red-700 transition"
                                disabled={loading}
                            >
                                {loading ? "Connexion..." : "Se connecter"}
                            </button>
                        </form>
                        <div className="text-center text-sm mt-4">
                            Pas encore de compte ?{' '}
                            <a href="/inscription" className="text-[var(--primary-color)] underline font-medium">Inscription</a>
                        </div>
                    </div>
                    {/* RIGHT: IMAGE */}
                    <div className="hidden md:block md:w-1/2 bg-gray-100">
                        <img
                            src="/images/Desktop-immeuble-bureaux.jpg"
                            alt="Connexion professionnelle"
                            className="object-cover w-full h-full min-h-[400px]"
                        />
                    </div>
                </div>
            </section>
            <FooterPage />
        </main>
    );
}