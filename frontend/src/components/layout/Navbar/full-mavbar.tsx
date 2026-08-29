"use client";

import { useUserConnexion } from "@/hooks/useUserConnexion";
import { connectedButton, disconnectedButton } from "./components";
import { useRouter } from "next/navigation";
import { ROUTER } from "@/lib/router";
import { cn } from "@/lib/utils";

interface FullNavBarProps {
	shadow?: boolean;
}

export default function FullNavBar({ shadow }: FullNavBarProps) {
	const router = useRouter();
	const { isUserConnected, logout, userConnected } = useUserConnexion();
	const versPublierPropriete = () => {
		if (!isUserConnected) {
			router.push(ROUTER.CONNEXION);
			return;
		}
		router.push(ROUTER.USER_CREATE_PROPRIETE);
	};
	const versHome = () => {
		router.push(ROUTER.HOME);
	};
	return (
		<section className={cn("w-full grid grid-cols-12 items-center p-3 ", shadow ? "shadow-lg" : "border-b ")}>
			<div className="cursor-pointer flex md:col-span-2 xl:col-span-4" onClick={versHome}>
				<img src="/images/logo2.png" width={120} alt="" />
			</div>

			<div className="hidden lg:flex lg:col-span-10 xl:col-span-8 flex flex-row items-center justify-end gap-3">
				<button onClick={versPublierPropriete} className="cursor-pointer px-2 py-2 text-[var(--primary-color)] hover:bg-[var(--light-color)] rounded font-semibold text-base">
					<span className="hover:underline">Residences</span>
				</button>

				<button onClick={versPublierPropriete} className="cursor-pointer px-2 py-2 text-[var(--primary-color)] hover:bg-[var(--light-color)]  rounded font-semibold text-base">
					<span className="hover:underline">Louer</span>
				</button>

				<button onClick={versPublierPropriete} className="cursor-pointer px-2 py-2 text-[var(--primary-color)] hover:bg-[var(--light-color)]  rounded font-semibold text-base">
					<span className="hover:underline">Acheter</span>
				</button>

				<button onClick={versPublierPropriete} className="cursor-pointer px-2 py-2 text-[var(--primary-color)] hover:bg-[var(--light-color)]  rounded font-semibold text-base">
					<span className="hover:underline">Publier votre propriété</span>
				</button>

				<div className="ml-16">{isUserConnected ? connectedButton(logout, userConnected) : disconnectedButton()}</div>
			</div>
		</section>
	);
}
