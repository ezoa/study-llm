import { IAgency } from "@/types/agency";
import { Pencil } from "lucide-react";

interface AccueilAgenceProps {
	agence: IAgency;
	toggleEdit?: () => void;
}

export const AccueilAgence: React.FC<AccueilAgenceProps> = ({agence, toggleEdit}) => {
	return (
		<div className="flex flex-col relative">
			<button onClick={toggleEdit} className="cursor-pointer absolute right-2 rounded-full shadow px-3 py-2 font-semibold flex items-center gap-2 border">
				{" "}
				<span>Modifier</span> <Pencil size={17} />{" "}
			</button>
			<h2 className="font-semibold text-xl underline mb-5">Accueil</h2>
			
			<div className="grid grid-cols-5">
				<span className="col-span-2">Nom :</span>
				<span className="font-semibold col-span-3">{agence.title}</span>
				<span className="col-span-2">Contact : </span>
				<span className="font-semibold col-span-3">{agence.contact ?? "Non défini"}</span>
				<span className="col-span-2">Email :</span>
				<span className="font-semibold col-span-3">{agence.email ?? "Non défini"}</span>
				<span className="col-span-2">Date d&apos;etablissement :</span>
				<span className="font-semibold col-span-3">{agence.establismentDate ?? "Non défini"}</span>
			</div>
			

			<div className="mt-10">
				<p>Description</p>
				<p className="mt-2">
					{agence.description ?? "Aucune description"}
				</p>
			</div>
		</div>
	);
};
