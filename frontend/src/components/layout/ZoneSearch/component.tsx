import useZoneSearchSelect from "@/store/useZoneSearchSelectStore";
import useZoneSearchStore from "@/store/useZoneSearch";
import { Lieu } from "@/types/lieu";

interface LieuListeProps {
	lieux: Lieu[];
}
export const renderLieuButton = (lieu: Lieu, onCLick: (item: Lieu) => void) => {
	return (
		<div key={lieu.osm_id} className="border-b py-3" onClick={() => onCLick(lieu)}>
			<p className="font-semibold">{lieu.display_name}</p>
			<p className="text-gray-400">{lieu.name}</p>
		</div>
	);
};


export const LieuListe: React.FC<LieuListeProps> = ({ lieux }) => {
	const { select } = useZoneSearchSelect();
	const { closePage } = useZoneSearchStore();
	const onCLick = (item: Lieu) => {
		select(item);
		closePage();
        // redirect to all pages
	};

	return <>{lieux.map((item) => renderLieuButton(item, onCLick))}</>;
};