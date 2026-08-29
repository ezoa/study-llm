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
import { PropertyForm } from "../components/form";
import { IPropertySearchDto, Property } from "@/types/property";
import { DeleteDefaultdialog } from "@/components/ui/modals/delete-modal";
import { toast } from "sonner";
import { searchAndFilterProperties, deleteProperty } from "@/service/house.service";

export const usePropertiesTable = () => {
	// states
	const hasFetched = useRef(false);
	const [data, setData] = useState<Property[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [totalPage, setTotalPage] = useState<number>(1);
	const [hasError, setHasError] = useState<boolean>(false);

	// injections
	const [sorting, setSorting] = useState<SortingState>([]);
	const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
	const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
	const [rowSelection, setRowSelection] = useState({});

	const { showModal } = useDefaultModalStore();
	// Forms actions

	const openAction = () => {
		showModal(PropertyForm, {
			title: "Ajouter une propriété",
			shouldReload: async () => {
				console.log("Reload Confirmed");
				hasFetched.current = false;
				await fetchProperties(currentPage);
			},
		});
	};

	const updateAction = (data: Property) => {
		showModal(PropertyForm, {
			title: "Modifier la propriété",
			data,
			shouldReload: async () => {
				console.log("Update Confirmed");
				hasFetched.current = false;
				await fetchProperties(currentPage);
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
		await fetchProperties(currentPage + 1);
	}

	const fetchLess = async () => {
		console.log(currentPage, totalPage);
		if (currentPage == 1) return;
		hasFetched.current = false;
		await fetchProperties(currentPage - 1);
	}

	const fetchProperties = async (page: number = 1) => {
		if (hasFetched.current) return null;
		hasFetched.current = true;
		setLoading(true);

		const filters: IPropertySearchDto = {
			limit: 20,
			page: page,
		};

		const response = await searchAndFilterProperties(filters);
		console.log("Response from API:", response.data);
		if (response.hasError) {
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", { position: "top-right" });
			setData([]);
			setHasError(true);
		} else {
			setCurrentPage(response.data?.page as number);
			setTotalPage(response.data?.totalPages as number);
			setData(response.data?.data as Property[]);
			setHasError(false);
		}
		setLoading(false);
	};

	const deletePropertys = async (id: string) => {
		setLoading(true);
		const response = await deleteProperty(id);
		console.log("Response from API:", response.data);
		if (response.hasError) {
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", { position: "top-right" });
		} else {
			hasFetched.current = false;
			await fetchProperties();
		}
		setLoading(false);
	};

	useEffect(() => {
		fetchProperties(currentPage);
	}, [loading]);
	return { loading, columns: tableColums, table, openAction, fetchLess, fetchMore, currentPage, totalPage };
};
