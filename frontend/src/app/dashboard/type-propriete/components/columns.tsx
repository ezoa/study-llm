import { Button } from "@/components/ui/shadcn/button";
import { Checkbox } from "@/components/ui/shadcn/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/shadcn/dropdown-menu";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import { IPropertyTypeDto } from "@/types/property";

type RowHandlerType = (props: IPropertyTypeDto) => void;

interface ActionsDropdownProps {
	updateAction?: RowHandlerType;
	detailAction?: RowHandlerType;
	deleteAction?: RowHandlerType;
}
	export const columns: (data: ActionsDropdownProps) => ColumnDef<IPropertyTypeDto>[] = ({ updateAction, deleteAction, detailAction }) => [
	{
		id: "select",
		header: ({ table }) => (
			<Checkbox
				checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
				onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
				aria-label="Select all"
			/>
		),
		cell: ({ row }) => <Checkbox checked={row.getIsSelected()} onCheckedChange={(value) => row.toggleSelected(!!value)} aria-label="Select row" />,
		enableSorting: false,
		enableHiding: false,
	},
	{
		accessorKey: "title",
		header: "Type de propriete",
		cell: ({ row }) => <div className="">{row.getValue("title")}</div>,
	},

	{
		accessorKey: "createdAt",
		header: "Date d&apos;ajout",
		cell: ({ row }) => <div className="">{row.getValue("createdAt")}</div>,
	},
	{
		id: "actions",
		enableHiding: false,
		cell: ({ row }) => {
			return (
				<>
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button variant="ghost" className="h-8 w-8 p-0">
								<span className="sr-only">Open menu</span>
								<MoreHorizontal />
							</Button>
						</DropdownMenuTrigger>

						<DropdownMenuContent align="end">
							<DropdownMenuLabel>Actions</DropdownMenuLabel>
							{updateAction && <DropdownMenuItem onClick={() => updateAction(row.original)}>Modifier</DropdownMenuItem>}

							<DropdownMenuSeparator />
							{detailAction && <DropdownMenuItem onClick={() => detailAction(row.original)}>Voir les détails</DropdownMenuItem>}
							{deleteAction && (
								<DropdownMenuItem onClick={() => deleteAction(row.original)} className="bg-red-600 text-white cursor-pointer">
									Supprimer
								</DropdownMenuItem>
							)}
						</DropdownMenuContent>
					</DropdownMenu>
				</>
			);
		},
	},
];
