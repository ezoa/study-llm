import { IAgency } from "@/types/agency";
import { Pencil } from "lucide-react";
import { useAgencyUsersTable } from "../hooks/useAgencyUsersTable";
import { renderTable, rendertableFooter, renderTableHeader } from "@/lib/table.utils";
import TableSkeleton from "@/components/ui/TableSkeleton";

interface UsersAgenceProps {
	agence: IAgency;
	toggleEdit?: () => void;
}

export const UsersAgence: React.FC<UsersAgenceProps> = ({ agence, toggleEdit }) => {
	const { columns, loading, table } = useAgencyUsersTable();
	return (
		<div className="flex flex-col relative">
			<h2 className="font-semibold text-xl underline mb-5">Agents</h2>

			<section className="">
				{!loading && (
					<section className="w-full">
						{renderTable(table, columns)}
						{rendertableFooter(table)}
					</section>
				)}

				{loading && <TableSkeleton />}
			</section>
		</div>
	);
};
