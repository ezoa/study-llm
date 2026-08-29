"use client";

import { ArrowLeft } from "lucide-react";
import { usePropertiesTable } from "./hooks/usePropertiesTable";
import TableSkeleton from "@/components/ui/TableSkeleton";
import { renderTable, rendertableFooter, renderTableHeader } from "@/lib/table.utils";

export default function MesProprietePage() {
	const { columns, loading, table } = usePropertiesTable();
	return (
		<main className="w-full min-h-screen">
			<section className="px-3 py-5">
				<div className="w-full flex flex-row gap-3 items-center">
					<ArrowLeft size={18} onClick={() => {}} />
					<h3 className="text-xl">Administrateurs</h3>
				</div>
				<p className="pl-3">Gerer les administrateurs de la plateforme </p>
			</section>

			{/* Mobile */}
			<section className="">
				{!loading && (
					<section className="w-full">
						{renderTableHeader(table)}
						{renderTable(table, columns)}
						{rendertableFooter(table)}
					</section>
				)}

				{loading && <TableSkeleton />}
			</section>
		</main>
	);
}
