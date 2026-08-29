"use client";

import { useUserConnexion } from "@/hooks/useUserConnexion";
import { connectedButton, disconnectedButton } from "./components";
import { useRouter } from "next/navigation";
import { ROUTER } from "@/lib/router";
import { cn, toBase64Unicode } from "@/lib/utils";
import { Menu } from "lucide-react";
import { IPropertySearchDto } from "@/types/property";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu";
import { IAgencyCreationParamsPage } from "@/types/agency";

interface FullNavBarProps {
	shadow?: boolean;
}

export default function FullNavBar({ shadow }: FullNavBarProps) {
	const router = useRouter();
	const { isUserConnected, logout, userConnected, loading } = useUserConnexion();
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
	const goToSearch = (id: string) => {
		let dataToSend: IPropertySearchDto = {
			type: id,
			page: 0,
			limit: 20,
		};
		const base64Data = toBase64Unicode(JSON.stringify(dataToSend));
		router.push(ROUTER.HOUSE_SEARCH(base64Data));
	};


	const goToCreateAgency = (isToCreate: boolean) => {
		let dataToSend: IAgencyCreationParamsPage = {
			mode: isToCreate ? "creation" :  "register",
		};
		if (!isUserConnected) {
			const base64Data = toBase64Unicode(JSON.stringify(dataToSend));
			router.push(ROUTER.CONNEXION_DATA(base64Data));
		} else {
			router.push(ROUTER.AGENCY_APP(isToCreate ? "creation" :  "register"));
		}
	};

	const displayButton = () => {
		if (loading) {
			return (
				<div className="border border-gray-500 p-2 rounded-full ">
					<p className=" px-2 py-1 bg-gray-300 rounded-xl"> chargement ...</p>
				</div>
			);
		}
		return isUserConnected ? connectedButton(logout, userConnected) : disconnectedButton();
	};
	return (
		<section className={cn("w-full grid grid-cols-12 items-center p-3 ", shadow ? "shadow-lg" : "border-b ")}>
			<div className="cursor-pointer flex col-span-6 lg:col-span-2 xl:col-span-4" onClick={versHome}>
				<img src="/images/logo2.png" width={120} alt="" />
			</div>

			<div className="block border rounded p-2 col-span-6 ml-auto lg:hidden">
				<Menu />
			</div>

			<div className="hidden lg:flex lg:col-span-10 xl:col-span-8 flex flex-row items-center justify-end gap-3">
				<button
					onClick={() => goToSearch("67f240af5748f30ad986c560")}
					className="cursor-pointer px-2 py-2 text-[var(--primary-color)] hover:bg-[var(--light-color)] rounded font-semibold text-base">
					<span className="hover:underline">Residences</span>
				</button>

				<button
					onClick={() => goToSearch("67f240cf5748f30ad986c563")}
					className="cursor-pointer px-2 py-2 text-[var(--primary-color)] hover:bg-[var(--light-color)]  rounded font-semibold text-base">
					<span className="hover:underline">Louer</span>
				</button>

				<button
					onClick={() => goToSearch("67f240dc5748f30ad986c566")}
					className="cursor-pointer px-2 py-2 text-[var(--primary-color)] hover:bg-[var(--light-color)]  rounded font-semibold text-base">
					<span className="hover:underline">Acheter</span>
				</button>

				<button onClick={versPublierPropriete} className="cursor-pointer px-2 py-2 text-[var(--primary-color)] hover:bg-[var(--light-color)]  rounded font-semibold text-base">
					<span className="hover:underline">Publier votre propriété</span>
				</button>

				<DropdownMenu>
					<DropdownMenuTrigger className="hover:underline outline-none text-[var(--primary-color)] px-2 py-2 hover:bg-[var(--light-color)]  rounded font-semibold text-base">
						Agences
					</DropdownMenuTrigger>
					<DropdownMenuContent className="bg-white rounded p-5 mt-1 ">
						<DropdownMenuItem onClick={() => goToCreateAgency(true)} className="cursor-pointer outline-none  px-2 py-2 hover:border-b-2 border-slate-300 font-semibold text-base ">Ajouter mon agence</DropdownMenuItem>
						<DropdownMenuItem onClick={() => goToCreateAgency(false)} className="cursor-pointer outline-none  px-2 py-2 hover:border-b-2 border-slate-300 font-semibold text-base ">Rejoindre une agence</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>

				<div className="ml-16">{displayButton()}</div>
			</div>
		</section>
	);
}
