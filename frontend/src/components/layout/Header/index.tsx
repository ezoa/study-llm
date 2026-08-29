'use client';
import { BedDouble, House, MapPinHouse, Warehouse } from "lucide-react";
import { SVGProps, useState } from "react";
import FullNavBar from "../Navbar/full-mavbar";
import { cn } from "@/lib/utils";

interface HeaderProps {
	onChange: (idType : string) => void
}

export function FluentKeyMultiple20Regular(props: SVGProps<SVGSVGElement>) {
	return (
		<svg xmlns="http://www.w3.org/2000/svg" width="30px" height="30px" viewBox="0 0 20 20" {...props}>
			<path
				fill="currentColor"
				d="M10.32 2.013A4 4 0 0 0 6.162 7.13l-3.987 3.986a.6.6 0 0 0-.176.424v2.86a.6.6 0 0 0 .6.6h2.8a.6.6 0 0 0 .6-.6V13h1.9a.6.6 0 0 0 .6-.6v-1.693l.735-.735a5.5 5.5 0 0 1-.569-.846l-.99.991a.6.6 0 0 0-.176.424V12H5.6a.6.6 0 0 0-.6.6V14H3v-2.293l4.32-4.32l-.118-.303a3 3 0 0 1 1.96-3.965c.33-.423.72-.796 1.157-1.106M13.5 6.25a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5M9 6.5a4.5 4.5 0 1 1 7 3.742v2.05l.783.784a.6.6 0 0 1 0 .848L15.707 15l1.068 1.067a.6.6 0 0 1-.05.893l-2.35 1.88a.6.6 0 0 1-.75 0l-2.4-1.92a.6.6 0 0 1-.225-.468v-6.21A4.5 4.5 0 0 1 9 6.5M13.5 3a3.5 3.5 0 0 0-1.75 6.532a.5.5 0 0 1 .25.433v6.295l2 1.6l1.751-1.401l-1.034-1.035a.6.6 0 0 1 0-.848l1.076-1.076l-.617-.617a.6.6 0 0 1-.176-.424V9.965a.5.5 0 0 1 .25-.433A3.5 3.5 0 0 0 13.5 3"></path>
		</svg>
	);
}

export function PhBuildingOfficeBold(props: SVGProps<SVGSVGElement>) {
	return (
		<svg xmlns="http://www.w3.org/2000/svg" width="30px" height="30px" viewBox="0 0 256 256" {...props}>
			<path
				fill="currentColor"
				d="M244 204h-12V99.3a12 12 0 0 0-4-23.3h-40V51.3a12 12 0 0 0-4-23.3H40a12 12 0 0 0-4 23.3V204H24a12 12 0 0 0 0 24h220a12 12 0 0 0 0-24m-36-104v104h-20V100ZM60 52h104v152h-16v-44a12 12 0 0 0-12-12H88a12 12 0 0 0-12 12v44H60Zm64 152h-24v-32h24ZM72 80a12 12 0 0 1 12-12h8a12 12 0 0 1 0 24h-8a12 12 0 0 1-12-12m48 0a12 12 0 0 1 12-12h8a12 12 0 0 1 0 24h-8a12 12 0 0 1-12-12m-48 40a12 12 0 0 1 12-12h8a12 12 0 0 1 0 24h-8a12 12 0 0 1-12-12m48 0a12 12 0 0 1 12-12h8a12 12 0 0 1 0 24h-8a12 12 0 0 1-12-12"></path>
		</svg>
	);
}
const Header: React.FC<HeaderProps> = ({onChange}) => {

	const  [active, setActive] = useState<number>(0)

	const activate = (index: number, id:string) => {
		setActive(index)
		onChange(id)
	}
	return (
		<section>
			<FullNavBar />

			<div className="w-full h-[2px] bg-gray-200 mt-4 hidden sm:flex"></div>

			<section className="w-full mt-4 flex flex-row gap-4 items-start md:justify-center border-b overflow-x-scroll sm:overflow-hidden">
				<div onClick={()=> activate(0, "67f240af5748f30ad986c560")} className={cn("cursor-pointer flex flex-col w-[100px] items-center pb-3  border-b-2 hover:border-slate-400 ", active == 0 ? "border-black " : "border-transparent" )}>
					<BedDouble className="h-[24px] text-gray-500 font-bold" />
					<span className="text-xs">Résidence</span>
				</div>

				<div onClick={()=> activate(1, "67f240cf5748f30ad986c563")}  className={cn("cursor-pointer flex flex-col w-[100px] items-center pb-3  border-b-2 hover:border-slate-400 ", active == 1 ? "border-black " : "border-transparent" )}>
					<House className="h-[24px] text-gray-500 font-bold" />
					<span className="text-xs">Locations</span>
				</div>

				<div onClick={()=> activate(2, "67f240dc5748f30ad986c566")}  className={cn("cursor-pointer flex flex-col w-[100px] items-center pb-3  border-b-2 hover:border-slate-400 ", active == 2 ? "border-black " : "border-transparent" )}>
					<FluentKeyMultiple20Regular className="h-[24px] text-gray-500 font-bold" />
					<span className="text-xs whitespace-nowrap">En vente</span>
				</div>

				<div onClick={()=> activate(3, "67f2410b5748f30ad986c569")}  className={cn("cursor-pointer flex flex-col w-[100px] items-center pb-3  border-b-2 hover:border-slate-400 ", active == 3 ? "border-black " : "border-transparent" )}>
					<Warehouse className="h-[24px] text-gray-500 font-bold" />
					<span className="text-xs">Commerces</span>
				</div>
				<div onClick={()=> activate(4, "67f241155748f30ad986c56c")}  className={cn("cursor-pointer flex flex-col w-[100px] items-center pb-3  border-b-2 hover:border-slate-400 ", active == 4 ? "border-black " : "border-transparent" )}>
					<PhBuildingOfficeBold className="h-[24px] text-gray-500 font-bold" />
					<span className="text-xs">Bureaux</span>
				</div>

				<div onClick={()=> activate(5, "67f2411f5748f30ad986c56f")}  className={cn("cursor-pointer flex flex-col w-[100px] items-center pb-3  border-b-2 hover:border-slate-400 ", active == 5 ? "border-black " : "border-transparent" )}>
					<MapPinHouse className="h-[24px] text-gray-500 font-bold" />
					<span className="text-xs">Terrains</span>
				</div>
			</section>
		</section>
	);
};

export default Header;
