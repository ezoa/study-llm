'use client';
import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { columns } from "../components/columns";
import { deleteProperty, listMyProperties, searchProperties } from "@/service/house.service";
import { Property } from "@/types/property";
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
import { PropertyForm } from "../components/form";
import { useRouter } from "next/navigation";
import { ROUTER } from "@/lib/router";
import { DeleteDefaultdialog } from "@/components/ui/modals/delete-modal";
export const usePropertiesTable = () => {
	const router = useRouter();
	// states¸¸
	const hasFetched = useRef(false);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [totalPage, setTotalPage] = useState<number>(1);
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
		router.push(ROUTER.USER_CREATE_PROPRIETE);
	};

	const updateAction = (data: Property) => {
		showModal(PropertyForm, {
			title: "Modifier la propriété",
			data,
			shouldReload: async () => {
				console.log("Update Confirmed");
				hasFetched.current = false;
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
				deletePropertys(data.id);
			},
		});
	};

	const detailAction = (data: Property) => {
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

	const executeFetchProperties = async () => {
		setLoading(true);

		const response = await listMyProperties();
		console.log("Response from API:", response.data);
		if (response.hasError) {
			// show toast
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", { position: "top-right" });
			setData([]);
		} else {
			setCurrentPage(response.data?.page as number);
			setTotalPage(response.data?.totalPages as number);
			setData([]);
		}
		setLoading(false);
	};

	const fetchProperties = async () => {
		if (hasFetched.current) return null;
		hasFetched.current = true;
		await executeFetchProperties();
	};

	const deletePropertys = async (id: string) => {
		setLoading(true);
		const response = await deleteProperty(id);
		console.log("Response from API:", response.data);
		if (response.hasError) {
			// show toast
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", { position: "top-right" });
		} else {
			hasFetched.current = false;
			await fetchProperties();
		}
		setLoading(false);
	};

	useEffect(() => {
		fetchProperties();
	}, [loading]);
	return { loading, columns: tableColums, table, openAction };
};
