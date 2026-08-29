"use client";

import { Search } from "lucide-react";
import useZoneSearchStore from "@/store/useZoneSearch";
import { useZoneSearch } from "@/hooks/useZoneSearch";
import { LieuListe } from "@/components/layout/ZoneSearch/component";
import { LoadingWrapper } from "../LoadingWrapper";
import { useEffect, useRef, useState } from "react";
import './index.css';


interface SearchLieuFormProps {
	onChange : (data : string ) => void
	defaultValue: string | undefined
}

const SearchLieuForm: React.FC<SearchLieuFormProps> = ( {onChange, defaultValue}) => {
	const inputRef = useRef<HTMLInputElement | null>(null);
	const navRef = useRef<HTMLElement | null>(null);
	const [placeHolderText, setPlaceHolderText] = useState("")
	const { isDisplayed, openPage, closePage } = useZoneSearchStore();
	const { handleInputChange, hasError, lieux, loading, selectedLieu } = useZoneSearch();

	useEffect(() => {
		if (selectedLieu) {
			onChange(selectedLieu.display_name)
		}
	}, [selectedLieu])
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
		console.log("Effect-default : ", defaultValue, selectedLieu);
		
		if (defaultValue) {
			setPlaceHolderText(defaultValue);
		} else {
			setPlaceHolderText("Ville, commune , quartier");
		}
	
	}, [defaultValue,isDisplayed]);



	useEffect(() => {
		if (isDisplayed && inputRef.current) {
			inputRef.current.focus();
		}
	}, [isDisplayed]);
	return (
		<section ref={navRef}>
			<div className="w-full flex flex-row items-center gap-3 border px-3 py-3 rounded">
				<Search size={18} />
				<div className="flex flex-col w-full customtruncate" onClick={openPage}>
					{!isDisplayed && !selectedLieu && <p className="text-gray-700  ">{placeHolderText}</p>}
					{isDisplayed && <input ref={inputRef} type="text" className="w-full outline-none" placeholder="Saisissez au moins 3 caracteres" onChange={handleInputChange} />}
					{!isDisplayed && selectedLieu && (
						<>
							<p className="text-black text-sm font-semibold ">{selectedLieu.name}</p>
						</>
					)}
				</div>
			</div>

			{isDisplayed && (loading || !loading && lieux.length > 0) && (
				<section className="absolute z-[999999] shadow p-3 max-h-[300px] overflow-y-auto min-w-[250px] bg-white p-3">
					<LoadingWrapper hasError={hasError} loading={loading}>
						<LieuListe lieux={lieux} />
					</LoadingWrapper>
				</section>
			)}
		</section>
	);
};

export default SearchLieuForm;
