import { Button } from "@/components/ui/shadcn/button";
import { Checkbox } from "@/components/ui/shadcn/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/shadcn/dropdown-menu";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import { IOfferDto } from "@/types/offer";

type RowHandlerType = (props: IOfferDto) => void;

interface ActionsDropdownProps {
	updateAction?: RowHandlerType;
	detailAction?: RowHandlerType;
	deleteAction?: RowHandlerType;
}
export const columns: (data: ActionsDropdownProps) => ColumnDef<IOfferDto>[] = ({ updateAction, deleteAction, detailAction }) => [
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
		header: "Offre",
		cell: ({ row }) => <div className="">{row.getValue("title")}</div>,
	},
	{
		accessorKey: "propertyNumber",
		header: "Nombre de propriété",
		cell: ({ row }) => <div className="">{row.original.propertyNumber ??  "Pas défini"} </div>,
	},
	{
		accessorKey: "durationValidityDays",
		header: "Durée de Validité (en jour)",
		cell: ({ row }) => <div className="">{row.original.durationValidityDays ? `${row.original.durationValidityDays} jours` : "Non défini"} </div>,
	},


	{
		accessorKey: "cooldownPeriodInDays",
		header: "Periode d&apos;essai (en jour)",
		cell: ({ row }) => <div className="">{row.original.cooldownPeriodInDays ? `${row.original.cooldownPeriodInDays} jours` : "Non défini"} </div>,
	},

	{
		accessorKey: "price",
		header: "Prix",
		cell: ({ row }) => <div className="font-bold italic ">{row.getValue("price")}</div>,
	},

	{
		accessorKey: "hideAnnounceOnPlanTermination",
		header: "Masquage de propriété",
		cell: ({ row }) => <Checkbox checked={row.getValue("hideAnnounceOnPlanTermination") ?? false} aria-label="Select row" />, 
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
