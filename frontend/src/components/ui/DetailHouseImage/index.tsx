import { imgReplace } from "@/lib/utils";
import { useEffect } from "react";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";

interface DetailHouseImageProps {
	images?: string[];
}

const DetailHouseImage: React.FC<DetailHouseImageProps> = ({ images }) => {
	useEffect(() => {
		Fancybox.bind("[data-fancybox]", {
			// Options can go here
			Thumbs: true,
			Toolbar: {
				display: {
					left: ["infobar"],
					middle: ["zoomIn", "zoomOut", "toggle1to1", "rotateCCW", "rotateCW"],
					right: ["slideshow", "thumbs", "close"],
				},
			},
		});

		return () => {
			Fancybox.destroy();
		};
	}, []);
	if (!images) {
		return <div className="w-full grid place-items-center bg-slate-700 rounded-xl h-[200px] text-lg font-semibold">pas d'images</div>;
	}
	const sizeOfImage = images?.length;
	if (sizeOfImage == 1) {
		const url = images[0];
		return (
			<div className="w-full">
				<img src={imgReplace(url)} alt={url || "Property main view"} className="w-full h-[300px] sm:h-[600px] object-cover rounded-xl" />
			</div>
		);
	}

	if (sizeOfImage == 2) {
		const url1 = images[0];
		const url2 = images[1];
		return (
			<div className="w-full  grid grid-cols-1 md:grid-cols-2 gap-1">
				<div className="relative">
					<img src={imgReplace(url1)} alt={url1 || "Property main view"} className="w-full h-[300px] sm:h-[400px] md:h-[600px] object-cover rounded-xl" />
					{/* Mobile-only "see more" icon */}
					<div className="md:hidden absolute bottom-2 right-2 bg-white text-white p-[1px] rounded-lg">
						<img src={imgReplace(url2)} alt={url2 || "Property main view"} className="h-[50px] object-cover rounded-lg" />
					</div>
				</div>

				{/* Second image - hidden on mobile */}
				<img src={imgReplace(url2)} alt={url2 || "Property main view"} className="hidden md:block w-full h-[300px] sm:h-[400px] md:h-[600px] object-cover rounded-xl" />
			</div>
		);
	}

	const url1 = images[0];
	const url2 = images[1];
	const url3 = images[2];

	if (sizeOfImage == 3) {
		return (
			<div className="w-full grid grid-cols-1 md:grid-cols-6 place-content-stretch gap-2 ">
				<div className="relative col-span-4 ">
					<a href={imgReplace(url1)} data-fancybox="gallery">
						<div className="w-full h-[300px] sm:h-[400px] md:h-[500px] bg-cover bg-center rounded-xl" style={{ backgroundImage: `url(${imgReplace(url1)})` }}></div>
					</a>

					{/* Mobile-only "see more" icon */}
					<div className="md:hidden absolute bottom-2 right-2 bg-white text-white p-[1px] rounded-lg">
						<div className="h-[50px] w-[50px] bg-cover bg-center rounded-lg" style={{ backgroundImage: `url(${imgReplace(url2)})` }}></div>
					</div>
				</div>

				<div className="hidden md:block col-span-2 flex flex-col justify-between gap-2">
					<a href={imgReplace(url2)} data-fancybox="gallery">
						<div className="w-full h-[295px] sm:h-[395px] md:h-[248px] bg-cover bg-center rounded-xl" style={{ backgroundImage: `url(${imgReplace(url2)})` }}></div>
					</a>
					<div className="my-1"></div>
					<a href={imgReplace(url3)} data-fancybox="gallery">
						<div className="w-full h-[295px] sm:h-[395px] md:h-[248px] bg-cover bg-center rounded-xl" style={{ backgroundImage: `url(${imgReplace(url3)})` }}></div>
					</a>
				</div>
			</div>
		);
	}

	return (
		<div className="w-full grid grid-cols-1 md:grid-cols-6 gap-2 place-content-stretch">
			<div className="relative col-span-4">
				<a href={imgReplace(url1)} data-fancybox="gallery">
				<div className="w-full h-[300px] sm:h-[400px] md:h-[500px] bg-cover bg-center rounded-xl" style={{ backgroundImage: `url(${imgReplace(url1)})` }}></div>
				</a>
				{/* Mobile-only "see more" icon */}
				<div className="md:hidden absolute bottom-2 right-2 bg-white text-white p-[1px] rounded-lg">
					<img src={imgReplace(url2)} alt={url2 || "Property main view"} className="h-[50px] object-cover rounded-lg" />
				</div>
			</div>

			<div className="hidden md:block col-span-2 flex flex-col justify-between gap-2">
				<a href={imgReplace(url2)} data-fancybox="gallery">
				<div className="w-full h-[295px] sm:h-[395px] md:h-[248px] bg-cover bg-center rounded-xl" style={{ backgroundImage: `url(${imgReplace(url2)})` }}></div>
				</a>
				<div className="my-1"></div>
				<a href={imgReplace(url3)} data-fancybox="gallery">
					<div className="relative">
						<div className="w-full h-full absolute bg-black/60 rounded-xl grid place-items-center text-white text-xl">+ {images.length - 2} photo(s)</div>
						<div className="w-full h-[295px] sm:h-[395px] md:h-[248px] bg-cover bg-center rounded-xl" style={{ backgroundImage: `url(${imgReplace(url3)})` }}></div>
					</div>
				</a>
				{images.slice(3).map((url, index) => (
					<a key={index + 3} href={imgReplace(url)} data-fancybox="gallery" className="hidden" />
				))}
			</div>
		</div>
	);
};

export default DetailHouseImage;
