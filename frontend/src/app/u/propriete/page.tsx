"use client";

import { ArrowLeft } from "lucide-react";
import { usePropertiesTable } from "./hooks/usePropertiesTable";
import TableSkeleton from "@/components/ui/TableSkeleton";
import { renderTable, renderDynamicTableFooter, renderTableHeader } from "@/lib/table.utils";

export default function MesProprietePage() {
	const { columns, loading, table, openAction, fetchLess, fetchMore, currentPage, totalPage } = usePropertiesTable();
	return (
		<main className="w-full min-h-screen">
			<section className="px-3 py-5">
				<div className="w-full flex flex-row gap-3 items-center">
					<ArrowLeft size={18} onClick={() => {}} />
					<h3 className="text-xl">Mes propriétés</h3>
				</div>
				<p className="pl-3">Gerer la visibilité de vos propriétés </p>
			</section>

			{/* Mobile */}
			<section className="p-5">
				<section className="w-full">
					{renderTableHeader(table, "Ajouter une propriété", openAction, "title")}
					{!loading && renderTable(table, columns)}
					{loading && <TableSkeleton />}
					{renderDynamicTableFooter(table, fetchLess, fetchMore, currentPage, totalPage)}
				</section>
			</section>
		</main>
	);
}
