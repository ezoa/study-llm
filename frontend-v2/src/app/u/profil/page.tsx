"use client";

import { ChevronRight } from "lucide-react";

export default function MyProfile() {
	return (
		<main className="w-full">
			<section className="w-full bg-black flex flex-col py-14 rounded-b-2xl">
				<div className="flex flex-col gap-3 items-center text-white">
					<div className="min-h-[80px] w-[85px] bg-white rounded-full"></div>
					<p className="text-xl">Jouamé Yann</p>
					<p>mymai@mail.com</p>
					<p>+225 070777597758</p>
				</div>
			</section>

			<section className="p-5 flex flex-col gap-5">
				<h3 className="font-bold text-gray-400 text-xl mb-5">Profil</h3>
				<div className="flex flex-row justify-between items-center">
					<p className="font-semibold">Ajouter un bien</p>
					<ChevronRight />
				</div>
                <div className="flex flex-row justify-between items-center">
					<p className="font-semibold">Gerer mes reservations</p>
					<ChevronRight />
				</div>
                <div className="flex flex-row justify-between items-center">
					<p className="font-semibold">Modifier mes informations</p>
					<ChevronRight />
				</div>
				<div className="flex flex-row justify-between items-center">
					<p className="font-semibold">Modifier mon mot de passe</p>
					<ChevronRight />
				</div>

				<div className="mt-16">
					<p className="text-red-600 font-semibold">Deconnexion</p>
				</div>
			</section>
		</main>
	);
}
