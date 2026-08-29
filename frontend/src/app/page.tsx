"use client";

import FooterPage from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import HouseList from "@/components/layout/HouseList";
import { useEffect, useState } from "react";

export default function Home() {
	const [typeProprieteId, setTypeProprieteId] = useState("");
	useEffect(() => {
		console.log("change in typeProprieteId : ", typeProprieteId);
		
	} , [typeProprieteId])
	return (
		<main className="w-full min-h-screen p-5 sm:p-3 pb-20 flex flex-col gap-3 font-[family-name:var(--font-geist-sans)]">
			<Header onChange={setTypeProprieteId} />
			<HouseList typeProprieteId={typeProprieteId} />
			<FooterPage />
		</main>
	);
}
