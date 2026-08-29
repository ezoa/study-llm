'use client';

import HouseCard from "@/components/ui/HouseCard";
import { useHouseSearchList } from "@/hooks/useHouseSearchList";

interface HouseListProps {
	typeProprieteId : string
}

const HouseList: React.FC<HouseListProps> = ({typeProprieteId}) => {
	const { loading, properties, currentPage, totalPage, fetchMore } = useHouseSearchList(typeProprieteId);
	if (loading) {
		return (
			<main className="font-semibold text-lg flex flex-col gap-[30px] sm:grid sm:pt-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-5 lg:px-5 xl:px-10 2xl:w-[1600px] 2xl:mx-auto">
				Chargement ...
			</main>
		);
	}
	return (
		<>
			<main className="flex flex-col gap-[30px] sm:grid sm:pt-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-5 lg:px-5 xl:px-10 2xl:w-[1600px] 2xl:mx-auto">
				{properties.map((item) => (
					<HouseCard property={item} />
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
