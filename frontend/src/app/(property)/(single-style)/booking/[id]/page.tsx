"use client";

import { useApi } from "@/lib/api-client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { toast } from "react-hot-toast";
import { FurnishingStatus } from "@/types/property";
import CustomImage from "@/components/common/CustomImage";

const BookingConfirmation = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const api = useApi();
  const [loading, setLoading] = useState(false);

  const bookingData = {
    propertyId: searchParams.get('propertyId'),
    propertyTitle: searchParams.get('propertyTitle'),
    propertyImage: searchParams.get('propertyImage'),
    propertyAddress: JSON.parse(searchParams.get('propertyAddress') || '{}'),
    startDate: searchParams.get('startDate'),
    endDate: searchParams.get('endDate'),
    description: searchParams.get('description'),
    totalPrice: Number(searchParams.get('totalPrice')),
    rentalPrice: Number(searchParams.get('rentalPrice')),
    furnishingStatus: searchParams.get('furnishingStatus'),
    userInfo: {
      firstName: searchParams.get('userFirstName'),
      lastName: searchParams.get('userLastName'),
      email: searchParams.get('userEmail'),
      contact: searchParams.get('userContact'),
    },
  };

  const handleConfirmBooking = async () => {
    try {
      setLoading(true);

      if (bookingData.furnishingStatus === FurnishingStatus.FURNISHED) {
        const reservationPayload = {
          propertyId: bookingData.propertyId,
          debut: bookingData.startDate,
          fin: bookingData.endDate,
          price: bookingData.totalPrice,
          description: bookingData.description,
        };
        
        await api.post("/reservations", reservationPayload);
        toast.success("Réservation confirmée avec succès !");
        router.push("/user/profile?tab=bookings");
    } else {
        const visitPayload = {
          propertyId: bookingData.propertyId,
          wishDate: bookingData.startDate,
          description: bookingData.description,
        };
        
        await api.post("/visites", visitPayload);
        toast.success("Demande de visite confirmée avec succès !");
        router.push("/user/profile?tab=visits");
    }

    } catch (error: any) {
      console.error("Erreur:", error);
      toast.error(error.response?.data?.message || "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  };

  if (!bookingData.propertyId) {
    return (
      <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center">
        <div className="text-center">
          <h2 className="fw-bold mb-2">Données de réservation invalides</h2>
          <p className="text-muted mb-4">Impossible de charger les informations de la réservation.</p>
          <button
            onClick={() => router.back()}
            className="btn btn-primary"
          >
            Retour
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-light py-5">
      <div className="container pb40">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-sm overflow-hidden">
              {/* En-tête avec image */}
              <div className="position-relative" style={{ height: '240px' }}>
                {/* <Image
                  src={bookingData.propertyImage || '/placeholder.jpg'}
                  alt={bookingData.propertyTitle || 'Property Image'}
                  fill
                  className="object-fit-cover"
                /> */}

                <CustomImage
                  src={bookingData.propertyImage}
                  alt={bookingData.propertyTitle}
                  fill
                  className="object-fit-cover"
                />
                <div className="position-absolute start-0 bottom-0 w-100 p-4" 
                     style={{ 
                       background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%)',
                       color: 'white'
                     }}>
                  <h3 className="mb-1 text-white">{bookingData.propertyTitle}</h3>
                  <p className="mb-0 small text-white">{bookingData.propertyAddress?.display_name}</p>
                </div>
              </div>

              <div className="card-body p-4">
                {/* Type de réservation */}
                <div className="mb-4">
                  <h4 className="fw-bold">
                    {bookingData.furnishingStatus === FurnishingStatus.FURNISHED
                      ? "Détails de la réservation"
                      : "Détails de la visite"}
                  </h4>
                  <div className="border-bottom border-primary w-25 mb-4" style={{ borderWidth: '2px !important' }}></div>
                </div>

                {/* Informations en colonnes */}
                <div className="row g-4">
                  {/* Colonne gauche */}
                  <div className="col-md-6">
                    <div className="mb-4">
                      <h6 className="text-muted mb-3">Dates</h6>
                      {bookingData.startDate && (
                        <p className="mb-1">
                          Du: {new Date(bookingData.startDate).toLocaleDateString('fr-FR', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                            hour: 'numeric',
                            minute: 'numeric'
                          })}
                        </p>
                      )}
                      {bookingData.furnishingStatus === FurnishingStatus.FURNISHED && bookingData.endDate && (
                        <p>
                          Au: {new Date(bookingData.endDate).toLocaleDateString('fr-FR', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                            hour: 'numeric',
                            minute: 'numeric'
                          })}
                        </p>
                      )}
                    </div>

                    {bookingData.furnishingStatus === FurnishingStatus.FURNISHED && (
                      <div>
                        <h6 className="text-muted mb-3">Tarification</h6>
                        <div className="d-flex justify-content-between mb-2">
                          <span>Prix par nuit</span>
                          <span>{bookingData.rentalPrice?.toLocaleString()} FCFA</span>
                        </div>
                        <div className="d-flex justify-content-between fw-bold">
                          <span>Total</span>
                          <span>{bookingData.totalPrice?.toLocaleString()} FCFA</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Colonne droite */}
                  <div className="col-md-6">
                    <div className="mb-4">
                      <h6 className="text-muted mb-3">Vos informations</h6>
                      <p className="mb-1">{bookingData.userInfo.firstName} {bookingData.userInfo.lastName}</p>
                      <p className="mb-1">{bookingData.userInfo.email}</p>
                      <p className="mb-0">{bookingData.userInfo.contact}</p>
                    </div>

                    {bookingData.description && (
                      <div>
                        <h6 className="text-muted mb-3">Message</h6>
                        <p>{bookingData.description}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Boutons d'action */}
                <div className="row g-3 mt-4">
                  <div className="col-6">
                    <button
                      onClick={handleConfirmBooking}
                      disabled={loading}
                      className="btn btn-thm w-100"
                    >
                      {loading ? (
                        <span>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Traitement en cours...
                        </span>
                      ) : (
                        "Confirmer"
                      )}
                    </button>
                  </div>
                  <div className="col-6">
                    <button
                      onClick={() => router.back()}
                      className="btn btn-light w-100"
                    >
                      Retour
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .object-fit-cover {
          object-fit: cover;
        }
        .btn-thm {
          background-color: #eb6753;
          border-color: #eb6753;
          color: white;
        }
        .btn-thm:hover {
          background-color: #d65a47;
          border-color: #d65a47;
          color: white;
        }
        .border-primary {
          border-color: #eb6753 !important;
        }
      `}</style>
    </div>
  );
};

export default BookingConfirmation;