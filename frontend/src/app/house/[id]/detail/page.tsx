'use client';

import { Calendar, Heart, Medal, MessageCircle, Share, Star, Users, UsersRound } from "lucide-react";
import FooterPage from "@/components/layout/Footer";
import { usePropertyDetail } from "@/hooks/property/usePropertyDetail";
import Map from "@/components/layout/Map";
import { useEffect, useState } from "react";
import { DatePicker } from "@/components/ui/Calendar";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { useVisiteDemande } from "@/hooks/useVisiteDemande";
import { ModalRenderer } from "@/components/ui/modals/modal-renderer";
import { LineMdLoadingLoop } from "@/components/ui/icons/loading-animation";
import { useReservationCreate } from "@/hooks/reservation/useReservationCreate";
import { DateRangePicker } from "@/components/ui/Calendar/range";
import FullNavBar from "@/components/layout/Navbar/full-mavbar";
import DetailHouseImage from "@/components/ui/DetailHouseImage";
import { arrayOfintervalFromReservation } from "./helpers/functions";
import { usePropertyFavorites } from "@/hooks/property/usePropertyFavorites";
import { Property } from "@/types/property";
import { useUserConnexion } from "@/hooks/useUserConnexion";

interface HouseDetailProps {}

const HouseDetail: React.FC<HouseDetailProps> = () => {
	const { isUserConnected } = useUserConnexion();
	const { toReservation, loading, property } = usePropertyDetail();
	const { dateVisite, setDatevisite, demandVisite, loading: createVisiteLoading } = useVisiteDemande();
	const { interval, setintervalReservation, price: reservationPrice, nbDays, setFixedPrice , demandReservation} = useReservationCreate();
	const { fav, toggleFavorite } = usePropertyFavorites(isUserConnected ?? false, property);
	useEffect(() => {
		if (property && property.price) {
			setFixedPrice(property.price);
		}
	}, [property]);


	const onReservationSubmit = async () => {
		if (await demandReservation()) {
			toReservation()
		}
		
	}

	
	if (loading) {
		return <main>Chargement ...</main>;
	}
	return (
		<main >
			<ModalRenderer zindex={99999} />
			<FullNavBar />

			<main className="max-w-6xl mx-auto px-4 sm:px-8 py-6 flex-grow">
				{/* Title Section */}
				<div className="mb-6">
					<h1 className="text-2xl sm:text-3xl font-semibold mb-2">{property?.title}</h1>
					<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
						<div className="flex flex-wrap items-center gap-2">
							<Star className="w-4 h-4 fill-current" />
							<span className="font-medium">1.00</span>
							<span className="text-gray-600">· 120 reviews</span>
							<Medal className="w-4 h-4 ml-2" />
							<span className="font-medium">Agence</span>
							<span className="text-gray-600">· {property?.address?.display_name ?? "Aucune adresse"}</span>
						</div>
						<div className="flex items-center gap-4">
							<button className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 rounded-lg">
								<Share className="w-4 h-4" />
								<span>Partager</span>
							</button>
							<button onClick={toggleFavorite} className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 rounded-lg">
								{fav && (<Heart className="w-4 h-4" fill="true" />)}
								{!fav && (<Heart className="w-4 h-4"  />)}
								<span>{fav ? "Retirer" : "Enregistrer"}</span>
							</button>
						</div>
					</div>
				</div>

				{/* Image Gallery */}
				<div className="mb-5">
				<DetailHouseImage images={property?.images} />
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
					{/* Main Content */}
					<div className="lg:col-span-2">
						{/* Host Info */}
						<div className="flex justify-between pb-6 border-b">
							<div>
								<h2 className="text-2xl font-semibold mb-2">Propriété proposée par {property?.owner?.firstName}</h2>
								<p className="text-gray-600">
									{" "}
									{property?.bedrooms} Chambres · {property?.bathrooms} Salles de bain
								</p>
							</div>
							<img
								src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=64&h=64&q=80"
								alt="Host Sarah"
								className="w-16 h-16 rounded-full object-cover"
							/>
						</div>

						{/* Features */}
						<div className="py-6 border-b">
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
								<div className="flex items-start gap-4">
									<Medal className="w-8 h-8" />
									<div>
										<h3 className="font-semibold">
											{property?.owner?.firstName} appartient a l&apos;agence : {property?.agency?.title}
										</h3>
										<p className="text-gray-600">Vous pouvez consultez les autres biens de l&apos;agence.</p>
									</div>
								</div>
								<div className="flex items-start gap-4">
									<Calendar className="w-8 h-8" />
									<div>
										<h3 className="font-semibold">Free cancellation for 48 hours</h3>
										<p className="text-gray-600">Cancel before check-in for a full refund.</p>
									</div>
								</div>
							</div>
						</div>

						{/* Description */}
						<div className="py-6 border-b">
							<p className="text-gray-600 leading-relaxed">{property?.description}</p>
						</div>

						{/* Map Section */}
						<div className="py-6 border-b">
							<h2 className="text-xl font-semibold mb-4">Adresse</h2>
							<p className="my-5">{property?.address?.display_name}</p>
							<div className="w-full h-[400px] rounded-xl overflow-hidden">
								<Map property={property} />
							</div>
						</div>

						{/* Comments Section */}
						<div className="py-6 border-b">
							<div className="flex items-center gap-2 mb-6">
								<MessageCircle className="w-6 h-6" />
								<h2 className="text-xl font-semibold">Commentaires</h2>
							</div>
							<div className="space-y-6">
								{property?.comments?.map((comment) => (
									<div key={comment.id} className="border-b pb-6 last:border-b-0 last:pb-0">
										<div className="flex items-center gap-4 mb-3">
											<img src={comment.avatar} alt={comment.author} className="w-12 h-12 rounded-full object-cover" />
											<div>
												<h3 className="font-semibold">{comment.author}</h3>
												<div className="flex items-center gap-2 text-sm text-gray-600">
													<div className="flex items-center">
														{Array.from({ length: comment.rating }).map((_, i) => (
															<Star key={i} className="w-4 h-4 fill-current text-yellow-400" />
														))}
													</div>
													<span>·</span>
													<span>{comment.date}</span>
												</div>
											</div>
										</div>
										<p className="text-gray-600">{comment.text}</p>
									</div>
								))}
							</div>
						</div>
					</div>

					{/* Booking Card */}
					<div className="">
						<div className="lg:sticky lg:top-28 bg-white rounded-xl border p-6 shadow-lg">
							<div className="flex justify-between items-start mb-4">
								<div>
									<span className="text-2xl font-semibold">{property?.price} Fcfa</span>
									{property?.forrent && <span className="text-gray-600"> / {property.rentalMode}</span>}
								</div>
								<div className="flex items-center gap-1">
									<Star className="w-4 h-4 fill-current" />
									<span className="font-medium">4.95</span>
									<span className="text-gray-600">(120)</span>
								</div>
							</div>

							{property?.forrent && property?.residency && (
								<div className="mb-4">
									<DateRangePicker disabledIntervals={arrayOfintervalFromReservation(property.reservations)} date={interval} onChange={setintervalReservation}>
										<div className="grid grid-cols-2">
											<div className="border rounded-tl-lg rounded-bl-lg p-3">
												<div className="text-xs font-semibold">DEPART</div>
												<div> {interval?.from ? format(interval.from, "d MMMM yyyy", { locale: fr }) : <span>Choisir date</span>}</div>
											</div>
											<div className="border rounded-tr-lg rounded-br-lg p-3">
												<div className="text-xs font-semibold">ARRIVEE</div>
												<div> {interval?.to ? format(interval.to, "d MMMM yyyy", { locale: fr }) : <span>Choisir date</span>}</div>
											</div>
										</div>
									</DateRangePicker>
								</div>
							)}
							{!property?.residency && (
								<DatePicker date={dateVisite} onChange={setDatevisite}>
									<div className="w-full">
										<div className="border rounded-lg rounded-bl-lg p-3 mb-4">
											<div className="text-xs font-semibold">Date de visite</div>
											<div>{dateVisite ? format(dateVisite, "d MMMM yyyy", { locale: fr }) : <span>Choisir date</span>}</div>
										</div>
									</div>
								</DatePicker>
							)}
							{property?.residency && <button onClick={onReservationSubmit} className="cursor-pointer w-full bg-rose-600 text-white py-3 rounded-lg font-semibold hover:bg-rose-700 transition">Reserver</button>}
							{!property?.residency && (
								<button onClick={demandVisite} className="cursor-pointer w-full bg-rose-600 text-white py-3 rounded-lg font-semibold hover:bg-rose-700 transition">
									Demander a visiter
								</button>
							)}

							{/**
 * 
 * <div className="flex justify-between">
									<span className="underline">Cleaning fee</span>
									<span>$200</span>
								</div>
								<div className="flex justify-between">
									<span className="underline">Service fee</span>
									<span>$445</span>
								</div>
 * 
 */}

							{property?.residency && (
								<div className="mt-4 space-y-2">
									<div className="flex justify-between">
										<span className="underline">
											{property?.price} FCFA x {nbDays} {property?.rentalMode}
										</span>
										<span>{reservationPrice} FCFA</span>
									</div>

									<div className="pt-4 border-t flex justify-between font-semibold">
										<span>Total</span>
										<span>{reservationPrice} FCFA</span>
									</div>
								</div>
							)}
						</div>
					</div>
				</div>
			</main>
			<div className="hidden lg:fixed topshadow bottom-[0px] w-full grid place-items-end px-3 py-3 bg-white">
				<button className="bg-red-600 text-white py-3 px-5 text-lg font-semibold rounded-lg border" onClick={toReservation}>
					{createVisiteLoading && <LineMdLoadingLoop />}
					{!createVisiteLoading && "Reserver une visite"}
				</button>
			</div>
			<FooterPage />
		</main>
	);
};

export default HouseDetail;
