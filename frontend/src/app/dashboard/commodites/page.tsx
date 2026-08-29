'use client';

import { ArrowLeft } from "lucide-react";
import TableSkeleton from "@/components/ui/TableSkeleton";
import { renderTable, rendertableFooter, renderTableHeader } from "@/lib/table.utils";
import { useCommoditeTable } from "./hooks/useCommoditeTable";

export default function DashboardCommodite() {
	const { columns, loading, table, openAction } = useCommoditeTable();
	return (
		<main className="w-full">
			<section className="px-3 py-5">
				<div className="w-full flex flex-row gap-3 items-center">
					<ArrowLeft size={18} onClick={() => {}} />
					<h3 className="text-xl">Commodités des proprietes</h3>
				</div>
				<p className="pl-5">Ajouter ou modifier les eléments qui sont disponibles dans une proprieté </p>
			</section>

			{/* Mobile */}
			<section className="p-5">
				{!loading && (
					<section className="w-full">
						{renderTableHeader(table, "Ajouter une commodité", openAction ,  "title")}
						{renderTable(table, columns)}
						{rendertableFooter(table)}
					</section>
				)}

				{loading && <TableSkeleton />}
			</section>
		</main>
	);
}
