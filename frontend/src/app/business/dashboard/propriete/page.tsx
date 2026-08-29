"use client";

import { ArrowLeft } from "lucide-react";
import { usePropertiesTable } from "./hooks/usePropertiesTable";
import TableSkeleton from "@/components/ui/TableSkeleton";
import { renderDynamicTableFooter, renderTable, renderTableHeader } from "@/lib/table.utils";
import { useRouter } from "next/navigation";

export default function MesProprietePage() {
	const { columns, loading, table, openAction, fetchLess, fetchMore, currentPage, totalPage } = usePropertiesTable();
	const router = useRouter();
	const handleAddProperty = () => {
		router.push("/dashboard/propriete/new");
	};
	return (
		<main className="w-full">
			<section className="px-3 py-5">
				<div className="w-full flex flex-row gap-3 items-center">
					<ArrowLeft size={18} onClick={() => {}} />
					<h3 className="text-xl">Propriétés</h3>
				</div>
				<p className="pl-3">Gerer la visibilité des propriétés </p>
			</section>

			<section className="p-5">
				<section className="w-full">
					{renderTableHeader(table, "Ajouter une propriété", handleAddProperty, "title")}
					{!loading && renderTable(table, columns)}
					{loading && <TableSkeleton />}
					{renderDynamicTableFooter(table, fetchLess, fetchMore, currentPage, totalPage)}
				</section>

			</section>
		</main>
	);
}
