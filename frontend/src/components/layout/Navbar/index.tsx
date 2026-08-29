'use client';

import { Search, AlignJustify } from "lucide-react";
import MenuMobile from "@/components/layout/MenuMobile";
import useMenu from "@/store/useMenu";
import useZoneSearchStore from "@/store/useZoneSearch";
//import ZoneSearch from "../ZoneSearch";

interface NavBarProps {}

const NavBar: React.FC<NavBarProps> = () => {
	const { isDisplayed, openMenu } = useMenu();
	const { isDisplayed: isZoneDisplayed, openPage: openZone } = useZoneSearchStore();

	return (
		<>
			{isDisplayed && <MenuMobile />}
			{/**isZoneDisplayed && <ZoneSearch /> */}
			<nav className="bottomshadow w-full border-[0.5px] border-gray-300 rounded-full py-2 px-3">
				<div className="w-full flex flex-row items-center gap-3">
					<Search />
					<div className="flex flex-col w-full" onClick={openZone}>
						<p className="text-blacks text-sm font-semibold">Ou cherchez vous ? </p>
						<p className="text-gray-400 text-xs ">Rechercher un bien en Côte d&apos;ivoire</p>
					</div>

					<button className="rounded-full border-[0.5px] border-gray-300 p-2" onClick={openMenu}>
						<AlignJustify size={15} />
					</button>
				</div>
			</nav>
		</>
	);
};

export default NavBar;
