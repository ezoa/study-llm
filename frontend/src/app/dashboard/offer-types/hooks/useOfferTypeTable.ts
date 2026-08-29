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
import { OfferTypeForm } from "../components/form";
import { IOfferTypeDto } from "@/types/offer";
import { DeleteDefaultdialog } from "@/components/ui/modals/delete-modal";
import { deleteOffertype, searchOffertypes } from "@/service/packs.service";
import { toast } from "sonner";

export const useOfferTypeTable = () => {
	// states
	const hasFetched = useRef(false);
	const [data, setData] = useState<IOfferTypeDto[]>([]);
	const [loading, setLoading] = useState<boolean>(true);

	// injections
	const [sorting, setSorting] = useState<SortingState>([]);
	const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
	const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
	const [rowSelection, setRowSelection] = useState({});

	const { showModal } = useDefaultModalStore();
	// Forms actions

	const openAction = () => {
		showModal(OfferTypeForm, {
			title: "Ajouter un type d'offre",
			shouldReload: async () => {
				console.log("Reload Confirmed" ,);
				hasFetched.current = false
				await fetchOfferTypes();
			},
		});
	};


	const updateAction = (data: IOfferTypeDto) => {
		showModal(OfferTypeForm, {
			title: "Modifier le type d'offre",
			data,
			shouldReload: async () => {
				console.log("Update Confirmed");
				hasFetched.current = false
				await fetchOfferTypes();
			},
		});
	};

	const deleteAction = (data: IOfferTypeDto) => {
		showModal(DeleteDefaultdialog, {
			title: "Supprimer un type d'offre",
			message: `Voulez vous supprimer ${data.title}  ? `,
			onDelete: () => {
				console.log("Deletion Confirmed");
				deleteOfferTypes(data.id)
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

	const fetchOfferTypes = async () => {
		if (hasFetched.current) return null;
		hasFetched.current = true;
		setLoading(true);

		const response = await searchOffertypes();
		console.log("Response from API:", response.data);
		if (response.hasError) {
			// show toast
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", {position : "top-right"});
			setData([]);
		} else {
			setData(response.data as IOfferTypeDto[]);
		}
		setLoading(false);
	};



	const deleteOfferTypes = async (id: string) => {
		setLoading(true);
		const response = await deleteOffertype(id);
		console.log("Response from API:", response.data);
		if (response.hasError) {
			// show toast
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", {position : "top-right"});
		} else {
			hasFetched.current = false
			await fetchOfferTypes(); 
		}
		setLoading(false);
	};

	useEffect(() => {
		fetchOfferTypes();
	}, [loading]);
	return { loading, columns: tableColums, table , openAction};
};
