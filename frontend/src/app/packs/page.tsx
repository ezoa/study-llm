'use client';

import React, { useState } from "react";
import { PeriodSelector, PricingTable } from "./component";
import { useFetchOfferSelector } from "@/hooks/packs/useFetchOfferSelector";
import { LoadingWrapper } from "@/components/ui/LoadingWrapper";
import { IOfferTypeDto } from "@/types/offer";
import { Crown } from "lucide-react";
import { cn } from "@/lib/utils";
import FullNavBar from "@/components/layout/Navbar/full-mavbar";

function App() {
	const [selectedTypeOffer, setSelectedTypeOffer] = useState<IOfferTypeDto>();

	const { hasError, offers, loading, selectedOffer, setSelectedOffer } = useFetchOfferSelector();

	return (
		<main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-5">
			<FullNavBar />
			<div className=" py-16 px-4">
				<div className="max-w-7xl mx-auto">
					<div className="text-center mb-5 md:mb-16">
						<h1 className="text-4xl font-bold text-gray-900 mb-4">Des offres adaptées a vos besoins</h1>
						<p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">Choisissez le plan parfait pour vos besoins. Tous les plans incluent un essai gratuit.</p>
						<PeriodSelector onChange={(value) => setSelectedTypeOffer(value)} />
					</div>

					<div className={cn("grid gap-8 max-w-6xl mx-auto ", offers.length > 2 ? "md:grid-cols-3" : "md:grid-cols-2")}>
						<LoadingWrapper hasError={hasError} loading={loading}>
							{offers.map((offer, index) => (
								<PricingTable key={index} offer={offer} selectedType={selectedTypeOffer} highlighted={offers.length % index == 0} icon={Crown} />
							))}
						</LoadingWrapper>
					</div>

					<div className="mt-16 text-center">
						<p className="text-gray-600">
							besoin d&apos;un plan sur mesure ?{" "}
							<a href="#" className="text-indigo-600 font-semibold hover:text-indigo-700">
								Contact nous
							</a>
						</p>
					</div>
				</div>
			</div>
		</main>
	);
}

export default App;
