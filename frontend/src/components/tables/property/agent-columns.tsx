import { Button } from "@/components/ui/shadcn/button";
import { Checkbox } from "@/components/ui/shadcn/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/shadcn/dropdown-menu";
import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Eye, EyeOff, MapPin, Calendar, Users, Building2 } from "lucide-react";
import { IPropertyDto } from "@/types/property";
import { imgReplace } from "@/lib/utils";
import { Badge } from "@/components/ui/shadcn/badge";

type RowHandlerType = (props: IPropertyDto) => void;

interface ActionsDropdownProps {
	updateAction?: RowHandlerType;
	detailAction?: RowHandlerType;
	deleteAction?: RowHandlerType;
}

export const columns: (data: ActionsDropdownProps) => ColumnDef<IPropertyDto>[] = ({ updateAction, deleteAction, detailAction }) => [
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
		accessorKey: "thumbnails",
		header: "Image",
		cell: ({ row }) =>
			row.original?.thumbnails && row.original?.thumbnails.length > 0 ? (
				<div className="w-16 h-12 rounded border border-gray-100 bg-cover bg-center" style={{ backgroundImage: `url(${imgReplace(row.original?.thumbnails.at(0))})` }} />
			) : (
				<div className="w-16 h-12 rounded border border-gray-100 bg-gray-50 flex items-center justify-center">
					<Building2 className="h-5 w-5 text-gray-400" />
				</div>
			),
	},
	{
		accessorKey: "nom",
		header: "Propriété",
		cell: ({ row }) => (
			<div className="max-w-[180px]">
				<p className="font-medium text-gray-900 truncate">{row.getValue("nom")}</p>
				<p className="text-sm text-gray-500 truncate">
					{row.original.typePropriete?.nom || "Type non défini"}
				</p>
			</div>
		),
	},
	{
		accessorKey: "localisation",
		header: "Localisation",
		cell: ({ row }) => (
			<div className="max-w-[220px]">
				<div className="flex items-start space-x-2">
					<MapPin className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
					<div>
						<p className="text-sm text-gray-900 line-clamp-2">
							{row.original.localisation?.formattedAddress || "Adresse non définie"}
						</p>
						{row.original.localisation?.city && (
							<p className="text-xs text-gray-500">
								{row.original.localisation.city}
								{row.original.localisation.country && `, ${row.original.localisation.country}`}
							</p>
						)}
					</div>
				</div>
			</div>
		),
	},
	{
		accessorKey: "enable",
		header: "Statut",
		cell: ({ row }) => (
			<div className="flex items-center">
				{row.original.enable ? (
					<Badge variant="default" className="bg-green-50 text-green-700 border-green-200">
						<Eye className="h-3 w-3 mr-1" />
						Active
					</Badge>
				) : (
					<Badge variant="secondary" className="bg-gray-50 text-gray-600 border-gray-200">
						<EyeOff className="h-3 w-3 mr-1" />
						Inactive
					</Badge>
				)}
			</div>
		),
	},
	{
		accessorKey: "nombreChambres",
		header: "Détails",
		cell: ({ row }) => (
			<div className="space-y-1">
				<div className="flex items-center space-x-2">
					<Users className="h-3 w-3 text-gray-400" />
					<span className="text-sm text-gray-900">{row.original.nombreChambres || 0} ch.</span>
				</div>
				<div className="text-xs text-gray-500">
					{row.original.surfaceHabitable || 0}m²
				</div>
			</div>
		),
	},
	{
		accessorKey: "nombreVues",
		header: "Performance",
		cell: ({ row }) => (
			<div className="space-y-1">
				<div className="text-sm text-gray-900">
					{row.original.nombreVues || 0} vues
				</div>
				<div className="text-xs text-gray-500">
					{row.original.nombreFavoris || 0} favoris
				</div>
			</div>
		),
	},
	{
		accessorKey: "createdAt",
		header: "Créée le",
		cell: ({ row }) => (
			<div className="flex items-center space-x-2">
				<Calendar className="h-4 w-4 text-gray-400" />
				<div>
					<p className="text-sm text-gray-900">
						{new Date(row.getValue("createdAt")).toLocaleDateString('fr-FR')}
					</p>
					<p className="text-xs text-gray-500">
						{new Date(row.getValue("createdAt")).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
					</p>
				</div>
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
						<Button variant="ghost" className="h-8 w-8 p-0 hover:bg-gray-50">
							<span className="sr-only">Ouvrir le menu</span>
							<MoreHorizontal className="h-4 w-4" />
						</Button>
					</DropdownMenuTrigger>

					<DropdownMenuContent align="end" className="w-48 border border-gray-100">
						<DropdownMenuLabel>Actions</DropdownMenuLabel>
						{updateAction && (
							<DropdownMenuItem onClick={() => updateAction(row.original)}>
								Modifier
							</DropdownMenuItem>
						)}
						{detailAction && (
							<DropdownMenuItem onClick={() => detailAction(row.original)}>
								Voir les détails
							</DropdownMenuItem>
						)}
						<DropdownMenuSeparator />
						{deleteAction && (
							<DropdownMenuItem 
								onClick={() => deleteAction(row.original)} 
								className="text-red-600 focus:text-red-600 focus:bg-red-50"
							>
								Supprimer
							</DropdownMenuItem>
						)}
					</DropdownMenuContent>
				</DropdownMenu>
			);
		},
	},
];
