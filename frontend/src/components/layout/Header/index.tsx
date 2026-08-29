"use client";
import { BedDouble, House, MapPinHouse, Warehouse } from "lucide-react";
import { SVGProps, useState } from "react";
import FullNavBar from "../Navbar/full-mavbar";
import { cn } from "@/lib/utils";
import "./index.css";
import SearchBar from "@/components/ui/SearchBar";
interface HeaderProps {
	onChange: (idType: string) => void;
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
const Header: React.FC<HeaderProps> = ({ onChange }) => {
	const [active, setActive] = useState<number>(-1);

	const activate = (index: number, id: string) => {
		setActive(index);
		onChange(id);
	};
	return (
		<section>
			<FullNavBar />

			<div className="bg-image grid place-items-center ">
				<section className="px-3 sm:p-0 flex flex-col md:min-w-5xl mx-auto">
					<h1 className="text-4xl text-white po-sserif font-[200]">
						Retrouver des <br /> milliers de propriétés <br /> en Côte d'ivoire
					</h1>
					<div className="flex mb-3 max-w-xs sm:max-w-full">
						<section className="grid grid-cols-2 sm:flex sm:flex-row sm:flex-wrap md:flex-nowrap mt-5 py-0 px-3 gap-2 rounded-xl  sm:bg-white/75 ">
							<div
								onClick={() => activate(-1, "")}
								className={cn(
									"col-span-2 cursor-pointer flex flex-row gap-1.5 w-[120px] sm:w-[80px] items-center sm:px-3 sm:py-2 px-1 py-0.5  rounded hover:bg-[var(--primary-color)] hover:text-white ",
									active == -1 ? "sm:bg-[var(--primary-color)] text-white " : "sm:bg-transparent sm:text-black"
								)}>
								<span className="text-sm  font-semibold">Tout</span>
								<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
									<path fill="currentColor" fillRule="evenodd" d="M4 4h5v5H4zm-2 7V2h9v9zm2 4h5v5H4zm-2 7v-9h9v9zM20 4h-5v5h5zm-7-2v9h9V2zm2 13h5v5h-5zm-2 7v-9h9v9z" />
								</svg>
							</div>
							<div
								onClick={() => activate(0, "67f240af5748f30ad986c560")}
								className={cn(
									"cursor-pointer flex flex-row gap-1.5 w-[120px] sm:w-[120px] items-center sm:px-3 sm:py-2 px-1 py-0.5  rounded hover:bg-[var(--primary-color)] hover:text-white ",
									active == 0 ? "sm:bg-[var(--primary-color)] text-white " : "sm:bg-transparent sm:text-black"
								)}>
								<span className="text-sm  font-semibold">Résidence</span>
								<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 512 512">
									<path
										fill="none"
										stroke="currentColor"
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth="24"
										d="M384 240H96V136a40.12 40.12 0 0 1 40-40h240a40.12 40.12 0 0 1 40 40v104ZM48 416V304a64.19 64.19 0 0 1 64-64h288a64.19 64.19 0 0 1 64 64v112"
									/>
									<path
										fill="none"
										stroke="currentColor"
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth="32"
										d="M48 416v-8a24.07 24.07 0 0 1 24-24h368a24.07 24.07 0 0 1 24 24v8M112 240v-16a32.09 32.09 0 0 1 32-32h80a32.09 32.09 0 0 1 32 32v16m0 0v-16a32.09 32.09 0 0 1 32-32h80a32.09 32.09 0 0 1 32 32v16"
									/>
								</svg>
							</div>

							<div
								onClick={() => activate(1, "67f240cf5748f30ad986c563")}
								className={cn(
									"cursor-pointer flex flex-row gap-2 w-[120px] sm:w-[120px] items-center sm:px-3 sm:py-2 px-1 py-0.5  rounded hover:bg-[var(--primary-color)] hover:text-white ",
									active == 1 ? "sm:bg-[var(--primary-color)] text-white " : "sm:bg-transparent sm:text-black"
								)}>
								<span className="text-sm  font-semibold">Locations</span>
								<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
									<g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" color="currentColor">
										<path d="M13 2L2 7m10-4v19H7c-1.886 0-2.828 0-3.414-.586S3 19.886 3 18V7m9 0l10 5" />
										<path d="M10 22h7c1.886 0 2.828 0 3.414-.586S21 19.885 21 18v-6.5M18 10V7M7 11h1m-1 4h1m8-1h1m-.5 8v-4" />
									</g>
								</svg>
							</div>

							<div
								onClick={() => activate(2, "67f240dc5748f30ad986c566")}
								className={cn(
									"cursor-pointer flex flex-row gap-2 w-[120px] sm:w-[110px] items-center sm:px-3 sm:py-2 px-1 py-0.5  rounded hover:bg-[var(--primary-color)] hover:text-white ",
									active == 2 ? "sm:bg-[var(--primary-color)] text-white " : "sm:bg-transparent sm:text-black"
								)}>
								<span className="text-sm  font-semibold whitespace-nowrap">En vente</span>
								<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
									<path
										fill="currentColor"
										fillRule="evenodd"
										d="M14.948 1.25h2.104c.899 0 1.648 0 2.242.08c.628.084 1.195.27 1.65.725c.456.456.642 1.023.726 1.65c.08.595.08 1.345.08 2.243V21.25H22a.75.75 0 0 1 0 1.5H2a.75.75 0 0 1 0-1.5h.25V8.948c0-.898 0-1.648.08-2.242c.084-.628.27-1.195.725-1.65c.456-.456 1.023-.642 1.65-.726c.595-.08 1.345-.08 2.243-.08h3.33c.051-.874.213-1.63.777-2.195c.456-.455 1.023-.64 1.65-.725c.595-.08 1.345-.08 2.243-.08m-3.941 4.5H7c-.964 0-1.612.002-2.095.067c-.461.062-.659.169-.789.3s-.237.327-.3.788C3.753 7.388 3.75 8.036 3.75 9v12.25h4.5V19a.75.75 0 0 1 1.5 0v2.25h4.5V9c0-.964-.002-1.612-.066-2.095c-.063-.461-.17-.659-.3-.789s-.328-.237-.79-.3c-.481-.064-1.127-.066-2.087-.066m4.743 15.5V8.948c0-.898 0-1.648-.08-2.242c-.084-.628-.27-1.195-.726-1.65c-.455-.456-1.022-.642-1.65-.726c-.425-.057-.93-.074-1.51-.078c.05-.7.16-.963.332-1.136c.13-.13.328-.237.79-.3c.482-.064 1.13-.066 2.094-.066h2c.964 0 1.612.002 2.095.067c.461.062.659.169.789.3s.237.327.3.788c.064.483.066 1.131.066 2.095v15.25zM5.25 8A.75.75 0 0 1 6 7.25h6a.75.75 0 0 1 0 1.5H6A.75.75 0 0 1 5.25 8m0 3a.75.75 0 0 1 .75-.75h6a.75.75 0 0 1 0 1.5H6a.75.75 0 0 1-.75-.75m0 3a.75.75 0 0 1 .75-.75h6a.75.75 0 0 1 0 1.5H6a.75.75 0 0 1-.75-.75"
										clipRule="evenodd"
									/>
								</svg>
							</div>

							<div
								onClick={() => activate(3, "67f2410b5748f30ad986c569")}
								className={cn(
									"cursor-pointer flex flex-row gap-2 w-[120px] sm:w-[135px] items-center sm:px-3 sm:py-2 px-1 py-0.5  rounded hover:bg-[var(--primary-color)] hover:text-white ",
									active == 3 ? "sm:bg-[var(--primary-color)] text-white " : "sm:bg-transparent sm:text-black"
								)}>
								<span className="text-sm font-semibold ml-1">Commerces</span>
								<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
									<g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
										<path d="m19 8.71l-5.333-4.148a2.666 2.666 0 0 0-3.274 0L5.059 8.71a2.67 2.67 0 0 0-1.029 2.105v7.2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.2c0-.823-.38-1.6-1.03-2.105" />
										<path d="M16 15c-2.21 1.333-5.792 1.333-8 0" />
									</g>
								</svg>
							</div>
							<div
								onClick={() => activate(4, "67f241155748f30ad986c56c")}
								className={cn(
									"cursor-pointer flex flex-row gap-2 w-[120px] sm:w-[120px] items-center sm:px-3 sm:py-2 px-1 py-0.5  rounded hover:bg-[var(--primary-color)] hover:text-white ",
									active == 4 ? "sm:bg-[var(--primary-color)] text-white " : "sm:bg-transparent sm:text-black"
								)}>
								<span className="text-sm  font-semibold">Bureaux</span>
								<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
									<path
										fill="none"
										stroke="currentColor"
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth="1.5"
										d="M14 22V8c0-2.828 0-4.243-.879-5.121C12.243 2 10.828 2 8 2s-4.243 0-5.121.879C2 3.757 2 5.172 2 8v8c0 2.828 0 4.243.879 5.121C3.757 22 5.172 22 8 22zM6.5 11h-1m5 0h-1m-3-4h-1m1 8h-1m5-8h-1m1 8h-1m9 0h-1m1-4h-1m.5-3h-4v14h4c1.886 0 2.828 0 3.414-.586S22 19.886 22 18v-6c0-1.886 0-2.828-.586-3.414S19.886 8 18 8"
										color="currentColor"
									/>
								</svg>
							</div>

							<div
								onClick={() => activate(5, "67f2411f5748f30ad986c56f")}
								className={cn(
									"cursor-pointer flex flex-row gap-2 w-[120px] sm:w-[110px] items-center sm:px-3 sm:py-2 px-1 py-0.5 rounded hover:bg-[var(--primary-color)] hover:text-white ",
									active == 5 ? "sm:bg-[var(--primary-color)] text-white " : "sm:bg-transparent sm:text-black"
								)}>
								<span className="text-sm  font-semibold">Terrains</span>
								<MapPinHouse className="h-[18px]  font-bold" />
							</div>
						</section>
					</div>
					<div className="">
						
						<SearchBar />
					</div>
				</section>
			</div>
		</section>
	);
};

export default Header;
