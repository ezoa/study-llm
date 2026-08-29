'use client';

import SimpleNavBar from "@/components/layout/Navbar/simple-mavbar";
import { useReservationExecute } from "@/hooks/reservation/useReservationExecution";
import { imgReplace } from "@/lib/utils";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { ChevronLeft, Circle, CircleCheck } from "lucide-react";

export default function ReservationPage() {
	const { executeReservationCreation, loading, nbJour, propriete, reservation } = useReservationExecute();

	if (!reservation || !propriete) {
		return "Chargement ...";
	}

	return (
		<main className="w-full min-h-screen">
			<div className="shadow w-full p-5">
				<SimpleNavBar />
			</div>
			<section className="lg:mt-10 max-w-6xl mx-auto px-4 sm:px-8 py-6 flex-grow">
				<div className="flex gap-3 items-center flex-row">
					<ChevronLeft />
					<h2 className="text-2xl">Confirmation et paiment</h2>
				</div>
			</section>

			<section className="grid grid-cols-2 gap-7 max-w-6xl mx-auto px-4 sm:px-8 py-6 flex-grow">
				<div className="col-span-1 flex flex-col">
					<h2 className="text-lg font-semibold mb-5">Votre reservation</h2>

					<div className="w-full flex flex-row justify-between items-center">
						<div className="flex flex-col">
							<p className="underline font-semibold">Dates</p>
							<p>
								Du {format(reservation?.debut as Date, "d MMMM yyyy", { locale: fr })} au {format(reservation?.fin as Date, "d MMMM yyyy", { locale: fr })}
							</p>
						</div>
						{/*<button className="underline">Modifier</button>*/}
					</div>

					<div className="h-[2px] bg-gray-100 w-full my-3"></div>
					<h2 className="text-lg mb-5 font-semibold">Choisissez comment payer</h2>

					<div className="flex flex-col gap-0">
						<p className="p-3 flex flex-row justify-between border border-gray-300 rounded-t-lg">
							<span>Payer par wave</span> <CircleCheck className="bg-black text-white rounded-full border border-black" />
						</p>
						<p className="p-3 flex flex-row justify-between border border-gray-300 rounded-b-lg">
							<span>Payer par Orange money (Non disponible) </span> <Circle />
						</p>
					</div>

					<div className="h-[2px] bg-gray-100 w-full my-3"></div>
					<h2 className="text-lg mb-5 font-semibold">Payer pour reserver</h2>
					<button onClick={executeReservationCreation} className="cursor-pointer p-3 w-full bg-rose-500 text-white rounded font-semibold">
						Reserver{" "}
					</button>
				</div>
				<div className="col-span-1">
					<div className="p-5 w-full border rounded">
						<div className="flex flex-row gap-3">
							<img src={imgReplace(propriete.images.at(0))} alt="Villa front view" className="w-[40%] h-[100px] sm:h-[100px] object-cover rounded-xl" />
							<div className="flex flex-col ">
								<h3 className="text-lg font-semibold">{propriete?.title}</h3>
								<p>{propriete?.propertyType.title}</p>
								<p className="font-semibold">106 vues</p>
							</div>
						</div>

						<div className="h-[2px] bg-gray-100 w-full my-3"></div>
						<h2 className="text-lg mb-5 font-semibold">Détail du prix</h2>
						<div className="flex flex-row items-center justify-between ">
							<p>
								<span className="font-bold">{propriete?.price} FCFA</span> x {nbJour} {propriete.rentalMode}
							</p>
							<p>{reservation?.price} </p>
						</div>
						{/*<div className="flex flex-row items-center justify-between ">
							<p>Frais de service de baracah</p>
							<p>2500 FCFA</p>
						</div>*/}

						<div className="h-[2px] bg-gray-100 w-full my-3"></div>

						<div className="flex text-xl font-semibold flex-row items-center justify-between ">
							<p>Total</p>
							<p>{reservation?.price} FCFA</p>
						</div>
					</div>
				</div>
			</section>
		</main>
	);
}
