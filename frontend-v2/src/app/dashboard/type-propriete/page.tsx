"use client";

import { ArrowLeft } from "lucide-react";
import TableSkeleton from "@/components/ui/TableSkeleton";
import { renderTable, rendertableFooter, renderTableHeader } from "@/lib/table.utils";
import { usePropertyTypeTable } from "./hooks/usePropertyTypeTable";

export default function DashboardPropertyType() {
	const { columns, loading, table, openAction } = usePropertyTypeTable();
	return (
		<main className="w-full">
			<section className="px-3 py-5">
				<div className="w-full flex flex-row gap-3 items-center">
					<ArrowLeft size={18} onClick={() => {}} />
					<h3 className="text-xl">Types de propriété</h3>
				</div>
				<p className="pl-5">Gerer les types de propriété de la plateforme </p>
			</section>

			{/* Mobile */}
			<section className="p-5">
				{!loading && (
					<section className="w-full">
						{renderTableHeader(table, "Ajouter un type", openAction ,  "title")}
						{renderTable(table, columns)}
						{rendertableFooter(table)}
					</section>
				)}

				{loading && <TableSkeleton />}
			</section>
		</main>
	);
}
