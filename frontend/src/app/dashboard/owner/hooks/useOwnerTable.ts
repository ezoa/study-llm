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
import { OwnerForm } from "../components/form";
import { IAgentDto, IUserSearchDto } from "@/types/user";
import { toast } from "sonner";
import { deleteUser, listUsers } from "@/service/user.service";
import { UserType } from "@/types/enums/user-type.enum";
import { useDialogService } from "@/store/dialog-service";

export const useOwnerTable = () => {
	// states
	const hasFetched = useRef(false);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [totalPage, setTotalPage] = useState<number>(1);
	const [data, setData] = useState<IAgentDto[]>([]);
	const [hasError, setHasError] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState<boolean>(true);

	// injections
	const [sorting, setSorting] = useState<SortingState>([]);
	const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
	const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
	const [rowSelection, setRowSelection] = useState({});
	

	const { openDialog } = useDialogService();
	
	const openAction = () => {
		openDialog(OwnerForm, {
			title: "Ajouter un compte agent",
			shouldReload: async () => {
				console.log("Reload Confirmed");
				hasFetched.current = false;
				await fetchClients();
			},
		});
	};

	const updateAction = (data: IAgentDto) => {
		openDialog(OwnerForm, {
			title: "Modifier un compte agent",
			data: data,
			shouldReload: async () => {
				console.log("Reload Confirmed");
				hasFetched.current = false;
				await fetchClients();
			},
		}) 
		// showModal(ClientForm, );
	};

	const deleteAction = (data: IAgentDto) => {
		openDialog(DeleteDefaultdialog, {
			title: "Supprimer un compte agent",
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

	const fetchMore = async () => {
		console.log(currentPage, totalPage);
		if (currentPage >= totalPage) return;
		hasFetched.current = false;
		await fetchClients(currentPage + 1);
	};

	const fetchLess = async () => {
		console.log(currentPage, totalPage);
		if (currentPage == 1) return;
		hasFetched.current = false;
		await fetchClients(currentPage - 1);
	};

	const fetchClients = async (page: number = 1) => {
		if (hasFetched.current) return null;
		hasFetched.current = true;
		setLoading(true);

		const filters : IUserSearchDto =  {
			page: page,
			limit: 20,
			type: UserType.AGENT
		}
		const response = await listUsers(filters);
		console.log("response from api ::", response.data);
		if (response.hasError) {
			setHasError(true);
			setError(error as string);
			setData([]);
		} else {
			setCurrentPage(response.data?.page as number);
			setTotalPage(response.data?.totalPages as number);
			setData(response.data?.data as IAgentDto[]);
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
		fetchClients(currentPage);
	}, []);
	return { loading, columns: tableColums, table, openAction, fetchLess, fetchMore ,  currentPage, totalPage};
};
