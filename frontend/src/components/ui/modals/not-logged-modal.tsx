import { ROUTER } from "@/lib/router";
import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { LogIn, X } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";

interface NotLoggedModalProps {}

export const NotLoggedModal: React.FC<NotLoggedModalProps> = () => {
	const { hideModal } = useDefaultModalStore();
	const router = useRouter();

	const onClick = () => {
		hideModal()
		router.push(ROUTER.CONNEXION);
	};
	return (
		<div className="relative p-6">
				{/* Modal Header */}
				<div className="text-center mb-8">
					<div className="bg-indigo-100 rounded flex items-center justify-center mx-auto mb-4">
						<img src="/images/mustache-man-holding-tea-cup.svg" width={150} alt="" />
					</div>
					<h2 className="text-2xl font-bold text-gray-900 mb-2">Connecte toi pour Continuer</h2>
					<p className="text-gray-600">Connecte toi a ton compte et beneficie d&apos;autres avantages</p>
				</div>

				{/* Modal Body */}
				<div className="space-y-4">
					{/* Login Button */}
					<button
						onClick={onClick}
						className="cursor-pointer w-full bg-black text-white py-3 px-4 rounded-lg font-medium hover:bg-indigo-700 transform transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2">
						Connexion
					</button>

					{/* Footer Text */}
					<p className="text-center text-sm text-gray-500 mt-4">
						Pas encore de compte ?{" "}
						<a href="#" className="text-indigo-600 hover:text-indigo-700 font-medium">
							Ça ne prends pas 3 minutes
						</a>
					</p>
				</div>
			</div>
	);
};
