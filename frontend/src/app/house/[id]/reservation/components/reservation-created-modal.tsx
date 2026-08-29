import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { CreateReservation } from "@/types/reservation";
import { CalendarCheck, CheckCircle, Clock, LogIn, MapPin, X } from "lucide-react";
import React from "react";

interface ReservationeUpdateModalProps {
	reservation: CreateReservation;
	onSubmit: (data : CreateReservation) => void
}

export const ReservationeUpdateModal: React.FC<ReservationeUpdateModalProps> = ({reservation , onSubmit}) => {
	const { hideModal } = useDefaultModalStore();


	const onCLick = () => {
		onSubmit(reservation);
	};

	return (
		<div className="relative p-6">
		{/* Close Button */}
		<button onClick={() => hideModal()} className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors">
			<X size={20} />
		</button>

		{/* Success Icon */}
		<div className="text-center mb-6">
			<div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
				<CheckCircle className="w-12 h-12 text-green-600" />
			</div>
			<h2 className="text-2xl font-bold text-gray-900 mb-2">Reservation Enregistrée!</h2>
			<p className="text-gray-600">Ta demande de reservation a été enregistrée avec succes</p>
		</div>

		{/* Reservation Details */}
		<div className="bg-gray-50 rounded-xl p-4 mb-6">
			<h3 className="font-semibold text-gray-900 mb-3">Reservation Details</h3>
			<div className="space-y-3">
				<div className="flex items-center gap-3 text-gray-700">
					<CalendarCheck className="w-5 h-5 text-green-600" />
					<span>Thursday, March 14, 2024</span>
				</div>
				<div className="flex items-center gap-3 text-gray-700">
					<Clock className="w-5 h-5 text-green-600" />
					<span>7:30 PM</span>
				</div>
				<div className="flex items-center gap-3 text-gray-700">
					<MapPin className="w-5 h-5 text-green-600" />
					<span>Table for 4 - Main Dining Room</span>
				</div>
			</div>
		</div>

		{/* Additional Information */}
		<div className="space-y-4">
			<div className="bg-green-50 rounded-lg p-4 text-sm text-green-700">
				<p className="font-medium mb-2">What's Next?</p>
				<ul className="list-disc list-inside space-y-1">
					<li>Confirmation email sent to your inbox</li>
					<li>Add to your calendar with one click</li>
					<li>Modify your reservation up to 24h before</li>
				</ul>
			</div>

			{/* Action Buttons */}
			<div className="flex gap-3">
				<button
					onClick={() => hideModal()}
					className="flex-1 bg-white border border-gray-300 text-gray-700 py-2.5 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors">
					Retour a l&apos;accueil
				</button>
				<button
					onClick={onCLick}
					className="flex-1 bg-green-600 text-white py-2.5 px-4 rounded-lg font-medium hover:bg-green-700 transform transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]">
					Modifier ma reservation
				</button>
			</div>

			{/* Support Link */}
			<p className="text-center text-sm text-gray-500 mt-4">
				Need to make changes?{" "}
				<a href="#" className="text-green-600 hover:text-green-700 font-medium">
					Contact support
				</a>
			</p>
		</div>
	</div>
	);
};
