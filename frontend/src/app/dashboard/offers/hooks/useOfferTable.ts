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
import { OfferForm } from "../components/form";
import { IOfferDto } from "@/types/offer";
import { DeleteDefaultdialog } from "@/components/ui/modals/delete-modal";
import { deleteOffer, deleteOffertype, searchOffers, searchOffertypes } from "@/service/packs.service";
import { toast } from "sonner";

export const useOfferTable = () => {
	// states
	const hasFetched = useRef(false);
	const [data, setData] = useState<IOfferDto[]>([]);
	const [loading, setLoading] = useState<boolean>(true);

	// injections
	const [sorting, setSorting] = useState<SortingState>([]);
	const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
	const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
	const [rowSelection, setRowSelection] = useState({});

	const { showModal } = useDefaultModalStore();
	// Forms actions

	const openAction = () => {
		showModal(OfferForm, {
			title: "Ajouter une offre",
			shouldReload: async () => {
				console.log("Reload Confirmed" ,);
				hasFetched.current = false
				await fetchOffers();
			},
		});
	};


	const updateAction = (data: IOfferDto) => {
		showModal(OfferForm, {
			title: "Modifier l'offre",
			data,
			shouldReload: async () => {
				console.log("Update Confirmed");
				hasFetched.current = false
				await fetchOffers();
			},
		});
	};

	const deleteAction = (data: IOfferDto) => {
		showModal(DeleteDefaultdialog, {
			title: "Supprimer une offre",
			message: `Voulez vous supprimer ${data.title}  ? `,
			onDelete: () => {
				console.log("Deletion Confirmed");
				deleteOffers(data.id)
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

	const fetchOffers = async () => {
		if (hasFetched.current) return null;
		hasFetched.current = true;
		setLoading(true);

		const response = await searchOffers();
		console.log("Response from API:", response.data);
		if (response.hasError) {
			// show toast
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", {position : "top-right"});
			setData([]);
		} else {
			setData(response.data as IOfferDto[]);
		}
		setLoading(false);
	};



	const deleteOffers = async (id: string) => {
		setLoading(true);
		const response = await deleteOffer(id);
		console.log("Response from API:", response.data);
		if (response.hasError) {
			// show toast
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", {position : "top-right"});
		} else {
			hasFetched.current = false
			await fetchOffers(); 
		}
		setLoading(false);
	};

	useEffect(() => {
		fetchOffers();
	}, [loading]);
	return { loading, columns: tableColums, table , openAction};
};
