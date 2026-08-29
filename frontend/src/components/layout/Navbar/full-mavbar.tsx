'use client';

import { useUserConnexion } from "@/hooks/useUserConnexion";
import NavBar from ".";
import { connectedButton, disconnectedButton } from "./components";
import { useRouter } from "next/navigation";
import { ROUTER } from "@/lib/router";

export default function FullNavBar() {
	const router = useRouter();
	const { isUserConnected, logout } = useUserConnexion();
	const versPublierPropriete = () => {
		if (!isUserConnected) {
			router.push(ROUTER.CONNEXION);
			return;
		}
		router.push(ROUTER.USER_CREATE_PROPRIETE);
	};
	const versHome = () => {
		router.push(ROUTER.HOME);
	}
	return (
		<section className="w-full grid grid-cols-12 items-center ">
			<div className="hidden sm:flex md:col-span-2 xl:col-span-4" onClick={versHome}>
				<p className="text-xl font-bold italic">Baracah</p>
			</div>
			<section className="col-span-12 sm:col-span-8 md:col-span-10 lg:col-span-5 xl:col-span-4">
				<NavBar />
			</section>

			<div className="hidden lg:flex lg:col-span-5 xl:col-span-4 flex flex-row items-center justify-end gap-4">
				<button onClick={versPublierPropriete} className="cursor-pointer px-3 py-2 border-2 border-red-500 text-red-500 rounded-full font-semibold text-sm">
					Publier votre propriété
				</button>

				{isUserConnected ? connectedButton(logout) : disconnectedButton()}
			</div>
		</section>
	);
}
