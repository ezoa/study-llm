'use client';

import FooterPage from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import HouseList from "@/components/layout/HouseList";
import { ModalRenderer } from "@/components/ui/modals/modal-renderer";
import { useEffect, useState } from "react";

export default function Home() {
	
	const [typeProprieteId, setTypeProprieteId] = useState("");
	useEffect(() => {
		console.log("change in typeProprieteId : ", typeProprieteId);
		
	} , [typeProprieteId])
	return (
		<main className="w-full min-h-screen p-0 pb-20 flex flex-col gap-3 font-[family-name:var(--font-geist-sans)]">
			<Header onChange={setTypeProprieteId} />


			<section className="mx-auto max-w-7xl flex flex-col w-full mt-10">
				<h3 className="text-2xl px-3 md:px-0 font-semibold text-[var(--primary-color)] mb-5">Résidences disponibles</h3>
				<HouseList typeProprieteId={typeProprieteId} />
			</section>
			
			<FooterPage />
			<ModalRenderer zindex={99999} />
		</main>
	);
}
