"use client";

import HouseCard from "@/components/ui/HouseCard";
import { usePropertiesByType } from "@/hooks/property/usePropertiesByType";
import { useEffect, useState } from "react";
import { getUserSession } from "@/lib/getUserSession";
import { IUserDto } from "@/types/user";

interface HouseListProps {
	typeProprieteId: string;
}

const HouseList: React.FC<HouseListProps> = ({ typeProprieteId }) => {
	const { loading, properties } = usePropertiesByType(typeProprieteId);
	const [user, setUser] = useState<IUserDto | null>(null);

	useEffect(() => {
		(async () => {
			const session = await getUserSession();
			setUser(session);
		})();
	}, []);

	if (loading) {
		return <main className="">Chargement ...</main>;
	}
	return (
		<>
			{properties
				.filter((item) => item.data.length > 0)
				.map((item, index) => (
					<div key={"group=" + index}>
						<h3 className="text-2xl px-3 md:px-0 font-semibold text-[var(--primary-color)] mb-5">{item.type}</h3>
						<section className="flex flex-col items-center sm:items-start gap-[30px] sm:grid sm:pt-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 ">
							{item.data.map((house, houseIndex) => (
								<HouseCard key={"houseIndex-" + houseIndex} userConnected={!!user} property={house} />
							))}
						</section>
					</div>
				))}
		</>
	);
};

export default HouseList;
