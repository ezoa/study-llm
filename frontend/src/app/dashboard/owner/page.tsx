"use client";

import { ArrowLeft } from "lucide-react";
import { useOwnerTable } from "./hooks/useOwnerTable";
import TableSkeleton from "@/components/ui/TableSkeleton";
import { renderTable, renderDynamicTableFooter, renderTableHeader } from "@/lib/table.utils";

export default function DashboardOwnerPage() {
	const { columns, loading, table, openAction, fetchLess, fetchMore, currentPage, totalPage } = useOwnerTable();
	return (
		<main className="w-full min-h-screen">
			<section className="px-3 py-5">
				<div className="w-full flex flex-row gap-3 items-center">
					<ArrowLeft size={18} onClick={() => {}} />
					<h3 className="text-xl">Proprietaires</h3>
				</div>
				<p className="pl-3">Gerer les agents, propriétaires de bien </p>
			</section>

			{/* Mobile */}
			<section className="p-5">
				<section className="w-full">
					{renderTableHeader(table, "Ajouter un proprietaire", openAction, "noms")}
					{!loading && renderTable(table, columns)}
					{loading && <TableSkeleton />}
					{renderDynamicTableFooter(table, fetchLess, fetchMore, currentPage, totalPage)}
				</section>
			</section>
		</main>
	);
}
