"use client";

import { DeleteDefaultdialog } from "@/components/ui/modals/delete-modal";
import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import {
	ColumnFiltersState,
	getCoreRowModel,
	getFilteredRowModel,
	getPaginationRowModel,
	getSortedRowModel,
	SortingState,
	useReactTable,
	VisibilityState,
} from "@tanstack/react-table";
import { useEffect, useRef, useState } from "react";
import { columns } from "../components/columns";
import { ClientForm } from "../components/form";
import { ReservationDto, IReservationSearchDto } from "@/types/reservation";
import { toast } from "sonner";
import { deleteResrevation, listReservations } from "@/service/reservation.service";

export const useReservationTable = () => {
	// states
	const hasFetched = useRef(false);
	const [data, setData] = useState<ReservationDto[]>([]);
	const [hasError, setHasError] = useState<boolean>(false);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [totalPage, setTotalPage] = useState<number>(1);
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState<boolean>(true);

	// injections
	const [sorting, setSorting] = useState<SortingState>([]);
	const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
	const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
	const [rowSelection, setRowSelection] = useState({});

	const { showModal } = useDefaultModalStore();

	const openAction = () => {
		showModal(ClientForm, {
			title: "Ajouter une réservation",
			shouldReload: async () => {
				console.log("Reload Confirmed");
				hasFetched.current = false;
				await fetchReservations();
			},
		});
	};

	const updateAction = (data: ReservationDto) => {
		showModal(ClientForm, {
			title: "Modifier une réservation",
			data: data,
			shouldReload: async () => {
				console.log("Reload Confirmed");
				hasFetched.current = false;
				await fetchReservations();
			},
		});
	};

	const deleteAction = (data: ReservationDto) => {
		showModal(DeleteDefaultdialog, {
			title: "Supprimer une réservation",
			message: `Voulez vous supprimer la réservation de ${data.userInfo?.firstName} ? `,
			onDelete: () => {
				console.log("Deletion Confirmed");
				deleteReservation(data.id);
			},
		});
	};

	const tableColums = columns({
		updateAction,
		deleteAction,
	});

	const table = useReactTable({
		data,
		columns: tableColums,
		onSortingChange: setSorting,
		onColumnFiltersChange: setColumnFilters,
		getCoreRowModel: getCoreRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
		getSortedRowModel: getSortedRowModel(),
		getFilteredRowModel: getFilteredRowModel(),
		onColumnVisibilityChange: setColumnVisibility,
		onRowSelectionChange: setRowSelection,
		state: {
			sorting,
			columnFilters,
			columnVisibility,
			rowSelection,
		},
	});

	const fetchMore = async () => {
		console.log(currentPage, totalPage);
		if (currentPage >= totalPage) return;
		hasFetched.current = false;
		await fetchReservations(currentPage + 1);
	};

	const fetchLess = async () => {
		console.log(currentPage, totalPage);
		if (currentPage == 1) return;
		hasFetched.current = false;
		await fetchReservations(currentPage - 1);
	};

	const fetchReservations = async (page: number = 1) => {
		if (hasFetched.current) return null;
		hasFetched.current = true;
		setLoading(true);

		const filters: IReservationSearchDto = {
			limit: 20,
			page: page,
		};
		const response = await listReservations(filters);
		console.log("response from api ::", response.data);
		if (response.hasError) {
			setHasError(true);
			setError(response.error as string);
			setData([]);
			toast.warning(response.error || "Erreur inconnue, veuillez réessayer plus tard", { position: "top-right" });
		} else {
			setCurrentPage(response.data?.page as number);
			setTotalPage(response.data?.totalPages as number);
			setData(response.data?.data as ReservationDto[]);
			setHasError(false);
		}
		setLoading(false);
	};

	const deleteReservation = async (id: string) => {
		setLoading(true);
		const response = await deleteResrevation(id);
		console.log("Response from API:", response.data);
		if (response.hasError) {
			toast.warning(response.error || "Erreur inconnue, veuillez réessayer plus tard", { position: "top-right" });
		} else {
			toast.success("Réservation supprimée avec succès", { position: "top-right" });
			hasFetched.current = false;
			await fetchReservations();
		}
		setLoading(false);
	};

	useEffect(() => {
		fetchReservations(currentPage);
	}, []);
	
	return { loading, columns: tableColums, table, openAction, fetchLess, fetchMore, currentPage, totalPage };
};
