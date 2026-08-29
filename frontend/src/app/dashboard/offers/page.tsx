"use client";

import { ArrowLeft } from "lucide-react";
import TableSkeleton from "@/components/ui/TableSkeleton";
import { renderTable, rendertableFooter, renderTableHeader } from "@/lib/table.utils";
import { useOfferTable } from "./hooks/useOfferTable";

export default function DashboardOffer() {
	const { columns, loading, table, openAction } = useOfferTable();
	return (
		<main className="w-full">
			<section className="px-3 py-5">
				<div className="w-full flex flex-row gap-3 items-center">
					<ArrowLeft size={18} onClick={() => {}} />
					<h3 className="text-xl">Offres</h3>
				</div>
				<p className="pl-5">Gerer les offres aux propriétaires </p>
			</section>

			{/* Mobile */}
			<section className="p-5">
				{!loading && (
					<section className="w-full">
						{renderTableHeader(table, "Ajouter une offre", openAction ,  "title")}
						{renderTable(table, columns)}
						{rendertableFooter(table)}
					</section>
				)}

				{loading && <TableSkeleton />}
			</section>
		</main>
	);
}
