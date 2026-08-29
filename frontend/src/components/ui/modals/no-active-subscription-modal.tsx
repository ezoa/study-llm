import { ROUTER } from "@/lib/router";
import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { useRouter } from "next/navigation";
import React from "react";

interface NoActiveSubscriptionProps {}

export const NoActiveSubscription: React.FC<NoActiveSubscriptionProps> = () => {
	const { hideModal } = useDefaultModalStore();
	const router = useRouter();

	const onClick = () => {
		hideModal();
		router.push(ROUTER.PACK);
	};

	const onCancel = () => {
		hideModal();
	};
	return (
		<div className="relative p-6">
			{/* Modal Header */}
			<div className="text-center mb-8">
				<div className="bg-indigo-100 rounded flex items-center justify-center mx-auto mb-4">
					<img src="/images/mustache-man-holding-tea-cup.svg" width={150} alt="" />
				</div>
				<h2 className="text-2xl font-bold text-gray-900 mb-2">Pas de souscription active</h2>
				<p className="text-gray-600">Tu peux prendre ou reactiver un pack ou enregistrer la propriété pour plus tard</p>
			</div>

			{/* Modal Body */}
			<div className="space-y-4">
				{/* Login Button */}
				<button
					onClick={onClick}
					className="cursor-pointer w-full bg-black text-white py-3 px-4 rounded-lg font-medium hover:bg-indigo-700 transform transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2">
					Pendre un pack
				</button>

				<button
					onClick={onCancel}
					className="cursor-pointer w-full bg-black text-white py-3 px-4 rounded-lg font-medium hover:bg-indigo-700 transform transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2">
					Continuer a enregistrer <br /> ma propriété pour plus tard
				</button>
			</div>
		</div>
	);
};
