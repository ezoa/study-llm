'use client';
import { columns } from "../components/columns";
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
import { CommoditeForm } from "../components/form";
import { ICommoditeDto } from "@/types/commodite";
import { DeleteDefaultdialog } from "@/components/ui/modals/delete-modal";
import { toast } from "sonner";
import { searchCommodites , deleteCommodite} from "@/service/commodite.service";

export const useCommoditeTable = () => {
	// states
	const hasFetched = useRef(false);
	const [data, setData] = useState<ICommoditeDto[]>([]);
	const [loading, setLoading] = useState<boolean>(true);

	// injections
	const [sorting, setSorting] = useState<SortingState>([]);
	const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
	const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
	const [rowSelection, setRowSelection] = useState({});

	const { showModal } = useDefaultModalStore();
	// Forms actions

	const openAction = () => {
		showModal(CommoditeForm, {
			title: "Ajouter une commodité",
			shouldReload: async () => {
				console.log("Reload Confirmed" ,);
				hasFetched.current = false
				await fetchCommodites();
			},
		});
	};


	const updateAction = (data: ICommoditeDto) => {
		showModal(CommoditeForm, {
			title: "Modifier une commodité",
			data,
			shouldReload: async () => {
				console.log("Update Confirmed");
				hasFetched.current = false
				await fetchCommodites();
			},
		});
	};

	const deleteAction = (data: ICommoditeDto) => {
		showModal(DeleteDefaultdialog, {
			title: "Supprimer une commodité",
			message: `Voulez vous supprimer ${data.title}  ? `,
			onDelete: () => {
				console.log("Deletion Confirmed");
				deleteCommodites(data.id)
			},
		});
	};

	const tableColums = columns({
		updateAction,
		deleteAction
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

	const fetchCommodites = async () => {
		if (hasFetched.current) return null;
		hasFetched.current = true;
		setLoading(true);

		const response = await searchCommodites();
		console.log("Response from API:", response.data);
		if (response.hasError) {
			// show toast
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", {position : "top-right"});
			setData([]);
		} else {
			setData(response.data as ICommoditeDto[]);
		}
		setLoading(false);
	};



	const deleteCommodites = async (id: string) => {
		setLoading(true);
		const response = await deleteCommodite(id);
		console.log("Response from API:", response.data);
		if (response.hasError) {
			// show toast
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", {position : "top-right"});
		} else {
			hasFetched.current = false
			await fetchCommodites(); 
		}
		setLoading(false);
	};

	useEffect(() => {
		fetchCommodites();
	}, [loading]);
	return { loading, columns: tableColums, table , openAction};
};
