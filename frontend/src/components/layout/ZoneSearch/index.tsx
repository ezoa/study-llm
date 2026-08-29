import { SVGProps } from "react";
import "./index.css";
import useZoneSearchStore from "@/store/useZoneSearch";
import { MapPin } from "lucide-react";
import { useZoneSearch } from "@/hooks/useZoneSearch";
import { LoadingWrapper } from "@/components/ui/LoadingWrapper";
import { LieuListe } from "./component";
interface ZoneSearchProps {}

export function MaterialSymbolsArrowForwardIosRounded(props: SVGProps<SVGSVGElement>) {
	return (
		<svg xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" viewBox="0 0 24 24" {...props}>
			<path
				fill="currentColor"
				d="m14.475 12l-7.35-7.35q-.375-.375-.363-.888t.388-.887t.888-.375t.887.375l7.675 7.7q.3.3.45.675t.15.75t-.15.75t-.45.675l-7.7 7.7q-.375.375-.875.363T7.15 21.1t-.375-.888t.375-.887z"></path>
		</svg>
	);
}



const ZoneSearch: React.FC<ZoneSearchProps> = () => {
	const { closePage } = useZoneSearchStore();
	const { handleInputChange, hasError, lieux, loading } = useZoneSearch();

	return (
		<div className="overlay">
			<div className="over-card flex flex-col pt-10">
				<div className="flex flex-row items-center justify-start mb-5 pl-3">
					<span className="cursor-pointer font-bold text-sm" onClick={closePage}>
						{" "}
						Fermer la recherche
					</span>
				</div>

				<div className="border-b border-black mt-2 flex justify-between items-center mx-3">
					<input onChange={handleInputChange} type="text" placeholder="Entrez quelque chose..." className=" outline-none py-2 text-sm w-full" />
					<MapPin size={18} />
				</div>

				<section className="overflow-y-scroll lg:overflow-y-hidden w-full px-3 pb-5">
					<LoadingWrapper hasError={hasError} loading={loading}>
						<LieuListe lieux={lieux} />
					</LoadingWrapper>
				</section>
			</div>
		</div>
	);
};

export default ZoneSearch;