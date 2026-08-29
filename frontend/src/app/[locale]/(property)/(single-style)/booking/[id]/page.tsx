"use client";

import { useApi } from "@/lib/api-client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { toast } from "react-hot-toast";
import { FurnishingStatus } from "@/types/property";
import CustomImage from "@/components/common/CustomImage";
import { motion, AnimatePresence } from "framer-motion";
import { FaCalendarAlt, FaMapMarkerAlt, FaUserCircle, FaEnvelope, FaPhone, FaCommentAlt, FaMoneyBillWave } from "react-icons/fa";

const BookingConfirmation = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const api = useApi();
  const [loading, setLoading] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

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
        setShowConfetti(true);
        toast.custom((t) => (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="bg-green-500 text-white p-4 rounded-lg shadow-lg"
          >
            <div className="flex items-center">
              <span className="text-2xl mr-2">🎉</span>
              <div>
                <h4 className="font-bold">Réservation confirmée!</h4>
                <p>Votre séjour est maintenant réservé.</p>
              </div>
            </div>
          </motion.div>
        ));
        
        setTimeout(() => {
          router.push("/user/profile?tab=bookings");
        }, 2000);
    } else {
        const visitPayload = {
          propertyId: bookingData.propertyId,
          wishDate: bookingData.startDate,
          description: bookingData.description,
        };
        
        await api.post("/visites", visitPayload);
        setShowConfetti(true);
        toast.custom((t) => (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="bg-blue-500 text-white p-4 rounded-lg shadow-lg"
          >
            <div className="flex items-center">
              <span className="text-2xl mr-2">📅</span>
              <div>
                <h4 className="font-bold">Visite programmée!</h4>
                <p>Votre demande de visite a été enregistrée.</p>
              </div>
            </div>
          </motion.div>
        ));
        
        setTimeout(() => {
          router.push("/user/profile?tab=visits");
        }, 2000);
    }

    } catch (error: any) {
      console.error("Erreur:", error);
      toast.error(
        <div className="flex items-center">
          <span className="text-2xl mr-2">❌</span>
          <div>
            <h4 className="font-bold">Erreur</h4>
            <p>{error.response?.data?.message || "Une erreur est survenue"}</p>
          </div>
        </div>
      );
    } finally {
      setLoading(false);
    }
  };

  if (!bookingData.propertyId) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-vh-100 bg-light d-flex align-items-center justify-content-center"
      >
        <div className="text-center">
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <span className="text-5xl mb-4">⚠️</span>
          </motion.div>
          <h2 className="fw-bold mb-2">Données de réservation invalides</h2>
          <p className="text-muted mb-4">Impossible de charger les informations de la réservation.</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.back()}
            className="btn btn-primary"
          >
            Retour
          </motion.button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="min-vh-100 bg-light py-5"
    >
      <div className="container pb40">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <motion.div 
              className="card shadow-sm overflow-hidden"
              whileHover={{ boxShadow: "0 8px 30px rgba(0,0,0,0.12)" }}
            >
              <div className="position-relative" style={{ height: '240px' }}>
                <CustomImage
                  src={bookingData.propertyImage}
                  alt={bookingData.propertyTitle}
                  fill
                  className="object-fit-cover"
                />
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="position-absolute start-0 bottom-0 w-100 p-4" 
                  style={{ 
                    background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%)',
                    color: 'white'
                  }}
                >
                  <h3 className="mb-1 text-white">{bookingData.propertyTitle}</h3>
                  <p className="mb-0 small text-white">
                    <FaMapMarkerAlt className="me-2" />
                    {bookingData.propertyAddress?.display_name}
                  </p>
                </motion.div>
              </div>

              <div className="card-body p-4">
                <motion.div 
                  className="mb-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <h4 className="fw-bold">
                    {bookingData.furnishingStatus === FurnishingStatus.FURNISHED
                      ? "Détails de la réservation"
                      : "Détails de la visite"}
                  </h4>
                  <div className="border-bottom border-primary w-25 mb-4" style={{ borderWidth: '2px !important' }}></div>
                </motion.div>

                <div className="row g-4">
                  <motion.div 
                    className="col-md-6"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <div className="mb-4">
                      <h6 className="text-muted mb-3">
                        <FaCalendarAlt className="me-2" />
                        Dates
                      </h6>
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
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        <h6 className="text-muted mb-3">
                          <FaMoneyBillWave className="me-2" />
                          Tarification
                        </h6>
                        <div className="d-flex justify-content-between mb-2">
                          <span>Prix par nuit</span>
                          <span>{bookingData.rentalPrice?.toLocaleString()} FCFA</span>
                        </div>
                        <div className="d-flex justify-content-between fw-bold">
                          <span>Total</span>
                          <span>{bookingData.totalPrice?.toLocaleString()} FCFA</span>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>

                  <motion.div 
                    className="col-md-6"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <div className="mb-4">
                      <h6 className="text-muted mb-3">
                        <FaUserCircle className="me-2" />
                        Vos informations
                      </h6>
                      <p className="mb-1">
                        <FaUserCircle className="me-2" />
                        {bookingData.userInfo.firstName} {bookingData.userInfo.lastName}
                      </p>
                      <p className="mb-1">
                        <FaEnvelope className="me-2" />
                        {bookingData.userInfo.email}
                      </p>
                      <p className="mb-0">
                        <FaPhone className="me-2" />
                        {bookingData.userInfo.contact}
                      </p>
                    </div>

                    {bookingData.description && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                      >
                        <h6 className="text-muted mb-3">
                          <FaCommentAlt className="me-2" />
                          Message
                        </h6>
                        <p>{bookingData.description}</p>
                      </motion.div>
                    )}
                  </motion.div>
                </div>

                <motion.div 
                  className="row g-3 mt-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <div className="col-6">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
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
                    </motion.button>
                  </div>
                  <div className="col-6">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => router.back()}
                      className="btn btn-light w-100"
                    >
                      Retour
                    </motion.button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {showConfetti && (
        <div className="fixed-top w-100 h-100 pointer-events-none">
          {/* Ajoutez ici votre composant de confettis */}
        </div>
      )}

      <style jsx>{`
        .object-fit-cover {
          object-fit: cover;
        }
        .btn-thm {
          background-color: #eb6753;
          border-color: #eb6753;
          color: white;
          transition: all 0.3s ease;
        }
        .btn-thm:hover {
          background-color: #d65a47;
          border-color: #d65a47;
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(235, 103, 83, 0.3);
        }
        .border-primary {
          border-color: #eb6753 !important;
        }
        .card {
          transition: all 0.3s ease;
        }
        .card:hover {
          transform: translateY(-5px);
        }
      `}</style>
    </motion.div>
  );
};

export default BookingConfirmation;