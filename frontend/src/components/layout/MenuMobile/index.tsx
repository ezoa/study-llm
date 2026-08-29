'use client';

import Link from "next/link";
import { SVGProps, useEffect, useState } from "react";
import "./index.css";
import useMenu from "@/store/useMenu";
import { useRouter } from "next/navigation";
import { ROUTER } from "@/lib/router";
import { getUserSession } from "@/lib/getUserSession";
import { IUserDto } from "@/types/user";

interface MenuMobileProps {
}

export function MaterialSymbolsArrowForwardIosRounded(props: SVGProps<SVGSVGElement>) {
	return (
		<svg xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" viewBox="0 0 24 24" {...props}>
			<path
				fill="currentColor"
				d="m14.475 12l-7.35-7.35q-.375-.375-.363-.888t.388-.887t.888-.375t.887.375l7.675 7.7q.3.3.45.675t.15.75t-.15.75t-.45.675l-7.7 7.7q-.375.375-.875.363T7.15 21.1t-.375-.888t.375-.887z"></path>
		</svg>
	);
}

const MenuMobile: React.FC<MenuMobileProps> = () => {
	const {closeMenu} = useMenu()
	const router = useRouter()
	const [user, setUser] = useState<IUserDto | null>(null);

	useEffect(() => {
		(async () => {
			const session = await getUserSession();
			setUser(session);
		})();
	}, []);

	const actionPublierPropriete = () => {
		if (user /* && isUserOwner */) {
			router.push(ROUTER.USER_CREATE_PROPRIETE)
			return;
		}
		router.push(ROUTER.CONNEXION)
	}
	return (
	<div className="overlay">
			<div className="over-card flex flex-col pt-10">
			<div className="flex flex-row items-center justify-end mb-8 pr-5">
				<span className="cursor-pointer font-bold text-sm" onClick={closeMenu}>
					{" "}
					Fermer le menu
				</span>
			</div>

			<section className="overflow-y-scroll lg:overflow-y-hidden w-full px-3 pb-5">
				<p className="cursor-pointer flex flex-row justify-between items-center border-b pb-3 mt-3 ">
					<span>Recherche avancée </span>
					<span>
						<MaterialSymbolsArrowForwardIosRounded />
					</span>
				</p>
				<p className="cursor-pointer flex flex-row justify-between items-center border-b pb-3 mt-3 ">
					<span>Agences </span>
					<span>
						<MaterialSymbolsArrowForwardIosRounded />
					</span>
				</p>
				

				<div className="mt-10 w-10"></div>

				<p className="cursor-pointer flex flex-row justify-between items-center border-b pb-3 mt-3 " onClick={actionPublierPropriete}>
					<span>Publie une proprieté </span>
					<span>
						<MaterialSymbolsArrowForwardIosRounded />
					</span>
				</p>
				<Link href="/trajet/recherche/form">
					<p className="cursor-pointer flex flex-row justify-between items-center pb-3 mt-3 ">
						<span>Trouve ton futur bien </span>
						<span>
							<MaterialSymbolsArrowForwardIosRounded />
						</span>
					</p>
				</Link>

				<div className="mt-10 w-10"></div>

				<Link href="/inscription">
					<p className="cursor-pointer flex flex-row justify-between items-center border-b pb-3 mt-3 ">
						<span>Inscription </span>
						<span>
							<MaterialSymbolsArrowForwardIosRounded />
						</span>
					</p>
				</Link>
				<Link href="/connexion">
					<p className="cursor-pointer flex flex-row justify-between items-center pb-3 mt-3 ">
						<span>Connexion </span>
						<span>
							<MaterialSymbolsArrowForwardIosRounded />
						</span>
					</p>
				</Link>

				<div className="mt-10 w-10"></div>

				<p className="cursor-pointer flex flex-row justify-between items-center border-b pb-3 mt-3 ">
					<span>A propos </span>
					<span>
						<MaterialSymbolsArrowForwardIosRounded />
					</span>
				</p>
				<p className="cursor-pointer flex flex-row justify-between items-center pb-3 mt-3 ">
					<span>Aide </span>
					<span>
						<MaterialSymbolsArrowForwardIosRounded />
					</span>
				</p>
			</section>
		</div>
	</div>
	);
};

export default MenuMobile;
