"use client";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L, { LatLng } from "leaflet";

import { useEffect, useRef, useState } from "react";
import "./index.css";
import useZoneSearchStore from "@/store/useZoneSearch";
import useZoneSearchSelect from "@/store/useZoneSearchSelectStore";
interface ZoneSearchProps {}

const customIcon = new L.Icon({
	iconRetinaUrl: "/images/marker-icon-2x.png",
	iconUrl: "/images/marker-icon.png",
	shadowUrl: "/images/marker-shadow.png",
	iconSize: [25, 41],
	iconAnchor: [12, 41],
	popupAnchor: [1, -34],
	shadowSize: [41, 41],
});

const centerCoordinates = new L.LatLng(7.611751, -7.868512);

interface LocationMarkerProps {
	position: L.LatLng | null;
	setPosition: (position: L.LatLng) => void;
}

const LocationMarker: React.FC<LocationMarkerProps> = ({ position, setPosition }) => {
	const map = useMapEvents({
		click(e) {
			setPosition(e.latlng);
			console.log("Map clicked at:", e.latlng);
		},
	});

	return position === null ? null : (
		<Marker position={position} icon={customIcon}>
			<Popup>
				You clicked here at: <br />
				Lat: {position.lat.toFixed(4)}, <br />
				Lng: {position.lng.toFixed(4)} <br />
			</Popup>
		</Marker>
	);
};

const MapPinSelector: React.FC<ZoneSearchProps> = () => {
	const { toggleMap } = useZoneSearchStore();
	const { selectedLieu , select } = useZoneSearchSelect();
	const mapRef = useRef<L.Map>(null);
	const [position, setPosition] = useState<LatLng>(centerCoordinates);
	const [clicked, setClicked] = useState<boolean>(false);
	const [error, setError] = useState<boolean>(false);

	useEffect(() => {
		console.log("MAP == ", mapRef, position);
		if (selectedLieu && selectedLieu.lat) {
			console.log("MAP == dans la condition", position);
			const newPosition: LatLng = new LatLng(Number(selectedLieu.lat), Number(selectedLieu.lon));
			setPosition(newPosition);
		}
	}, [selectedLieu]);

	useEffect(() => {
		console.log("MAP == Effect on position", mapRef, position);
		if (mapRef.current) {
			mapRef.current.setView(position, mapRef.current.getZoom());
		}
	}, [position]);

	const onSubmit = () => {
		if (!clicked) {
			setError(true);
		} else {
			setError(false);
			const { lat, lng } = position;
			selectedLieu!.coordinate = { lat, lng };
			console.log("Final selected Lieu :: ", selectedLieu);
			select(Object.assign({}, selectedLieu!))
			toggleMap()
		}
	};

	return (
		<div className="overlay">
			<div className="over-card flex flex-col pt-10">
				<div className="flex flex-row items-center justify-start mb-5 pl-3">
					<span className=" text-lg">Veuillez preciser le lieu</span>
				</div>

				<section className="h-[500px] sm:min-h-full w-full px-3 pb-5">
					<MapContainer ref={mapRef} center={position} zoom={25} style={{ height: "100%", width: "100%" }}>
						<TileLayer
							attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
							url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
						/>

						<LocationMarker
							position={clicked ? position : null}
							setPosition={(data) => {
								setPosition(data);
								setClicked(true);
							}}
						/>
					</MapContainer>
				</section>

				{error && <p className="text-red-600 font-semibold mx-auto border border-red-600 p-2 ">Veuillez selectionner un point sur la map</p>}
				<button onClick={onSubmit} type="button" className="w-full  bg-black text-white p-4 mt-auto font-semibold rounded-b-lg">
					Valider
				</button>
			</div>
		</div>
	);
};

export default MapPinSelector;
