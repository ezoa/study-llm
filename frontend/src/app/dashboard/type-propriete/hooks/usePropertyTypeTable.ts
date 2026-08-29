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
import { PropertyTypeForm } from "../components/form";
import { IPropertyTypeDto } from "@/types/property";
import { DeleteDefaultdialog } from "@/components/ui/modals/delete-modal";
import { toast } from "sonner";
import { searchPropertyTypes , deletePropertytype} from "@/service/house.service";
import { useDialogService } from "@/store/dialog-service";

export const usePropertyTypeTable = () => {
	// states
	const hasFetched = useRef(false);
	const [data, setData] = useState<IPropertyTypeDto[]>([]);
	const [loading, setLoading] = useState<boolean>(true);

	// injections
	const [sorting, setSorting] = useState<SortingState>([]);
	const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
	const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
	const [rowSelection, setRowSelection] = useState({});

	const { openDialog } = useDialogService();
	// Forms actions

	const openAction = () => {
		openDialog(PropertyTypeForm, {
			title: "Ajouter un type de propriété",
			shouldReload: async () => {
				console.log("Reload Confirmed" ,);
				hasFetched.current = false
				await fetchPropertyTypes();
			},
		});
	};


	const updateAction = (data: IPropertyTypeDto) => {
		openDialog(PropertyTypeForm, {
			title: "Modifier le type de propriété",
			data,
			shouldReload: async () => {
				console.log("Update Confirmed");
				hasFetched.current = false
				await fetchPropertyTypes();
			},
		});
	};

	const deleteAction = (data: IPropertyTypeDto) => {
		openDialog(DeleteDefaultdialog, {
			title: "Supprimer un type de propriété",
			message: `Voulez vous supprimer ${data.title}  ? `,
			onDelete: () => {
				console.log("Deletion Confirmed");
				deletePropertyTypes(data.id)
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

	const fetchPropertyTypes = async () => {
		if (hasFetched.current) return null;
		hasFetched.current = true;
		setLoading(true);

		const response = await searchPropertyTypes();
		console.log("Response from API:", response.data);
		if (response.hasError) {
			// show toast
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", {position : "top-right"});
			setData([]);
		} else {
			setData(response.data as IPropertyTypeDto[]);
		}
		setLoading(false);
	};



	const deletePropertyTypes = async (id: string) => {
		setLoading(true);
		const response = await deletePropertytype(id);
		console.log("Response from API:", response.data);
		if (response.hasError) {
			// show toast
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", {position : "top-right"});
		} else {
			hasFetched.current = false
			await fetchPropertyTypes(); 
		}
		setLoading(false);
	};

	useEffect(() => {
		fetchPropertyTypes();
	}, [loading]);
	return { loading, columns: tableColums, table , openAction};
};
