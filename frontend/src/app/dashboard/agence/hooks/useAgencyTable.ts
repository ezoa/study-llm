'use client';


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
import { AgencyForm } from "../components/form";
import { IAgency } from "@/types/agency";
import { toast } from "sonner";
import { deleteAgency, fetchAgences, updateAgencyStatus } from "@/service/agency.service";

export const useAgencyTable = () => {
	// states
	const hasFetched = useRef(false);
	const [data, setData] = useState<IAgency[]>([]);
	const [hasError, setHasError] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState<boolean>(true);

	// injections
	const [sorting, setSorting] = useState<SortingState>([]);
	const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
	const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
	const [rowSelection, setRowSelection] = useState({});
	

	const { showModal } = useDefaultModalStore();
	
	const openAction = () => {
		showModal(AgencyForm, {
			title: "Ajouter une agence",
			shouldReload: async () => {
				console.log("Reload Confirmed");
				hasFetched.current = false;
				await fetchClients();
			},
		});
	};

	const updateAction = (data: IAgency) => {
		showModal(AgencyForm, {
			title: "Modifier une agence",
			data: data,
			shouldReload: async () => {
				console.log("Reload Confirmed");
				hasFetched.current = false;
				await fetchClients();
			},
		});
	};

	const deleteAction = (data: IAgency) => {
		showModal(DeleteDefaultdialog, {
			title: "Supprimer une agence",
			message: `Voulez vous supprimer ${data.title}  ? `,
			onDelete: () => {
				console.log("Deletion Confirmed");
				deleteCurrentAgency(data.id as string);
			},
		});
	};

	const activateAction = (data: IAgency) => {
		showModal(DeleteDefaultdialog, {
			title: "Activer une agence",
			buttonText: "Activer",
			message: `Voulez vous activer ${data.title}  ? `,
			onDelete: () => {
				console.log("activateAction Confirmed");
				changeAgencyStatus(data.id as string, true);
			},
		});
	};

	const deactivateAction = (data: IAgency) => {
		showModal(DeleteDefaultdialog, {
			title: "Desactiver une agence",
			buttonText: "Désactiver",
			message: `Voulez vous desactiver ${data.title}  ? `,
			onDelete: () => {
				console.log("deactivateAction Confirmed");
				changeAgencyStatus(data.id as string, false);
			},
		});
	};

	const tableColums = columns({
		updateAction,
		deleteAction,
		activateAction,
		deactivateAction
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

	const fetchClients = async () => {
		if (hasFetched.current) return null;
		hasFetched.current = true;
		setLoading(true);


		const response = await fetchAgences();
		console.log("response from api ::", response.data);
		if (response.hasError) {
			setHasError(true);
			setError(error as string);
			setData([]);
		} else {
			setData(response.data as IAgency[]);
			setHasError(false);
		}
		setLoading(false);
	};


	const deleteCurrentAgency = async (id: string) => {
		setLoading(true);
		const response = await deleteAgency(id);
		console.log("Response from API:", response.data);
		if (response.hasError) {
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", { position: "top-right" });
		} else {
			hasFetched.current = false;
			await fetchClients();
		}
		setLoading(false);
	};


	const changeAgencyStatus = async (id: string, activateOrInactive: boolean) => {
		setLoading(true);
		const response = await updateAgencyStatus(id, activateOrInactive);
		console.log("Response from API:", response.data);
		if (response.hasError) {
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", { position: "top-right" });
		} else {
			hasFetched.current = false;
			await fetchClients();
		}
		setLoading(false);
	};


	useEffect(() => {
		fetchClients();
	}, []);
	return { loading, columns: tableColums, table, openAction };
};
