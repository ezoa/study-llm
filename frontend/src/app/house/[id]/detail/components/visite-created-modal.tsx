import { ROUTER } from "@/lib/router";
import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { VisiteDto } from "@/types/visite";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { CalendarCheck, CheckCircle, Clock, LogIn, MapPin, User, X } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";

interface VisiteCreatedModalProps {
	visit: VisiteDto;
}

export const VisiteCreatedModal: React.FC<VisiteCreatedModalProps> = ({ visit }) => {
	const { hideModal } = useDefaultModalStore();
	const router = useRouter();

	const onHome = () => {
		router.push(ROUTER.CONNEXION);
	};
	const onVisit = () => {
		router.push(ROUTER.USER_VISITES);
	};
	return (
		<div className="relative p-3">
			{/* Close Button */}
			<button onClick={() => hideModal()} className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors">
				<X size={20} />
			</button>

			{/* Success Icon */}
			<div className="text-center mb-6">
				<div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
					<CheckCircle className="w-12 h-12 text-green-600" />
				</div>
				<h2 className="text-2xl font-bold text-gray-900 mb-2">Visite Confirmée!</h2>
				<p className="text-gray-600">Ta demande de visite a été enregistrée avec succes</p>
			</div>

			{/* Reservation Details */}
			<div className="bg-gray-50 rounded-xl p-4 mb-6">
				<h3 className="font-semibold text-gray-900 mb-3">Details de la visite</h3>
				<div className="space-y-3">
					<div className="flex items-center gap-3 text-gray-700">
						<CalendarCheck className="w-5 h-5 text-green-600" />
						<span>{format(visit.wishDate, "dd MMM yyyy", { locale: fr })}</span>
					</div>
					<div className="flex items-center gap-3 text-gray-700">
						<User className="w-5 h-5 text-green-600" />
						<span>Responsable de la visite : {visit.userInfo?.lastName}</span>
					</div>
					<div className="flex items-center gap-3 text-gray-700">
						<User className="w-5 h-5 text-green-600" />
						<span>Contact : {visit.userInfo?.contact}</span>
					</div>
					<div className="flex items-center gap-3 text-gray-700">
						<MapPin className="w-5 h-5 text-green-600" />
						<span>{visit.property?.address?.display_name}</span>
					</div>
				</div>
			</div>

			{/* Additional Information */}
			<div className="space-y-4">
				<div className="bg-green-50 rounded-lg p-4 text-sm text-green-700">
					<p className="font-medium mb-2">Quoi savoir ?</p>
					<ul className="list-disc list-inside space-y-1">
						<li>Vous avez tous les details de votre reservation dans votre espace</li>
						<li className="font-bold">veuillez prevenir ou annuler la visite une journée en avance en cas d&apos;empêchement</li>
						<li>Vous pouvez l&apos;ajouter a votre calendrier Google en un seul click</li>
					</ul>
				</div>

				{/* Action Buttons */}
				<div className="flex gap-3">
					<button onClick={() => onHome()} className="flex-1 bg-white border border-gray-300 text-gray-700 py-2.5 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors">
						Retour a l&apos;accueil
					</button>
					<button
						onClick={() => onVisit()}
						className="flex-1 bg-green-600 text-white py-2.5 px-4 rounded-lg font-medium hover:bg-green-700 transform transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]">
						Voir ma visite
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
		</div>
	);
};
