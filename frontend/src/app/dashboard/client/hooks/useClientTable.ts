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
import { ClientForm } from "../components/form";
import { IUserDto } from "@/types/user";
import { toast } from "sonner";
import { deleteUser, listUsers } from "@/service/user.service";

export const useClientTable = () => {
	// states
	const hasFetched = useRef(false);
	const [data, setData] = useState<IUserDto[]>([]);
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
		showModal(ClientForm, {
			title: "Ajouter un compte client",
			shouldReload: async () => {
				console.log("Reload Confirmed");
				hasFetched.current = false;
				await fetchClients();
			},
		});
	};

	const updateAction = (data: IUserDto) => {
		showModal(ClientForm, {
			title: "Modifier un compte client",
			data: data,
			shouldReload: async () => {
				console.log("Reload Confirmed");
				hasFetched.current = false;
				await fetchClients();
			},
		});
	};

	const deleteAction = (data: IUserDto) => {
		showModal(DeleteDefaultdialog, {
			title: "Supprimer un compte client",
			message: `Voulez vous supprimer ${data.lastName}  ? `,
			onDelete: () => {
				console.log("Deletion Confirmed");
				deleteVisiteurs(data.id);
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

	const fetchClients = async () => {
		if (hasFetched.current) return null;
		hasFetched.current = true;
		setLoading(true);


		const response = await listUsers();
		console.log("response from api ::", response.data);
		if (response.hasError) {
			setHasError(true);
			setError(error as string);
			setData([]);
		} else {
			setData(response.data as IUserDto[]);
			setHasError(false);
		}
		setLoading(false);
	};


	const deleteVisiteurs = async (id: string) => {
		setLoading(true);
		const response = await deleteUser(id);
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
