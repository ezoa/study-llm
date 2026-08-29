"use client";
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
import { PropertyForm } from "../components/form";
import { Property } from "@/types/property";
import { DeleteDefaultdialog } from "@/components/ui/modals/delete-modal";
import { toast } from "sonner";
import { searchProperties , deleteProperty} from "@/service/house.service";

export const usePropertiesTable = () => {
	// states
	const hasFetched = useRef(false);
	const [data, setData] = useState<Property[]>([]);
	const [loading, setLoading] = useState<boolean>(true);

	// injections
	const [sorting, setSorting] = useState<SortingState>([]);
	const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
	const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
	const [rowSelection, setRowSelection] = useState({});

	const { showModal } = useDefaultModalStore();
	// Forms actions

	const openAction = () => {
		showModal(PropertyForm, {
			title: "Ajouter une propriété",
			shouldReload: async () => {
				console.log("Reload Confirmed" ,);
				hasFetched.current = false
				await fetchProperties();
			},
		});
	};


	const updateAction = (data: Property) => {
		showModal(PropertyForm, {
			title: "Modifier la propriété",
			data,
			shouldReload: async () => {
				console.log("Update Confirmed");
				hasFetched.current = false
				await fetchProperties();
			},
		});
	};

	const deleteAction = (data: Property) => {
		showModal(DeleteDefaultdialog, {
			title: "Supprimer une propriété",
			message: `Voulez vous supprimer ${data.title}  ? `,
			onDelete: () => {
				console.log("Deletion Confirmed");
				deletePropertys(data.id)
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

	const fetchProperties = async () => {
		if (hasFetched.current) return null;
		hasFetched.current = true;
		setLoading(true);

		const response = await searchProperties();
		console.log("Response from API:", response.data);
		if (response.hasError) {
			// show toast
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", {position : "top-right"});
			setData([]);
		} else {
			setData(response.data as Property[]);
		}
		setLoading(false);
	};



	const deletePropertys = async (id: string) => {
		setLoading(true);
		const response = await deleteProperty(id);
		console.log("Response from API:", response.data);
		if (response.hasError) {
			// show toast
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", {position : "top-right"});
		} else {
			hasFetched.current = false
			await fetchProperties(); 
		}
		setLoading(false);
	};

	useEffect(() => {
		fetchProperties();
	}, [loading]);
	return { loading, columns: tableColums, table , openAction};
};
