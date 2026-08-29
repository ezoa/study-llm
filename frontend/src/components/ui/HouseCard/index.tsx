"use client";

import { ROUTER } from "@/lib/router";
import { Property } from "@/types/property";
import { Bath, Bed, Camera, LandPlot, UsersRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../carousel";
import { formatPrice, imgReplace } from "@/lib/utils";
import { useRef } from "react";
import { usePropertyFavorites } from "@/hooks/property/usePropertyFavorites";

interface HouseCardProps {
	property?: Property;
	userConnected: boolean;
}

const renderTitle = (title?: string) => {
	if (!title) return "Maison disponible";

	if (title.length > 33) {
		const slicedTitle = title.slice(0, 30);
		return slicedTitle + "...";
	}
	return title;
};


const renderLocation = (location?: string) => {
	if (!location) return "Adresse non disponible";

	if (location.length > 77) {
		const slicedlocation = location.slice(0, 74);
		return slicedlocation + "...";
	}
	return location;
};

const HouseCard: React.FC<HouseCardProps> = ({ property, userConnected }) => {
	const favClicked = useRef(false);
	const router = useRouter();
	const { fav, toggleFavorite } = usePropertyFavorites(userConnected, property);

	const addFav = () => {
		favClicked.current = true;
		toggleFavorite();
	};

	const goToDetail = () => {
		if (favClicked.current) {
			favClicked.current = false;
			return;
		}
		router.push(ROUTER.HOUSE_DETAIL(`${property?.id}`));
	};
	return (
		<div className="flex flex-col cursor-pointer text-[var(--primary-color)] hover:bg-[var(--light-color)] p-3 rounded-xl max-w-[310px] shadow-lg">
			<div className="rounded-xl w-full h-[200px] mb-2 relative ">
				<div className="absolute bottom-[10px] right-[10px] z-[50] bg-[var(--primary-color)]/70 px-3  py-2 rounded-lg text-white font-semibold text-xs flex items-center gap-1">
					<span>{property?.thumbnails?.length}</span>
					<span className="pb-[2px]">
						<Camera size={15} />
					</span>
				</div>
				<div className="absolute bottom-[10px] left-[calc(90%/2)] z-[50] flex flex-row gap-1">
					<span className="w-[6px] h-[6px] bg-white/99 shadow rounded-full block"></span>
					<span className="w-[6px] h-[6px] bg-white/99 shadow rounded-full block"></span>
					<span className="w-[6px] h-[6px] bg-white/99 shadow rounded-full block"></span>
				</div>
				<Carousel
					className="w-full h-full"
					opts={{
						loop: true,
					}}>
					<CarouselContent>
						{property?.thumbnails?.map((url, index) => (
							<CarouselItem key={index}>
								<img src={imgReplace(url)} className="w-full h-[200px] rounded-xl object-cover " />
							</CarouselItem>
						))}
					</CarouselContent>
				</Carousel>
			</div>
			<div className="flex flex-col" onClick={goToDetail}>
				<p className="font-bold mb-2 text-lg flex flex-row justify-between">
					<span>
						{formatPrice(property?.price)} {property?.rentalMode ? `/${property?.rentalMode}` : ``}
					</span>
					<span onClick={addFav} className="cursor-pointer text-gray-400 hover:text-[var(--primary-color)] ">
						{fav && (
							<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
								<path
									fill="currentColor"
									d="m12 21l-1.45-1.3q-2.525-2.275-4.175-3.925T3.75 12.812T2.388 10.4T2 8.15Q2 5.8 3.575 4.225T7.5 2.65q1.3 0 2.475.55T12 4.75q.85-1 2.025-1.55t2.475-.55q2.35 0 3.925 1.575T22 8.15q0 1.15-.387 2.25t-1.363 2.412t-2.625 2.963T13.45 19.7z"
								/>
							</svg>
						)}
						{!fav && (
							<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
								<path
									fill="currentColor"
									d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3C4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5C22 5.42 19.58 3 16.5 3m-4.4 15.55l-.1.1l-.1-.1C7.14 14.24 4 11.39 4 8.5C4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5c0 2.89-3.14 5.74-7.9 10.05"
								/>
							</svg>
						)}
					</span>
				</p>

				<div className="flex flex-row justify-between items-center">
					<p className="text-semibold">{renderTitle(property?.title)}</p>
				</div>
				<p className="text-sm  text-gray-400 h-[40px]">{renderLocation(property?.address?.display_name )}</p>
				<div className="flex flex-row justify-between items-center mt-2">
					<div className="flex flex-row items-center gap-2 border rounded-full py-2 px-3">
						{  !property?.propertyType.displaySurfaceOnMiniature && (
							<>
								<p className="flex flex-row items-center gap-1">
									<Bed size={18} />
									<span className="font-bold">{property?.bedrooms}</span>
								</p>
								<p className="flex flex-row items-center gap-1">
									<Bath size={18} />
									<span className="font-bold">{property?.bathrooms}</span>
								</p>
							</>
						)}

						{ property?.propertyType.displaySurfaceOnMiniature && (
							<p className="flex flex-row items-center gap-2">
								<LandPlot  size={18} />
								<span className="font-bold">{property?.squareFootage} m²</span>
							</p>
						)}
					</div>
					<p>{property?.vues ?? 0} vues</p>
				</div>
			</div>
		</div>
	);
};

export default HouseCard;

/**
 * 	<CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full bg-gray-200" />
					<CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full bg-gray-200" />
 */
