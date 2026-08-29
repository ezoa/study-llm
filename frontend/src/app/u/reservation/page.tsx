'use client';

import { ArrowLeft } from "lucide-react";
import { useReservationTable } from "./hooks/useReservationTable";
import TableSkeleton from "@/components/ui/TableSkeleton";
import { renderTable, rendertableFooter, renderTableHeader } from "@/lib/table.utils";

export default function MesReservationsPage() {
	const { columns, loading, table } = useReservationTable();
	return (
		<main className="w-full min-h-screen">
			<section className="py-5">
				<div className="w-full flex flex-row gap-3 items-center">
					<h3 className="text-xl">Mes reservations</h3>
				</div>
				<p>Gerer vos reservations </p>
			</section>

			<section className="w-full flex gap-3 my-5">
				<p className="text-base border-b-2 ">En cours </p>
				<p className="text-base border-b-2 ">Archivres</p>
			</section>

			{/* Mobile */}
			<section className="">
				{!loading && (
					<section className="w-full">
						
						{renderTable(table, columns)}
						{rendertableFooter(table)}
					</section>
				)}

				{loading && <TableSkeleton />}
			</section>
		</main>
	);
}
