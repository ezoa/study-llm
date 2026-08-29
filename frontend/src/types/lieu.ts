export interface Lieu {
	place_id: number;
	licence: string;
	osm_type: string;
	osm_id: number;
	lat: string;
	lon: string;
	class: string;
	type: string;
	place_rank: number;
	importance: number;
	addresstype: string;
	name: string;
	display_name: string;
	coordinate: { lat: number; lng: number };
	address: {
		highway?: string;
		road?: string;
		residential?: string;
		suburb?: string;
		city?: string;
		state?: string;
		"ISO3166-2-lvl4"?: string;
		country?: string;
		country_code?: string;
	};
	boundingbox: string[];
}
