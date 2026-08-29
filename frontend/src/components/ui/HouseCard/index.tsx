'use client';

import { ROUTER } from "@/lib/router";
import { Property } from "@/types/property";
import { Bath, Bed, UsersRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../carousel";
import { imgReplace } from "@/lib/utils";

interface HouseCardProps {
	property?: Property;
}

const renderTitle = (title?: string) => {
	if (!title) return "Maison disponible";

	if (title.length > 33) {
		const slicedTitle = title.slice(0, 30);
		return slicedTitle + "...";
	}
	return title;
};
const HouseCard: React.FC<HouseCardProps> = ({ property }) => {
	const router = useRouter();

	const goToDetail = () => {
		router.push(ROUTER.HOUSE_DETAIL(`${property?.id}`));
	};
	return (
		<div className="flex flex-col cursor-pointer">
			<div className="rounded-xl w-full h-[200px] mb-2 ">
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
					<CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full bg-gray-200" />
					<CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full bg-gray-200" />
				</Carousel>
			</div>
			<div className="flex flex-col" onClick={goToDetail}>
				<div className="flex flex-row justify-between items-center">
					<p className="text-semibold">{renderTitle(property?.title)}</p>
					<p>132 vues</p>
				</div>
				<p className="text-sm  text-gray-400">{property?.address?.display_name ?? "..."}</p>
				<div className="flex flex-row justify-between items-center mt-2">
					<div className="flex flex-row items-center gap-2 border rounded-full py-2 px-3">
						<p className="flex flex-row items-center gap-1">
							<Bed size={18} />
							<span className="font-bold">{property?.bedrooms}</span>
						</p>
						<p className="flex flex-row items-center gap-1">
							<Bath size={18} />
							<span className="font-bold">{property?.bathrooms}</span>
						</p>
						<p className="flex flex-row items-center gap-1">
							<UsersRound size={15} />
							<span className="font-bold">2</span>
						</p>
					</div>
					<p className="font-bold"> {property?.price}  {property?.rentalMode ? `Fcfa/${property?.rentalMode}` : `Fcfa` }</p>
				</div>
			</div>
		</div>
	);
};

export default HouseCard;
