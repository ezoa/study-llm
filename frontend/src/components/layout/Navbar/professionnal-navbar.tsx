"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ROUTER } from "@/lib/router";
import { cn, toBase64Unicode } from "@/lib/utils";
import { Menu } from "lucide-react";
import { IPropertySearchDto } from "@/types/property";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu";
import { IAgencyCreationParamsPage } from "@/types/agency";
import MenuProfessionnel from "@/components/ui/navbar/MenuProfessionnel";
import { getUserSession } from "@/lib/getUserSession";
import { IUserDto } from "@/types/user";
import { connectedButton, disconnectedButton } from "./components";

interface ProfessionnalNavbarProps {
	shadow?: boolean;
}

export default function ProfessionnalNavbar({ shadow }: ProfessionnalNavbarProps) {
	const router = useRouter();
	const [user, setUser] = useState<IUserDto | null>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		(async () => {
			const session = await getUserSession();
			setUser(session);
			setLoading(false);
		})();
	}, []);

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
		if (loading) {
			return (
				<div className="border border-gray-500 p-2 rounded-full ">
					<p className=" px-2 py-1 bg-gray-300 rounded-xl"> chargement ...</p>
				</div>
			);
		}
		return user ? connectedButton(() => {}, user) : disconnectedButton();
	};
	return (
		<section className={cn("w-full grid grid-cols-12 items-center p-3 bg-[var(--red-color)] shadow-lg", )}>
			<div className="cursor-pointer flex col-span-6 lg:col-span-2 xl:col-span-4" onClick={versHome}>
				<img src="/images/logo-white.png" width={120} alt="" />
			</div>

			<div className="block border rounded p-2 col-span-6 ml-auto lg:hidden">
				<Menu />
			</div>

			<div className="hidden lg:flex lg:col-span-10 xl:col-span-8 flex flex-row items-center justify-end gap-3">
				<button
					onClick={() => goToSearch("67f240af5748f30ad986c560")}
					className="cursor-pointer px-2 py-2 text-white hover:text-[var(--primary-color)] hover:bg-[var(--light-color)] rounded font-semibold text-base">
					<span className="hover:underline">Trouver une agence</span>
				</button>


				<button onClick={versPublierPropriete} className="cursor-pointer px-2 py-2 text-white hover:text-[var(--primary-color)] hover:bg-[var(--light-color)]  rounded font-semibold text-base">
					<span className="hover:underline">Publier votre propriété</span>
				</button>


				<div className="ml-16">{displayButton()}</div>
			</div>
		</section>
	);
}
