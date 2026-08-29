import { Button } from "@/components/ui/shadcn/button";
import { Checkbox } from "@/components/ui/shadcn/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/shadcn/dropdown-menu";
import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";
import { IAgentDto } from "@/types/user";
import { imgReplace } from "@/lib/utils";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

type RowHandlerType = (props: IAgentDto) => void;

interface ActionsDropdownProps {
	updateAction?: RowHandlerType;
	resetPassAction?: RowHandlerType;
	detailAction?: RowHandlerType;
	deleteAction?: RowHandlerType;
}
export const columns: (data: ActionsDropdownProps) => ColumnDef<IAgentDto>[] = ({ updateAction, deleteAction, detailAction, resetPassAction }) => [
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
		accessorKey: "photo",
		header: "Photo",
		cell: ({ row }) => 
			row.original.photo ? (
				<div className="w-[90px] h-[70px] rounded bg-cover bg-center" style={{ backgroundImage: `url(${imgReplace(row.original.photo)})` }} />
			) : (
				<div className="w-[90px] h-[70px] rounded bg-gray-600 grid place-items-center text-white">pas d'image</div>
			),
	},
	{
		accessorKey: "noms",
		header: "Noms",
		cell: ({ row }) => (
			<div className="">
				{row.original.firstName} <b> {row.original.lastName}</b>
			</div>
		),
	},
	{
		accessorKey: "contact",
		header: "Contact",
		cell: ({ row }) => <div className="">{row.original.contact ?? "Pas défini"} </div>,
	},
	{
		accessorKey: "email",
		header: "Email",
		cell: ({ row }) => <div className="">{row.original.email ?? "Pas défini"} </div>,
	},
	{
		accessorKey: "agency",
		header: "Agence",
		cell: ({ row }) => <div className="">{row.original.agency ? row.original.agency.title : "Indépendant"} </div>,
	},
	{
		accessorKey: "agencyStatus",
		header: "Statut Agence",
		cell: ({ row }) => <div className="">{row.original.agencyStatus ?? "-"}</div>,
	},
	{
		accessorKey: "userType",
		header: "Type",
		cell: ({ row }) => <div className="">{row.original.userType ?? "-"}</div>,
	},
	{
		accessorKey: "lastConnexion",
		header: "Der. connexion",
		cell: ({ row }) => <div className=" ">{row.original.lastConnexion ? format(row.original.lastConnexion as Date, "dd/MM/yyyy 'à' HH:mm", { locale: fr }) : ""}</div>,
	},
	{
		accessorKey: "createdAt",
		header: "Date d'ajout",
		cell: ({ row }) => <div className="">{format(row.original.createdAt as Date, "dd/MM/yyyy 'à' HH:mm", { locale: fr }) }</div>,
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

							{resetPassAction && <DropdownMenuItem onClick={() => resetPassAction(row.original)}>Reinitialiser le mot de passe</DropdownMenuItem>}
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
