"use client";

import { ArrowLeft } from "lucide-react";
import { useReservationTable } from "./hooks/useReservationTable";
import TableSkeleton from "@/components/ui/TableSkeleton";
import { renderTable, renderDynamicTableFooter, renderTableHeaderSimple } from "@/lib/table.utils";
import { useRouter } from "next/navigation";

export default function DashboardReservationPage() {
	const { columns, loading, table, openAction, fetchLess, fetchMore, currentPage, totalPage } = useReservationTable();
	const router = useRouter();
	
	return (
		<main className="w-full min-h-screen">
			<section className="px-3 py-5">
				<div className="w-full flex flex-row gap-3 items-center">
					<ArrowLeft size={18} onClick={() => router.back()} className="cursor-pointer" />
					<h3 className="text-xl">Réservations</h3>
				</div>
				<p className="pl-3">Gérer les réservations de vos propriétés</p>
			</section>
			<section className="p-5">
				<section className="w-full">
					{renderTableHeaderSimple(table, "debut")}
					{!loading && renderTable(table, columns)}
					{loading && <TableSkeleton />}
					{renderDynamicTableFooter(table, fetchLess, fetchMore, currentPage, totalPage)}
				</section>
			</section>
		</main>
	);
}
