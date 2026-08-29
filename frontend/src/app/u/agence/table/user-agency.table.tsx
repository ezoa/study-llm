import { Button } from "@/components/ui/shadcn/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/shadcn/dropdown-menu";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import { IUserDto } from "@/types/user";
import { UserAgencyStatus } from "@/types/enums/user-agency-status.enum";
import { imgReplace } from "@/lib/utils";

type RowHandlerType = (props: IUserDto) => void;

interface ActionsDropdownProps {
	refuserAction: RowHandlerType;
    accepterAction: RowHandlerType;
    upToAdminAction: RowHandlerType;
    downToAgentAction: RowHandlerType;
}
export const columns: (data: ActionsDropdownProps) => ColumnDef<IUserDto>[] = ({ accepterAction, refuserAction,downToAgentAction, upToAdminAction }) => [
	{
		accessorKey: "photo",
		header: "Image",
		cell: ({ row }) =>
			row.original?.photo ? (
				<div className="w-[120px] h-[80px] rounded bg-cover bg-center" style={{ backgroundImage: `url(${imgReplace(row.original?.photo)})` }} />
			) : (
				<div className="w-[120px] h-[80px] rounded bg-gray-600 grid place-items-center text-white">pas d&apos;image</div>
			),
	},
	{
		accessorKey: "firstName",
		header: "Noms",
		cell: ({ row }) => (
			<div className="">
				{row.original.lastName} {row.getValue("firstName")}
			</div>
		),
	},
	{
		accessorKey: "contact",
		header: "Contact",
		cell: ({ row }) => (
			<div className="flex flex-col">
				<p>Contact : {row.getValue("contact")}</p>
				<p>Email : {row.original.email}</p>
			</div>
		),
	},

	{
		accessorKey: "adminAgency",
		header: "Statut",
		cell: ({ row }) => <div className="font-bold italic ">{(row.original as any).adminAgency ? "Admin" : "Agent"}</div>,
	},
	{
		accessorKey: "agencyStatus",
		header: "Statut de l&apos;adhesion",
		cell: ({ row }) => <div className="font-bold italic ">{(row.original as any).agencyStatus}</div>,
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
							{(row.original as any).agencyStatus != UserAgencyStatus.ACCEPTED && <DropdownMenuItem onClick={() => accepterAction(row.original)}>Accepter la demande</DropdownMenuItem>}
                            {(row.original as any).agencyStatus != UserAgencyStatus.REFUSED && <DropdownMenuItem onClick={() => refuserAction(row.original)}>Retirer de l&apos;agence</DropdownMenuItem>}

							<DropdownMenuSeparator />
							{(row.original as any).agencyStatus == UserAgencyStatus.ACCEPTED 
                            && !(row.original as any).adminAgency
                            && <DropdownMenuItem onClick={() => upToAdminAction(row.original)}>Nommer comme admin</DropdownMenuItem>}
                            {(row.original as any).agencyStatus == UserAgencyStatus.ACCEPTED 
                            && (row.original as any).adminAgency
                            && <DropdownMenuItem onClick={() => downToAgentAction(row.original)}>Retirer l&apos;administration</DropdownMenuItem>}
                            
						</DropdownMenuContent>
					</DropdownMenu>
				</>
			);
		},
	},
];
