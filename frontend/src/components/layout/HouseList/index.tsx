'use client';

import HouseCard from "@/components/ui/HouseCard";
import { usePropertiesByType } from "@/hooks/property/usePropertiesByType";

interface HouseListProps {
	typeProprieteId : string
}

const HouseList: React.FC<HouseListProps> = ({typeProprieteId}) => {
	const { loading, properties, currentPage, totalPage, fetchMore } = usePropertiesByType(typeProprieteId);
	if (loading) {
		return (
			<main className="">
				Chargement ...
			</main>
		);
	}
	return (
		<>
			<main className="flex flex-col items-center sm:items-start gap-[30px] sm:grid sm:pt-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 ">
				{properties.map((item, index) => (
					<HouseCard key={index} property={item} />
				))}
			</main>
			{currentPage < totalPage && (
				<div className="w-full grid place-items-center">
					<button className="cursor-pointer border-2 border-black rounded-lg p-3" onClick={fetchMore}>Decouvrir plus</button>
				</div>
			)}
		</>
	);
};

export default HouseList;
