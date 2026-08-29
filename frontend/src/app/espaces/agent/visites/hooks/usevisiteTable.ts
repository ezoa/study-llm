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
import { VisiteForm } from "../components/form";
import { toast } from "sonner";
import { IVisiteSearchDto , VisiteDto} from "@/types/visite";
import { deleteVisite, listVisites } from "@/service/visit.service";

export const usevisiteTable = () => {
	// states
	const hasFetched = useRef(false);
	const [data, setData] = useState<VisiteDto[]>([]);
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
		showModal(VisiteForm, {
			title: "Ajouter une visite",
			shouldReload: async () => {
				console.log("Reload Confirmed");
				hasFetched.current = false;
				await fetchVisites();
			},
		});
	};

	const updateAction = (data: VisiteDto) => {
		showModal(VisiteForm, {
			title: "Modifier une visite",
			data: data,
			shouldReload: async () => {
				console.log("Reload Confirmed");
				hasFetched.current = false;
				await fetchVisites();
			},
		});
	};

	const deleteAction = (data: VisiteDto) => {
		showModal(DeleteDefaultdialog, {
			title: "Supprimer une visite",
			message: `Voulez vous supprimer la visite du ${new Date(data.wishDate).toLocaleDateString()} ? `,
			onDelete: () => {
				console.log("Deletion Confirmed");
				deleteVisites(data.id);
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
		await fetchVisites(currentPage + 1);
	};

	const fetchLess = async () => {
		console.log(currentPage, totalPage);
		if (currentPage == 1) return;
		hasFetched.current = false;
		await fetchVisites(currentPage - 1);
	};

	const fetchVisites = async (page: number = 1) => {
		if (hasFetched.current) return null;
		hasFetched.current = true;
		setLoading(true);

		const filters: IVisiteSearchDto = {
			limit: 20,
			page: page,
		};
		const response = await listVisites(filters);
		console.log("response from api ::", response.data);
		if (response.hasError) {
			setHasError(true);
			setError(response.error as string);
			setData([]);
			toast.warning(response.error || "Erreur inconnue, veuillez réessayer plus tard", { position: "top-right" });
		} else {
			setCurrentPage(response.data?.page as number);
			setTotalPage(response.data?.totalPages as number);
			setData(response.data?.data as VisiteDto[]);
			setHasError(false);
		}
		setLoading(false);
	};

	const deleteVisites = async (id: string) => {
		setLoading(true);
		const response = await deleteVisite(id);
		console.log("Response from API:", response.data);
		if (response.hasError) {
			toast.warning(response.error || "Erreur inconnue, veuillez réessayer plus tard", { position: "top-right" });
		} else {
			toast.success("Visite supprimée avec succès", { position: "top-right" });
			hasFetched.current = false;
			await fetchVisites();
		}
		setLoading(false);
	};

	useEffect(() => {
		fetchVisites(currentPage);
	}, []);
	
	return { loading, columns: tableColums, table, openAction, fetchLess, fetchMore, currentPage, totalPage };
};
