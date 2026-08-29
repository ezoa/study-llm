'use client';

import ZoneSearch from "@/components/layout/ZoneSearch";
import MapPinSelector from "@/components/layout/ZoneSearch/map";
import useZoneSearchStore from "@/store/useZoneSearch";
import useZoneSearchSelect from "@/store/useZoneSearchSelectStore";
import { Lieu } from "@/types/lieu";
import { useEffect } from "react";

interface AddressButtonFormProps {
	onChange: (data: Lieu) => void;
}

const AddressButtonForm: React.FC<AddressButtonFormProps> = ({ onChange }) => {
	const { isDisplayed: isZoneDisplayed, isMapDisplayed, openPage: openZone } = useZoneSearchStore();
	const { selectedLieu } = useZoneSearchSelect();

	useEffect(() => {
		console.log("lieu selected is ::  ", selectedLieu);
		if (selectedLieu) {
			onChange(selectedLieu);
		}
	}, [selectedLieu]);
	return (
		<>
			{isZoneDisplayed && <ZoneSearch />}
			{isMapDisplayed && <MapPinSelector />}
			<button type="button" onClick={openZone} className="px-3 py-1.5 rounded-lg w-full border-2 shadow ">
				{!selectedLieu && <span className="font-semibold">Preciser la zone</span>}
				{selectedLieu && <span className="font-semibold">{selectedLieu.display_name}</span>}
			</button>
		</>
	);
};

export default AddressButtonForm;
