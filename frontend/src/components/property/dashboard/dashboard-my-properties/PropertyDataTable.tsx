import CustomImage from "@/components/common/CustomImage";
import { useUserPropertyService } from "@/services/user-property.service";
import { PropertyFormData } from "@/types/property";
import Image from "next/image";
import Link from "next/link";
import { Tooltip as ReactTooltip } from "react-tooltip";
import PropertyTableSkeleton from "./Property-table-skeleton";

interface PropertyDataTableProps {
  properties: PropertyFormData[];
  currentPage: number;
  totalPages: number;
  onDelete: (propertyId: string) => void;
  isLoading: boolean;
}

const PropertyDataTable = ({
  properties,
  currentPage,
  totalPages,
  onDelete,
  isLoading,
}: PropertyDataTableProps) => {
  const { deleteProperty } = useUserPropertyService();

  const handleDelete = async (propertyId: string) => {
    try {
      await deleteProperty(propertyId);
      onDelete(propertyId);
    } catch (error) {
      console.error("Error deleting property:", error);
    }
  };

  if (isLoading) {
    return <PropertyTableSkeleton />;
  }

  if (!properties || properties.length === 0) {
    return (
      <div className="row justify-content-center">
        <div className="col-xl-8 col-lg-10 col-md-12">
          <div className="d-flex flex-column align-items-center py-5">
            <div
              style={{ position: "relative", width: "200px", height: "200px" }}
            >
              <Image
                src="/images/no-data.svg"
                alt="No Data"
                fill
                className="img-fluid mb-4"
                sizes="200px"
              />
            </div>
            <h4 className="mb-3">Aucune propriété disponible</h4>
            <p className="mb-4">
              Il semble qu'il n'y ait aucune propriété à afficher pour le
              moment.
            </p>
            <Link href={"/dashboard-add-property"} className="ud-btn btn-thm">
              Ajouter une nouvelle propriété
              <i className="fal fa-arrow-right-long"></i>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <table className="table-style3 table at-savesearch">
      <thead className="t-head">
        <tr>
          <th scope="col">Titre de l'annonce</th>
          <th scope="col">Date de publication</th>
          <th scope="col">Adresse</th>
          <th scope="col">Action</th>
        </tr>
      </thead>
      <tbody className="t-body">
        {properties.map((property) => (
          <tr key={property.id}>
            <th scope="row">
              <div className="listing-style1 dashboard-style d-xxl-flex align-items-center mb-0">
                <div className="list-thumb">
                  <CustomImage
                    src={property.images[0]}
                    alt={property.title}
                    width={110}
                    height={94}
                    className="w-100 cover"
                  />
                </div>
                <div className="list-content py-0 p-0 mt-2 mt-xxl-0 ps-xxl-4">
                  <div className="h6 list-title">
                    <Link href={`/single-v1/${property.id}`}>
                      {property.title}
                    </Link>
                  </div>
                  <div className="list-price">
                    <a href="#">{property.price} FCFA</a>
                  </div>
                </div>
              </div>
            </th>
            <td className="vam">{property.createdAt}</td>
            <td className="vam">Adresse non disponible</td>
            <td className="vam">
              <div className="d-flex">
                <button
                  className="icon"
                  style={{ border: "none" }}
                  data-tooltip-id={`edit-${property.id}`}
                >
                  <span className="fas fa-pen fa" />
                </button>
                <button
                  className="icon"
                  style={{ border: "none" }}
                  data-tooltip-id={`delete-${property.id}`}
                  onClick={() => handleDelete(property.id)}
                >
                  <span className="flaticon-bin" />
                </button>

                <ReactTooltip
                  id={`edit-${property.id}`}
                  place="top"
                  content="Modifier"
                />
                <ReactTooltip
                  id={`delete-${property.id}`}
                  place="top"
                  content="Supprimer"
                />
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default PropertyDataTable;
