import { Button } from "@/components/ui/shadcn/button";
import { Checkbox } from "@/components/ui/shadcn/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/shadcn/dropdown-menu";
import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";
import { ReservationDto } from "@/types/reservation";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { imgReplace } from "@/lib/utils";

type RowHandlerType = (props: ReservationDto) => void;

interface ActionsDropdownProps {
	updateAction?: RowHandlerType;
	detailAction?: RowHandlerType;
	deleteAction?: RowHandlerType;
}

const getFirstImage = (data: string[] | undefined) => {
	if (!data) {
		return undefined;
	}
	if (data && data.length == 0) {
		return undefined;
	}
	return data.at(0) as string;
};

export const columns: (data: ActionsDropdownProps) => ColumnDef<ReservationDto>[] = ({ updateAction, deleteAction, detailAction }) => [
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
		accessorKey: "image",
		header: "Image",
		cell: ({ row }) => {
			return getFirstImage(row.original.property?.thumbnails) ? (
				<div className="w-[120px] h-[80px] rounded bg-cover bg-center" style={{ backgroundImage: `url(${imgReplace(getFirstImage(row.original.property?.thumbnails))})` }} />
			) : (
				<div className="w-[120px] h-[80px] rounded bg-gray-600 grid place-items-center text-white">pas d'image</div>
			);
		},
	},
	{
		accessorKey: "property",
		header: "Infos. Propriété",
		cell: ({ row }) => (
			<div className="flex flex-col ">
				<span className="mb-1">{row.original.property?.title}</span>
				<span className="underline">Adresse: </span>
				<span className="text-xs">{row.original.property?.address.display_name} </span>
			</div>
		),
	},
	{
		accessorKey: "userInfo",
		header: "Visiteur",
		cell: ({ row }) => (
			<div className="flex flex-col">
				<span>
					{row.original.userInfo?.firstName} {row.original.userInfo?.lastName}
				</span>
				<span>Contact : {row.original.userInfo?.contact}</span>
			</div>
		),
	},
	{
		accessorKey: "debut",
		header: "Debut",
		cell: ({ row }) => <div className="font-semibold italic">{format(row.original.debut, "dd/MM/yyyy hh:mm", { locale: fr })} </div>,
	},
	{
		accessorKey: "fin",
		header: "Fin",
		cell: ({ row }) => <div className="font-semibold italic">{format(row.original.fin, "dd/MM/yyyy hh:mm", { locale: fr })} </div>,
	},
	{
		accessorKey: "owner",
		header: "Agent",
		cell: ({ row }) => (
			<div className="flex flex-col">
				<span>
					{row.original.property?.owner?.firstName} {row.original.property?.owner?.lastName}
				</span>
				<span>Contact : {row.original.property?.owner?.contact}</span>
				<span>Agence : {row.original.property?.agency?.title ?? "Non"}</span>
			</div>
		),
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
