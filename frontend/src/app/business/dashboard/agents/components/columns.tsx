import { IAgentDto } from "@/types/user";
import { Button } from "@/components/ui/shadcn/button";
import { Checkbox } from "@/components/ui/shadcn/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/shadcn/dropdown-menu";
import { ColumnDef, Table } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";

type RowHandlerType = (props: IAgentDto) => void;

type ActionsDropdownProps = {
  updateAction: RowHandlerType;
  deleteAction: RowHandlerType;
  updateTypeAction?: RowHandlerType;
  detailAction?: RowHandlerType;
};

export const columns: (data: ActionsDropdownProps) => ColumnDef<IAgentDto>[] = ({ updateAction, deleteAction, updateTypeAction, detailAction }) => [
  {
    id: "select",
    header: ({ table }: { table: Table<IAgentDto> }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
        onCheckedChange={(value: boolean) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }: { row: any }) => <Checkbox checked={row.getIsSelected()} onCheckedChange={(value: boolean) => row.toggleSelected(!!value)} aria-label="Select row" />,
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "firstName",
    header: "Prénom",
    cell: ({ row }: { row: any }) => <div>{row.getValue("firstName")}</div>,
  },
  {
    accessorKey: "lastName",
    header: "Nom",
    cell: ({ row }: { row: any }) => <div>{row.getValue("lastName")}</div>,
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }: { row: any }) => <div>{row.getValue("email")}</div>,
  },
  {
    accessorKey: "contact",
    header: "Téléphone",
    cell: ({ row }: { row: any }) => <div>{row.original.contact}</div>,
  },
  {
    accessorKey: "experience",
    header: "Expérience",
    cell: ({ row }: { row: any }) => (
      <div className="max-w-xs truncate" title={row.original.experience}>
        {row.original.experience || "-"}
      </div>
    ),
  },
  {
    accessorKey: "specializations",
    header: "Spécialisations",
    cell: ({ row }: { row: any }) => (
      <div className="max-w-xs">
        {row.original.specializations && row.original.specializations.length > 0 ? (
          <div className="flex flex-wrap gap-1">
            {row.original.specializations.map((spec: string, index: number) => (
              <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                {spec}
              </span>
            ))}
          </div>
        ) : (
          "-"
        )}
      </div>
    ),
  },
  {
    accessorKey: "createdAt",
    header: "Date d'ajout",
    cell: ({ row }: { row: any }) => <div>{row.getValue("createdAt") ? String(row.getValue("createdAt")).slice(0, 10) : ""}</div>,
  },
  {
    accessorKey: "userType",
    header: "Rôle",
    cell: ({ row }: { row: any }) => (
      <div className={`px-2 py-1 rounded-full text-xs font-medium ${
        row.original.userType === 'ADMIN_AGENCY'
          ? "bg-blue-100 text-blue-800" 
          : "bg-gray-100 text-gray-800"
      }`}>
        {row.original.userType === 'ADMIN_AGENCY' ? "Admin" : "Agent"}
      </div>
    ),
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }: { row: any }) => {
      const agent = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Ouvrir le menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => updateAction(agent)}>
              Modifier
            </DropdownMenuItem>
            {updateTypeAction && (
              <DropdownMenuItem onClick={() => updateTypeAction(agent)}>
                {agent.userType === 'ADMIN_AGENCY' ? 'Rétrograder en Agent' : 'Promouvoir Admin'}
              </DropdownMenuItem>
            )}
            {detailAction && (
              <DropdownMenuItem onClick={() => detailAction(agent)}>
                Voir détails
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => deleteAction(agent)} className="text-red-600">
              Supprimer
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
]; 