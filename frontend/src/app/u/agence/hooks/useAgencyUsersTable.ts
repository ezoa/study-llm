'use client';
import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { columns } from "../table/user-agency.table";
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
import { IUserDto } from "@/types/user";
import { findAgenceMembers } from "@/service/agency.service";
import { DeleteDefaultdialog } from "@/components/ui/modals/delete-modal";
import { getUserSession } from "@/lib/getUserSession";

export const useAgencyUsersTable = () => {
	const router = useRouter();
	// states¸¸
	const hasFetched = useRef(false);
	const [data, setData] = useState<IUserDto[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const [user, setUser] = useState<IUserDto | null>(null);

	// injections
	const [sorting, setSorting] = useState<SortingState>([]);
	const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
	const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
	const [rowSelection, setRowSelection] = useState({});

	const { showModal } = useDefaultModalStore();

	useEffect(() => {
		(async () => {
			const session = await getUserSession();
			setUser(session);
		})();
	}, []);

	// Forms actions
	const accepterAction = (data: IUserDto) => {
		showModal(DeleteDefaultdialog, {
			title: "Accepter la demande d'adhesion",
			message: `Voulez vous ajouter ${data.lastName} a l'agence  ? `,
			onDelete: async () => {
				console.log("Accept Confirmed");
				hasFetched.current = false;
				await fetchAgencyMembers();
			},
		});
	};
	const downToAgentAction = (data: IUserDto) => {
		showModal(DeleteDefaultdialog, {
			title: "Accepter la demande d'adhesion",
			message: `Voulez vous ajouter ${data.lastName} a l'agence  ? `,
			onDelete: async () => {
				console.log("Accept Confirmed");
				hasFetched.current = false;
				await fetchAgencyMembers();
			},
		});
	};

	const refuserAction = (data: IUserDto) => {
		showModal(DeleteDefaultdialog, {
			title: "Accepter la demande d'adhesion",
			message: `Voulez vous ajouter ${data.lastName} a l'agence  ? `,
			onDelete: async () => {
				console.log("Accept Confirmed");
				hasFetched.current = false;
				await fetchAgencyMembers();
			},
		});
	};

	const upToAdminAction = (data: IUserDto) => {
		showModal(DeleteDefaultdialog, {
			title: "Accepter la demande d'adhesion",
			message: `Voulez vous ajouter ${data.lastName} a l'agence  ? `,
			onDelete: async () => {
				console.log("Accept Confirmed");
				hasFetched.current = false;
				await fetchAgencyMembers();
			},
		});
	};

	const tableColums = columns({ accepterAction, downToAgentAction, refuserAction, upToAdminAction });
	const isUserAdminAgency = (user && 'userType' in user) ? (user as any).userType === 'ADMIN_AGENCY' : false; // Adjust this logic as needed
	const table = useReactTable({
		data,
		columns: isUserAdminAgency ?  tableColums : tableColums.filter(item => item.id != "actions"),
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

		const response = await findAgenceMembers();
		console.log("Response from API:", response.data);
		if (response.hasError) {
			// show toast
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", { position: "top-right" });
			setData([]);
		} else {
			setData(response.data as IUserDto[]);
		}
		setLoading(false);
	};

	const fetchAgencyMembers = async () => {
		if (hasFetched.current) return null;
		hasFetched.current = true;
		await executeFetchProperties();
	};

	useEffect(() => {
		fetchAgencyMembers();
	}, [loading]);
	return { loading, columns: tableColums, table };
};
