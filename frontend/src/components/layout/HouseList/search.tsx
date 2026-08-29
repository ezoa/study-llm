"use client";

import HouseCard from "@/components/ui/HouseCard";
import { Property } from "@/types/property";
import { useEffect, useState } from "react";
import { getUserSession } from "@/lib/getUserSession";
import { IUserDto } from "@/types/user";

interface HouseListSearchProps {
	properties: Property[];
	currentPage: number;
	totalPage: number;
}

const HouseListSearch: React.FC<HouseListSearchProps> = ({ properties, currentPage, totalPage }) => {
	const [user, setUser] = useState<IUserDto | null>(null);

	useEffect(() => {
		(async () => {
			const session = await getUserSession();
			setUser(session);
		})();
	}, []);

	return (
		<>
			<div className="flex flex-row w-[200px] mx-auto items-center">
				<button className="cursor-pointer border-2 border-black rounded-lg py-2 px-3">Préc.</button>
				<p className="p-4 text-lg font-bold"> {currentPage} / {totalPage}</p>

				<button className="cursor-pointer border-2 border-black rounded-lg  py-2 px-3">Suiv.</button>
			</div>
			<main className="flex flex-col items-center sm:items-start gap-[30px] sm:grid sm:pt-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 ">
				{properties.map((item, index) => (
					<HouseCard key={"home-disp-search-"+index}  userConnected={!!user} property={item} />
				))}
			</main>
		</>
	);
};

export default HouseListSearch;
