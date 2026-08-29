import { ROUTER } from "@/lib/router";
import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { CreateVisite, VisiteDto } from "@/types/visite";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { AlertCircle, AlertTriangle, CalendarCheck, CheckCircle, Clock, LogIn, MapPin, User, X } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";

interface VisiteExistModalProps {
	oldVisit: VisiteDto;
	newVisit: CreateVisite;
	handleContinue: () => void;
}

export const VisiteExistModal: React.FC<VisiteExistModalProps> = ({ newVisit, handleContinue, oldVisit }) => {
	const { hideModal } = useDefaultModalStore();
	const router = useRouter();

	const onHome = () => {
		router.push(ROUTER.CONNEXION);
	};
	const onVisit = () => {
		router.push(ROUTER.USER_VISITES);
	};
	return (
		<div className="relative p-6">
			{/* Close Button */}
			<button onClick={() => hideModal()} className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors">
				<X size={20} />
			</button>

			{/* Warning Icon */}
			<div className="text-center mb-6">
				<div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
					<AlertTriangle className="w-12 h-12 text-amber-600" />
				</div>
				<h2 className="text-2xl font-bold text-gray-900 mb-2">Une visite similaire existe</h2>
				<p className="text-gray-600">Nous avons trouvé une visite similaire parmis vos visites</p>
			</div>

			{/* Existing Reservation */}
			<div className="bg-amber-50 rounded-xl p-4 mb-4">
				<div className="flex items-center gap-2 mb-2">
					<AlertCircle className="w-5 h-5 text-amber-600" />
					<h3 className="font-semibold text-gray-900">Visite trouvée</h3>
				</div>
				<div className="space-y-2">
					<div className="flex items-center gap-3 text-gray-700">
						<CalendarCheck className="w-5 h-5 text-amber-600" />
						<span>{format(oldVisit.wishDate, "dd MMM yyyy", { locale: fr })}</span>
					</div>

					<div className="flex items-center gap-3 text-gray-700">
						<MapPin className="w-5 h-5 text-amber-600" />
						<span>{oldVisit.property?.address?.display_name}</span>
					</div>
				</div>
			</div>

			{/* New Reservation */}
			<div className="bg-gray-50 rounded-xl p-4 mb-6">
				<div className="flex items-center gap-2 mb-2">
					<AlertCircle className="w-5 h-5 text-blue-600" />
					<h3 className="font-semibold text-gray-900">Nouvelle visite</h3>
				</div>
				<div className="space-y-2">
					<div className="flex items-center gap-3 text-gray-700">
						<CalendarCheck className="w-5 h-5 text-blue-600" />
						<span>{format(newVisit.wishDate, "dd MMM yyyy", { locale: fr })}</span>
					</div>
					<div className="flex items-center gap-3 text-gray-700">
						<MapPin className="w-5 h-5 text-blue-600" />
						<span>{oldVisit.property?.address?.display_name}</span>
					</div>
				</div>
			</div>

			{/* Warning Message */}
			<div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700 mb-6">
				<p>Voulez vous poursuivre avec la nouvelle visite ? Vous pouvez toujours modifier ou annuler vos visites plus tard.</p>
			</div>

			{/* Action Buttons */}
			<div className="flex gap-3">
				<button onClick={() => hideModal()} className="flex-1 bg-white border border-gray-300 text-gray-700 py-2.5 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors">
					Annuler
				</button>
				<button
					onClick={handleContinue}
					className="flex-1 bg-amber-600 text-white py-2.5 px-4 rounded-lg font-medium hover:bg-amber-700 transform transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]">
					Continuer
				</button>
			</div>

			{/* Support Link */}
			<p className="text-center text-sm text-gray-500 mt-4">
				Besoin d&apos;aide?{" "}
				<a href="#" className="text-green-600 hover:text-green-700 font-medium">
					Contacter le support
				</a>
			</p>
		</div>
	);
};
