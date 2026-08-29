'use client';

import { connectedButton, disconnectedButton } from "./components";
import { useRouter } from "next/navigation";
import { ROUTER } from "@/lib/router";
import { cn, toBase64Unicode } from "@/lib/utils";
import { Menu } from "lucide-react";
import { IPropertySearchDto } from "@/types/property";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu";
import { IAgencyCreationParamsPage } from "@/types/agency";
import MenuProfessionnel from "@/components/ui/navbar/MenuProfessionnel";
import useMenu from "@/store/useMenu";
import MenuMobile from "../MenuMobile";
import useUserSessionStore from "@/store/useUserSessionStore";
import { useUserConnexion } from "@/hooks/useUserConnexion";

interface FullNavBarProps {
	shadow?: boolean;
}

export default function FullNavBar({ shadow }: FullNavBarProps) {
	const { isDisplayed, openMenu } = useMenu();
	const router = useRouter();
	const user = useUserSessionStore((s) => s.user);
	const { logout } = useUserConnexion();

	const versPublierPropriete = () => {
		if (!user) {
			router.push(ROUTER.CONNEXION);
			return;
		}
		router.push(ROUTER.USER_CREATE_PROPRIETE);
	};
	const versHome = () => {
		router.push(ROUTER.HOME);
	};
	const goToSearch = (id: string) => {
		const dataToSend: IPropertySearchDto = {
			type: id,
			page: 0,
			limit: 20,
		};
		const base64Data = toBase64Unicode(JSON.stringify(dataToSend));
		router.push(ROUTER.HOUSE_SEARCH(base64Data));
	};

	const goToCreateAgency = (isToCreate: boolean) => {
		const dataToSend: IAgencyCreationParamsPage = {
			mode: isToCreate ? "creation" :  "register",
		};
		if (!user) {
			const base64Data = toBase64Unicode(JSON.stringify(dataToSend));
			router.push(ROUTER.CONNEXION_DATA(base64Data));
		} else {
			router.push(ROUTER.AGENCY_APP(isToCreate ? "creation" :  "register"));
		}
	};

	const displayButton = () => {
		return user ? connectedButton(logout, user) : disconnectedButton();
	};
	return (
		<>
		{isDisplayed && <MenuMobile />}
			<section className={cn("w-full grid grid-cols-12 items-center p-3 ", shadow ? "shadow-lg" : "border-b ")}>
			<div className="cursor-pointer flex col-span-6 lg:col-span-2 xl:col-span-4" onClick={versHome}>
				<img src="/images/logo2.png" width={120} alt="" />
			</div>

			<div className="block border rounded p-2 col-span-6 ml-auto lg:hidden" onClick={openMenu}>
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
					className="w-[215px] cursor-pointer px-2 py-2 text-[var(--primary-color)] hover:bg-[var(--light-color)]  rounded font-semibold text-base">
					<span className="hover:underline w-full">Promotions immobilieres</span>
				</button>

							<button onClick={versPublierPropriete} className="cursor-pointer px-2 py-2 text-[var(--primary-color)] hover:bg-[var(--light-color)]  rounded font-semibold text-base">
					<span className="hover:underline">Publier votre propriété</span>
				</button>

				<DropdownMenu>
					<DropdownMenuTrigger className="hover:underline outline-none text-[var(--primary-color)] px-2 py-2 hover:bg-[var(--light-color)]  rounded font-semibold text-base">
						Professionnels
					</DropdownMenuTrigger>
					<DropdownMenuContent className="bg-white rounded p-5 mt-3 w-[1000px] border-t-2 shadow-xl" style={{ zIndex : 999999 }}>

						<MenuProfessionnel />
					</DropdownMenuContent>
				</DropdownMenu>

				<div className="ml-16">{displayButton()}</div>
			</div>
		</section>
		</>
	);
}
