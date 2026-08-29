'use client';

import { useEffect, useState } from "react";
import { getUserSession } from "@/lib/getUserSession";
import { IUserDto } from "@/types/user";

export default function UserSpaceHome() {
	const [user, setUser] = useState<IUserDto | null>(null);

	useEffect(() => {
		(async () => {
			const session = await getUserSession();
			setUser(session);
		})();
	}, []);

	return (
		<main className="w-full">
			<div className="flex flex-col gap-3 lg:flex-row lg:justify-between">
				<h2 className="text-xl lg:text-3xl font-semibold">Contents de vous revoir {user?.firstName ?? ""}</h2>
				{/* <button className="p-2 border border-black rounded">Mon agenda</button> */}
			</div>

            <h3 className="text-2xl font-semibold mt-10 mb-5">Resumé de l&apos;activité</h3>
			<div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
				<div className="shadow rounded-lg p-8 flex flex-col gap-2">
                    <p className="">nombre de propriétés</p>
                    <p className="text-2xl text-black font-semibold">0 propriétés</p>
                </div>
                <div className="shadow rounded-lg p-8 flex flex-col gap-2">
                    <p className="">nombre de reservations</p>
                    <p className="text-2xl text-black font-semibold">0 reservations</p>
                </div>
                <div className="shadow rounded-lg p-8 flex flex-col gap-2">
                    <p className="">nombre de visites</p>
                    <p className="text-2xl text-black font-semibold">0 visites</p>
                </div>
			</div>

			<div className="mt-20">
				<h3 className="text-2xl font-semibold">Mes Favoris (0)</h3>
			</div>
		</main>
	);
}
