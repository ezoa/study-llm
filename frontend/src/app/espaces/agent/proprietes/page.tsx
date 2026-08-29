"use client";

import { ArrowLeft } from "lucide-react";
import { usePropertiesAgentTable } from "@/hooks/property/usePropertiesAgentTable";
import TableSkeleton from "@/components/ui/TableSkeleton";
import { renderDynamicTableFooter, renderTable, renderTableHeader } from "@/lib/table.utils";
import { useRouter } from "next/navigation";
import { APP_ROUTES } from "@/routes/app.routes";

export default function MesProprietePage() {
	const { columns, loading, table, openAction, fetchLess, fetchMore, currentPage, totalPage } = usePropertiesAgentTable();
	const router = useRouter();
	
	const handleAddProperty = () => {
		router.push(APP_ROUTES.AGENT_PROPRIETES_NEW);
	};
	
	return (
		<main className="w-full">
			<section className="px-3 py-5">
				<div className="w-full flex flex-row gap-3 items-center">
					<ArrowLeft size={18} onClick={() => router.back()} className="cursor-pointer" />
					<h3 className="text-xl">Mes Propriétés</h3>
				</div>
				<p className="pl-3">Gérer la visibilité de vos propriétés</p>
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
