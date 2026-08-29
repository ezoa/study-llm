"use client";
import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { columns } from "../components/columns";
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
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { ROUTER } from "@/lib/router";
import { DeleteDefaultdialog } from "@/components/ui/modals/delete-modal";
import { deleteResrevation, listReservations } from "@/service/reservation.service";
import { IReservationSearchDto, ReservationDto } from "@/types/reservation";
import { getUserSession } from "@/lib/getUserSession";
import { IUserDto } from "@/types/user";

export const useReservationTable = () => {
	const router = useRouter();
	const [user, setUser] = useState<IUserDto | null>(null);
	// states¸¸
	const hasFetched = useRef(false);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [totalPage, setTotalPage] = useState<number>(1);
	const [data, setData] = useState<ReservationDto[]>([]);
	const [loading, setLoading] = useState<boolean>(true);

	// injections
	const [sorting, setSorting] = useState<SortingState>([]);
	const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
	const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
	const [rowSelection, setRowSelection] = useState({});

	const { showModal } = useDefaultModalStore();
	// Forms actions

	const openAction = () => {
		router.push(ROUTER.USER_CREATE_PROPRIETE);
	};

	const deleteAction = (data: ReservationDto) => {
		showModal(DeleteDefaultdialog, {
			title: "Supprimer une propriété",
			message: `Voulez vous supprimer la reservation du ${data.debut}  ? `,
			onDelete: () => {
				console.log("Deletion Confirmed");
				deletePropertys(data.id);
			},
		});
	};

	const detailAction = (data: ReservationDto) => {
		router.push(ROUTER.HOUSE_DETAIL(data.id));
	};

	const tableColums = columns({
		detailAction,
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
		await fetchReservations(currentPage + 1);
	};

	const fetchLess = async () => {
		console.log(currentPage, totalPage);
		if (currentPage == 1) return;
		hasFetched.current = false;
		await fetchReservations(currentPage - 1);
	};

	const fetchReservations = async (page: number = 1) => {
		if (hasFetched.current) return null;
		hasFetched.current = true;
		setLoading(true);

		const session = user;
		const filters: IReservationSearchDto = {
			limit: 20,
			page: page,
			user : session?.id
		};

		const response = await listReservations(filters);
		console.log("Response from API:", response.data);
		if (response.hasError) {
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", { position: "top-right" });
			setData([]);
		} else {
			setCurrentPage(response.data?.page as number);
			setTotalPage(response.data?.totalPages as number);
			setData(response.data?.data as ReservationDto[]);
		}
		setLoading(false);
	};

	const deletePropertys = async (id: string) => {
		setLoading(true);
		const response = await deleteResrevation(id);
		console.log("Response from API:", response.data);
		if (response.hasError) {
			// show toast
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", { position: "top-right" });
		} else {
			hasFetched.current = false;
			await fetchReservations();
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
		fetchReservations();
	}, [loading, user]);
	return { loading, columns: tableColums, table, openAction, fetchLess, fetchMore, currentPage, totalPage };
};
