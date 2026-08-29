"use client";

import { Search, AlignJustify } from "lucide-react";
import useZoneSearchStore from "@/store/useZoneSearch";
import { useZoneSearch } from "@/hooks/useZoneSearch";
import { LieuListe } from "@/components/layout/ZoneSearch/component";
import { LoadingWrapper } from "../LoadingWrapper";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { IPropertySearchDto } from "@/types/property";
import { toBase64Unicode } from "@/lib/utils";
import { ROUTER } from "@/lib/router";

interface SearchBarProps {}

const SearchBar: React.FC<SearchBarProps> = () => {
	const router = useRouter();
	const inputRef = useRef<HTMLInputElement | null>(null);
	const navRef = useRef<HTMLElement | null>(null);
	const { isDisplayed, openPage, closePage } = useZoneSearchStore();
	const { handleInputChange, hasError, lieux, loading, selectedLieu } = useZoneSearch();

	useEffect(() => {
		function handleClickOutside(event: MouseEvent) {
			console.log("Clicked outside of event : ", event);

			if (navRef.current && !navRef.current.contains(event.target as Node)) {
				closePage();
			}
		}
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, [isDisplayed]);

	useEffect(() => {
		if (isDisplayed && inputRef.current) {
			inputRef.current.focus();
		}
	}, [isDisplayed]);

	const goToSearch = () => {
		if (!selectedLieu) {
			return;
		}
		const dataToSend: IPropertySearchDto = {
			city: selectedLieu.display_name,
			page: 0,
			limit: 20
		};
		// convertir en Base 64 et envoyer dans l'url, echapper les accents
		const base64Data = toBase64Unicode(JSON.stringify(dataToSend));
		router.push(ROUTER.HOUSE_SEARCH(base64Data));
	};

	return (
		<>
		
			<nav ref={navRef} className="bottomshadow w-full rounded-xl py-2 px-3 flex flex-col relative ">
				<div className="w-full flex flex-row items-center gap-3">
					<Search />
					<div
						className="flex flex-col w-full"
						onClick={() => {
							openPage();
						}}>
						{isDisplayed && <input type="text" ref={inputRef} className="w-full outline-none" placeholder="Saisissez au moins 3 caracteres" onChange={handleInputChange} />}
						{!isDisplayed && !selectedLieu && (
							<>
								<p className="text-blacks text-sm font-semibold">Ou cherchez vous ? </p>
								<p className="text-gray-400 text-xs ">Rechercher un bien en Côte d&apos;ivoire</p>
							</>
						)}
						{!isDisplayed && selectedLieu && (
							<>
								<p className="text-blacks text-sm font-semibold">{selectedLieu.display_name} </p>
								<p className="text-gray-400 text-xs ">{selectedLieu.name}</p>
							</>
						)}
					</div>

					<button onClick={goToSearch} className="cursor-pointer rounded-lg p-2 px-3 bg-black text-white font-semibold po-sserif">
						rechercher
					</button>
				</div>

				{isDisplayed && (
					<section className="max-h-[300px] overflow-y-auto min-w-[250px] bg-white p-3">
						<LoadingWrapper hasError={hasError} loading={loading}>
							<LieuListe lieux={lieux} />
						</LoadingWrapper>
					</section>
				)}
			</nav>
		</>
	);
};

export default SearchBar;
