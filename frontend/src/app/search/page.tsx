'use client';

import HouseCard from "@/components/ui/HouseCard";
import { LoadingWrapper } from "@/components/ui/LoadingWrapper";
import { useSearchedProperties } from "@/hooks/useSearchedProperties";
import { ArrowLeft, SlidersHorizontal } from "lucide-react";

export default function SearchPage() {
	const { hasError, loading, properties, goBack } = useSearchedProperties();
	return (
		<main className="w-full">
			<section className="p-3">
				<div className="w-full flex flex-row gap-3 items-center">
					<ArrowLeft size={18} onClick={goBack} />
					<h3 className="text-xl">Resultat de recherche</h3>
				</div>
				<p className="pl-3">
					Nous avons trouvé <span className="text-blue-700">2500</span> proprietes{" "}
				</p>
			</section>

			<section className="flex flex-row justify-end p-3">
				<p className="flex flex-row gap-2 items-center border border-black rounded p-2">
					<span>Filtres</span>
					<SlidersHorizontal size={17} />
				</p>
			</section>

			<section className="overflow-y-scroll w-full px-3 pb-5">
				<LoadingWrapper hasError={hasError} loading={loading}>
					{properties.map((item) => (
						<HouseCard key={item.id} />
					))}
				</LoadingWrapper>
			</section>
		</main>
	);
}
