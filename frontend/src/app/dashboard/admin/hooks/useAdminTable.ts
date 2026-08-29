"use client";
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
import { AdminForm } from "../components/AdminForm";
import { columns } from "../components/columns";
import { IAdminDto } from "@/types/admin";
import { DeleteDefaultdialog } from "@/components/ui/modals/delete-modal";
import { deleteAdmin, getAdmins } from "@/service/admin.service";
import { toast } from "sonner";


export const useAdminTable = () => {
	// states
	const hasFetched = useRef(false);
	const [data, setData] = useState<IAdminDto[]>([]);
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
		showModal(AdminForm, {
			title: "Ajouter un administrateur",
			shouldReload: async () => {
				console.log("Reload Confirmed");
				hasFetched.current = false;
				await fetchAdmins();
			},
		});
	};

	const updateAction = (data: IAdminDto) => {
		showModal(AdminForm, {
			title: "Ajouter un administrateur",
			data,
			shouldReload: async () => {
				console.log("Reload Confirmed");
				hasFetched.current = false;
				await fetchAdmins();
			},
		});
	};

	const deleteAction = (data: IAdminDto) => {
		showModal(DeleteDefaultdialog, {
			title: "Supprimer un administrateur",
			message: `Voulez vous supprimer ${data.lastName}  ? `,
			onDelete: () => {
				console.log("Deletion Confirmed");
				deleteAdmins(data.id);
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

	const fetchAdmins = async () => {
		// Early return if already fetched to prevent duplicate API calls
		if (hasFetched.current) return null;

		// Set state before API call
		hasFetched.current = true;
		setLoading(true);

		const response = await getAdmins();
		console.log("response from api ::", response.data);
		if (response.hasError) {
			setHasError(true);
			setError(error as string);
			setData([]);
		} else {
			setData(response.data as IAdminDto[]);
			setHasError(false);
		}
		setLoading(false);
	};

	const deleteAdmins = async (id: string) => {
		setLoading(true);
		const response = await deleteAdmin(id);
		console.log("Response from API:", response.data);
		if (response.hasError) {
			// show toast
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", { position: "top-right" });
		} else {
			hasFetched.current = false;
			await fetchAdmins();
		}
		setLoading(false);
	};

	useEffect(() => {
		fetchAdmins();
	}, []);
	return { loading, columns: tableColums, table, openAction };
};
