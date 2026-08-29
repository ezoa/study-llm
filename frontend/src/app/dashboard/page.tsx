"use client";

import { LayoutDashboard } from "lucide-react";

export default function MesProprietePage() {
	return (
		<main className="w-full min-h-screen">
			<section className="px-3 py-5">
				<div className="w-full flex flex-row gap-3 items-center">
					<LayoutDashboard size={18} onClick={() => {}} />
					<h3 className="text-xl">Tableau de bord</h3>
				</div>
			</section>

			{/* Mobile */}
		</main>
	);
}
