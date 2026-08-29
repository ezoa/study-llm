'use client';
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
import { deleteVisite, listVisites } from "@/service/visit.service";
import { columns } from "../components/columns";
import { IVisiteSearchDto , VisiteDto} from "@/types/visite";
import { toast } from "sonner";
import { DeleteDefaultdialog } from "@/components/ui/modals/delete-modal";
import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { getUserSession } from "@/lib/getUserSession";
import { IUserDto } from "@/types/user";

export const useMesVisitsTable = () => {
	// states
	const hasFetched = useRef(false);
	const [user, setUser] = useState<IUserDto | null>(null);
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

	const updateAction = (data: VisiteDto) => {
	/*	showModal(VisiteForm, {
			title: "Modifier une visite ",
			data: data,
			shouldReload: async () => {
				console.log("Reload Confirmed");
				hasFetched.current = false;
				await fetchVisites();
			},
		}); */
	};

	const deleteAction = (data: VisiteDto) => {
		showModal(DeleteDefaultdialog, {
			title: "Supprimer un compte client",
			message: `Voulez vous supprimer ${data.wishDate}  ? `,
			onDelete: () => {
				console.log("Deletion Confirmed");
				deleteVisites(data.id);
			},
		});
	};

	const tableColums = columns({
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

		const session = user;
		const filters: IVisiteSearchDto = {
			limit: 20,
			page: page,
			user : session?.id
		};
		const response = await listVisites(filters);
		console.log("response from api ::", response.data);
		if (response.hasError) {
			setHasError(true);
			setError(error as string);
			setData([]);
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
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", { position: "top-right" });
		} else {
			hasFetched.current = false;
			await fetchVisites();
		}
		setLoading(false);
	};

	useEffect(() => {
		(async () => {
			const session = await getUserSession();
			setUser(session);
		})();
	}, []);

	useEffect(() => {
		fetchVisites(currentPage);
	}, [user]);
	return { loading, columns: tableColums, table, fetchLess, fetchMore, currentPage, totalPage };
};
