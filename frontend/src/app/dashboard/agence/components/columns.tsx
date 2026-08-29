import { Button } from "@/components/ui/shadcn/button";
import { Checkbox } from "@/components/ui/shadcn/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/shadcn/dropdown-menu";
import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";
import { IAgency } from "@/types/agency";

type RowHandlerType = (props: IAgency) => void;

interface ActionsDropdownProps {
	updateAction?: RowHandlerType;
	detailAction?: RowHandlerType;
	
	activateAction?: RowHandlerType;
	deactivateAction?: RowHandlerType;
	
	deleteAction?: RowHandlerType;
}
export const columns: (data: ActionsDropdownProps) => ColumnDef<IAgency>[] = ({ updateAction, deleteAction, detailAction , deactivateAction, activateAction}) => [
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
		
		header: "Nom",
		cell: ({ row }) => <div className="">{row.getValue("title")}</div>,
	},
	{
		accessorKey: "contact",
		header: "Contact",
		cell: ({ row }) => <div className="">{row.original.contact ??  "Pas défini"} </div>,
	},
	{
		accessorKey: "email",
		header: "Email",
		cell: ({ row }) => <div className="">{row.original.email ??  "Pas défini"} </div>,
	},
	{
		accessorKey: "agencyType",
		header: "Type",
		cell: ({ row }) => (
			<div className="">
				{row.original.agencyType === 'AGENCY' && 'Agence immobilière'}
				{row.original.agencyType === 'PROMOTION' && 'Promotion immobilière'}
				{row.original.agencyType === 'EXISTING' && 'Agence existante'}
				{!row.original.agencyType && 'Non défini'}
			</div>
		),
	},
	{
		accessorKey: "promotionCompany",
		header: "Société de promotion",
		cell: ({ row }) => <div className="">{row.original.promotionCompany ?? "Non applicable"} </div>,
	},
	{
		accessorKey: "isActive",
		header: "Statut",
		cell: ({ row }) => <div className=" ">{row.getValue("isActive") ? "Active" : "Inactive"}</div>,
	},
	{
		accessorKey: "establismentDate",
		header: "Date de creation",
		cell: ({ row }) => <div className="">{row.getValue("establismentDate")}</div>,
	},
	{
		accessorKey: "createdAt",
		header: "Date d'ajout",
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
							{row.original.isActive ? deactivateAction && (
								<DropdownMenuItem onClick={() => deactivateAction(row.original)}>Desactiver</DropdownMenuItem>
							) : activateAction && (
								<DropdownMenuItem onClick={() => activateAction(row.original)}>Activer</DropdownMenuItem>
							)}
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
