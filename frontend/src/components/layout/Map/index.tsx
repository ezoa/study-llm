"use client"; // Required for client-side components in Next.js 13+

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import * as L from "leaflet";
import { LocationObject, Property } from "@/types/property";
import { useEffect } from "react";
interface MyMapProps {
	property: Property | undefined;
}
// Fix for default marker icons in Next.js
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

const Map: React.FC<MyMapProps> = ({ property }) => {
	if (!property) {
		return (
			<div className="w-full h-[250px] grid grid-items-center">
				<h2>Map en cours de chargement ...</h2>
			</div>
		);
	}

	const position = property?.coordinates ? new L.LatLng(property.coordinates.latitude, property.coordinates.longitude) : centerCoordinates;

	return (
		<MapContainer center={position} zoom={25} style={{ height: "100%", width: "100%" }}>
			<TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
			{property.coordinates && (
				<Marker position={position} icon={customIcon}>
					<Popup>{renderProperty(property)}</Popup>
				</Marker>
			)}
		</MapContainer>
	);
};

function renderProperty(property: Property) {
	return <div></div>;
}

export default Map;
