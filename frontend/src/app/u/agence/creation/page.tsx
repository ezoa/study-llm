"use client";

import { ROUTER } from "@/lib/router";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";


export default function AgencyCreationPage() {
	const router = useRouter();
	return (
		<main className="w-full min-h-screen">
			<section className="px-3 py-5">
				<div className="w-full flex flex-row gap-3 items-center">
					<ArrowLeft
						size={18}
						onClick={() => {
							router.push(ROUTER.USER_AGENCY);
						}}
					/>
					<h3 className="text-xl">Création de votre agence</h3>
				</div>
				<p className="pl-3">Remplissez le formulaire pour ajouter votre agence sur le site </p>
			</section>
		</main>
	);
}
