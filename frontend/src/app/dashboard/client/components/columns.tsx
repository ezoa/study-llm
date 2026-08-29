import { Button } from "@/components/ui/shadcn/button";
import { Checkbox } from "@/components/ui/shadcn/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/shadcn/dropdown-menu";
import { Badge } from "@/components/ui/shadcn/badge";
import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, User, Mail, Phone, Calendar, Eye, Edit, Trash2 } from "lucide-react";
import { IUserDto } from "@/types/user";

type RowHandlerType = (props: IUserDto) => void;

interface ActionsDropdownProps {
	updateAction?: RowHandlerType;
	detailAction?: RowHandlerType;
	deleteAction?: RowHandlerType;
}

// Helper function to format dates
const formatDate = (date: Date | string | undefined) => {
	if (!date) return "Jamais";
	try {
		return new Date(date).toLocaleDateString('fr-FR', {
			day: '2-digit',
			month: '2-digit',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit'
		});
	} catch {
		return "Date invalide";
	}
};

export const columns: (data: ActionsDropdownProps) => ColumnDef<IUserDto>[] = ({ updateAction, deleteAction, detailAction }) => [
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
		accessorKey: "firstName",
		header: "Utilisateur",
		cell: ({ row }) => (
			<div className="flex items-center gap-3">
				<div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
					{row.original.photo ? (
						<img src={row.original.photo} alt="Photo" className="w-8 h-8 rounded-full object-cover" />
					) : (
						<User className="w-4 h-4 text-gray-500" />
					)}
				</div>
				<div>
					<div className="font-medium">{row.original.firstName} {row.original.lastName}</div>
					<div className="text-sm text-gray-500">ID: {row.original.id.slice(0, 8)}...</div>
				</div>
			</div>
		),
	},
	{
		accessorKey: "contact",
		header: "Contact",
		cell: ({ row }) => (
			<div className="flex items-center gap-2">
				<Phone className="w-4 h-4 text-gray-500" />
				<span>{row.original.contact || "Non défini"}</span>
			</div>
		),
	},
	{
		accessorKey: "email",
		header: "Email",
		cell: ({ row }) => (
			<div className="flex items-center gap-2">
				<Mail className="w-4 h-4 text-gray-500" />
				<span>{row.original.email || "Non défini"}</span>
			</div>
		),
	},
	{
		accessorKey: "enable",
		header: "Statut",
		cell: ({ row }) => (
			<Badge variant={row.original.enable ? "default" : "secondary"}>
				{row.original.enable ? "Actif" : "Inactif"}
			</Badge>
		),
	},
	{
		accessorKey: "lastConnexion",
		header: "Dernière connexion",
		cell: ({ row }) => (
			<div className="flex items-center gap-2">
				<Calendar className="w-4 h-4 text-gray-500" />
				<span className="text-sm">{formatDate(row.original.lastConnexion)}</span>
			</div>
		),
	},
	{
		accessorKey: "createdAt",
		header: "Date d'inscription",
		cell: ({ row }) => (
			<div className="text-sm text-gray-600">
				{formatDate(row.original.createdAt)}
			</div>
		),
	},
	{
		id: "actions",
		enableHiding: false,
		cell: ({ row }) => {
			return (
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button variant="ghost" className="h-8 w-8 p-0">
							<span className="sr-only">Ouvrir menu</span>
							<MoreHorizontal className="h-4 w-4" />
						</Button>
					</DropdownMenuTrigger>

					<DropdownMenuContent align="end">
						<DropdownMenuLabel>Actions</DropdownMenuLabel>
						
						{detailAction && (
							<DropdownMenuItem onClick={() => detailAction(row.original)}>
								<Eye className="mr-2 h-4 w-4" />
								Voir les détails
							</DropdownMenuItem>
						)}
						
						{updateAction && (
							<DropdownMenuItem onClick={() => updateAction(row.original)}>
								<Edit className="mr-2 h-4 w-4" />
								Modifier
							</DropdownMenuItem>
						)}

						<DropdownMenuSeparator />
						
						{deleteAction && (
							<DropdownMenuItem 
								onClick={() => deleteAction(row.original)} 
								className="text-red-600 focus:text-red-600 focus:bg-red-50"
							>
								<Trash2 className="mr-2 h-4 w-4" />
								Supprimer
							</DropdownMenuItem>
						)}
					</DropdownMenuContent>
				</DropdownMenu>
			);
		},
	},
];
