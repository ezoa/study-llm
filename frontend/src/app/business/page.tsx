"use client";

import ProfessionnalNavbar from "@/components/layout/Navbar/professionnal-navbar";
import FooterPage from "@/components/layout/Footer";
import styles from "./business.module.css";
import { Building2, Users, Star, ShieldCheck } from "lucide-react";

export default function BusinessIndexPage() {
    return (
        <main className="w-full bg-gray-50 min-h-screen flex flex-col">
            {/* NAVBAR */}
            <ProfessionnalNavbar />

            {/* BANNER */}
            <section className={styles.businessBanner}>
                <div className={styles.businessBannerOverlay}></div>
                <div className={styles.businessBannerContent}>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Rejoignez la plateforme leader des professionnels de l'immobilier</h1>
                    <p className="text-lg md:text-2xl font-light mb-6">Développez votre activité, touchez plus de clients et bénéficiez d'outils innovants pour booster vos promotions immobilières.</p>
                    <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-2">
                        <a href="#avantages" className="inline-block bg-[var(--primary-color)] text-white px-8 py-3 rounded-full font-semibold text-lg shadow hover:bg-red-700 transition">Découvrir les avantages</a>
                        <a href="/inscription" className="inline-block bg-white text-[var(--primary-color)] border-2 border-[var(--primary-color)] px-8 py-3 rounded-full font-semibold text-lg shadow hover:bg-gray-100 transition">S'inscrire maintenant</a>
                    </div>
                </div>
            </section>

            {/* AVANTAGES */}
            <section id="avantages" className={styles.advantagesSection}>
                <div className={styles.advantageCard}>
                    <Building2 className={styles.advantageIcon} />
                    <div className={styles.advantageTitle}>Visibilité accrue</div>
                    <div className={styles.advantageText}>Profitez d'une audience qualifiée et d'une mise en avant de vos promotions ou biens immobiliers auprès de milliers de visiteurs chaque mois.</div>
                </div>
                <div className={styles.advantageCard}>
                    <Users className={styles.advantageIcon} />
                    <div className={styles.advantageTitle}>Réseau de professionnels</div>
                    <div className={styles.advantageText}>Rejoignez une communauté d'agents et de promoteurs, échangez des opportunités et développez votre réseau professionnel.</div>
                </div>
                <div className={styles.advantageCard}>
                    <Star className={styles.advantageIcon} />
                    <div className={styles.advantageTitle}>Outils performants</div>
                    <div className={styles.advantageText}>Accédez à des outils digitaux pour gérer vos annonces, suivre vos prospects et optimiser votre performance commerciale.</div>
                </div>
                <div className={styles.advantageCard}>
                    <ShieldCheck className={styles.advantageIcon} />
                    <div className={styles.advantageTitle}>Sécurité & Confiance</div>
                    <div className={styles.advantageText}>Bénéficiez d'un environnement sécurisé et de la confiance d'une plateforme reconnue pour la qualité de ses services.</div>
                </div>
            </section>

            {/* FOOTER */}
            <FooterPage />
        </main>
    );
}