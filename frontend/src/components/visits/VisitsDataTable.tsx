import { Visit } from "@/types/property";
import { format } from "path";

// components/visits/VisitsDataTable.tsx
interface VisitsDataTableProps {
  visits: Visit[];
  onDelete: (id: string) => void;
  onEdit: (visit: Visit) => void;
  isLoading: boolean;
}

export const statusColors = {
  new: "bg-blue-100 text-blue-800",
  accepted: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
  cancelled: "bg-gray-100 text-gray-800",
};

export const statusLabels = {
  new: "Nouvelle",
  accepted: "Acceptée",
  rejected: "Rejetée",
  cancelled: "Annulée",
};

const VisitsDataTable: React.FC<VisitsDataTableProps> = ({
  visits,
  onDelete,
  onEdit,
  isLoading,
}) => {
  if (isLoading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  if (!visits.length) {
    return (
      <div className="text-center py-5">
        <p>Aucune visite trouvée</p>
      </div>
    );
  }

  return (
    <table className="table-style3 table">
      <thead className="t-head">
        <tr>
          <th scope="col">Date de visite</th>
          <th scope="col">Demandeur</th>
          <th scope="col">Contact</th>
          <th scope="col">Statut</th>
          <th scope="col">Action</th>
        </tr>
      </thead>
      <tbody className="t-body">
        {visits.map((visit) => (
          <tr key={visit.id}>
            <td className="vam">
              {/* {format(new Date(visit.wishDate), "PPPp", { locale: fr })} */}
            </td>
            <td className="vam">
              {visit.userInfo.firstName} {visit.userInfo.lastName}
              <br />
              <small>{visit.userInfo.email}</small>
            </td>
            <td className="vam">{visit.userInfo.contact}</td>
            <td className="vam">
              <span className={`pending-style ${statusColors[visit.status]}`}>
                {statusLabels[visit.status]}
              </span>
            </td>
            <td className="vam">
              <div className="d-flex">
                <button className="icon me-2" onClick={() => onEdit(visit)}>
                  <span className="fas fa-pen"></span>
                </button>
                <button className="icon" onClick={() => onDelete(visit.id)}>
                  <span className="flaticon-bin"></span>
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default VisitsDataTable;
