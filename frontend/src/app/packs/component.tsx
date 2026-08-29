import { LoadingWrapper } from "@/components/ui/LoadingWrapper";
import { useOfferTypesSelector } from "@/hooks/packs/useOfferTypesSelector";
import { IOfferDto, IOfferTypeDto } from "@/types/offer";
import { Check } from "lucide-react";

interface PeriodSelectorProps {
	onChange: (period: IOfferTypeDto) => void;
}


interface PricingTableProps {
	offer: IOfferDto;
	selectedType : IOfferTypeDto | undefined,
	highlighted: boolean,
	icon: any
}

export const PeriodSelector: React.FC<PeriodSelectorProps> = ({ onChange }) => {
	const { selectedPeriod, setSelectedPeriod, offerTypes, loading, hasError } = useOfferTypesSelector();

	return (
		<div className="inline-flex rounded-lg border border-gray-200 bg-white p-1 shadow-sm">
			<LoadingWrapper hasError={hasError} loading={loading}>
				{offerTypes.map((period) => (
					<button
						key={period.id}
						onClick={() => {
							setSelectedPeriod(period.id);
							onChange(period);
						}}
						className={`px-4 py-2 text-sm font-medium capitalize rounded-md transition-all ${
							selectedPeriod === period.id ? "bg-indigo-600 text-white" : "text-gray-700 hover:text-indigo-600"
						}`}>
						{period.title}
						{period.discountPercent && (
							<span className="ml-1.5 inline-flex items-center rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800"> Economise {period.discountPercent}%</span>
						)}
					</button>
				))}
			</LoadingWrapper>
		</div>
	);
};

export const PricingTable:React.FC<PricingTableProps> = ({ offer , selectedType , highlighted, icon: Icon, }) => {
	const getPriceForPeriod = () => {
		return offer.price - (offer.price * (selectedType?.discountPercent ? (selectedType?.discountPercent / 100) : 0 ))
	};


	return (
		<div className={`p-8 rounded-2xl ${highlighted ? "bg-gradient-to-br from-indigo-600 to-purple-700 text-white shadow-xl scale-105" : "bg-white shadow-lg"}`}>
			<div className="flex items-center gap-4 mb-4">
				<div className={`p-2 rounded-lg ${highlighted ? "bg-white/20" : "bg-indigo-100"}`}>
					<Icon className={`w-6 h-6 ${highlighted ? "text-white" : "text-indigo-600"}`} />
				</div>
				<h3 className="text-xl font-bold">{offer.title}</h3>
			</div>
			<div className="mb-6">
				<div className="flex items-end gap-1">
					<p className="text-3xl font-bold">{getPriceForPeriod()} FCFA</p>
					<span className={`${highlighted ? "text-indigo-100" : "text-gray-600"} mb-1`}>/{selectedType?.title} </span>
				</div>
				<p className={`${highlighted ? "text-indigo-100" : "text-gray-600"} mt-2`}>{offer.description}</p>
			</div>
			<ul className="space-y-4">
				<li className="flex items-center gap-3">
					<Check className={`w-5 h-5 ${highlighted ? "text-indigo-200" : "text-indigo-600"}`} />
					<span className={highlighted ? "text-indigo-100" : "text-gray-600"}>5 propriétés visibles </span>
				</li>
				<li className="flex items-center gap-3">
					<Check className={`w-5 h-5 ${highlighted ? "text-indigo-200" : "text-indigo-600"}`} />
					<span className={highlighted ? "text-indigo-100" : "text-gray-600"}>Valide pour 5 jours</span>
				</li>
			</ul>
			<button
				className={`w-full mt-8 py-3 px-6 rounded-lg font-semibold transition-all
		  ${highlighted ? "bg-white text-indigo-600 hover:bg-indigo-50" : "bg-indigo-600 text-white hover:bg-indigo-700"}`}>
				Choisir
			</button>
		</div>
	);
};
