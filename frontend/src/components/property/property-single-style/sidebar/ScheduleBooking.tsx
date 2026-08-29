"use client";

import { useRouter } from "next/navigation";
import { French } from "flatpickr/dist/l10n/fr.js";
import "flatpickr/dist/themes/airbnb.css";
import React, { useEffect, useState } from "react";
import Flatpickr from "react-flatpickr";
import { toast } from "react-hot-toast";
import useAuthStore from "@/services/auth.service";
import { FurnishingStatus, PropertyFormData } from "@/types/property";
import "../../../../styles/booking.css";
import { Base64 } from 'js-base64';

interface ScheduleBookingProps {
  property: PropertyFormData;
}

const ScheduleBooking: React.FC<ScheduleBookingProps> = ({ property }) => {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const [formData, setFormData] = useState({
    startDate: null,
    endDate: null,
    description: "",
  });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile && isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobile, isOpen]);

  // Fonction pour obtenir les dates réservées
  const getDisabledDates = () => {
    if (!property.reservations || property.reservations.length === 0) return [];

    const disabledDates: Date[] = [];
    property.reservations.forEach((reservation) => {
      const startDate = new Date(reservation.debut);
      const endDate = new Date(reservation.fin);
      const currentDate = new Date(startDate);
      while (currentDate <= endDate) {
        disabledDates.push(new Date(currentDate));
        currentDate.setDate(currentDate.getDate() + 1);
      }
    });
    return disabledDates;
  };

  const calculateTotalPrice = () => {
    if (!formData.startDate || !formData.endDate || !property.rentalPrice)
      return 0;
    const days = Math.ceil(
      (formData.endDate.getTime() - formData.startDate.getTime()) /
      (1000 * 60 * 60 * 24)
    );
    return days * property.rentalPrice;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast.error("Veuillez vous connecter pour continuer");
      return;
    }

    if (property.furnishingStatus === FurnishingStatus.FURNISHED) {
      if (!formData.endDate) {
        toast.error("Veuillez sélectionner une date de fin");
        return;
      }

      const disabledDates = getDisabledDates();
      const selectedStartDate = formData.startDate;
      const selectedEndDate = formData.endDate;

      const isDateDisabled = disabledDates.some((disabledDate) => {
        const date = new Date(disabledDate);
        return date >= selectedStartDate && date <= selectedEndDate;
      });

      if (isDateDisabled) {
        toast.error("Ces dates ne sont pas disponibles");
        return;
      }
    }

    // Construire l'URL avec les paramètres
    const params = new URLSearchParams({
      propertyId: property.id,
      propertyTitle: property.title,
      propertyImage: property.images[0],
      propertyAddress: JSON.stringify(property.address), // Convertir l'objet address en string
      startDate: formData.startDate?.toISOString() || '',
      endDate: formData.endDate?.toISOString() || '',
      description: formData.description,
      totalPrice: calculateTotalPrice().toString(),
      rentalPrice: (property.rentalPrice || 0).toString(),
      furnishingStatus: property.furnishingStatus,
      userFirstName: user.firstName,
      userLastName: user.lastName,
      userEmail: user.email,
      userContact: user.contact,
    });

    // Naviguer avec l'URL construite
    router.push(`/booking/confirm?${params.toString()}`);
};

  const bookingForm = (
    <form onSubmit={handleSubmit} className="booking-form">
      <div className="date-picker-wrapper">
        <label>
          {property.furnishingStatus === FurnishingStatus.FURNISHED
            ? "Dates du séjour"
            : "Date de visite"}
        </label>
        <Flatpickr
          options={{
            mode:
              property.furnishingStatus === FurnishingStatus.FURNISHED
                ? "range"
                : "single",
            minDate: "today",
            locale: French,
            dateFormat: property.furnishingStatus === FurnishingStatus.FURNISHED
            ? "d/m/Y"
            : "d/m/Y H:i",
            disableMobile: false,
            enableTime: !(property.furnishingStatus === FurnishingStatus.FURNISHED),
            time_24hr: true,
            minTime: "09:00",
            maxTime: "18:00",
            disable: getDisabledDates(),
            onChange: (dates) => {
              if (property.furnishingStatus === FurnishingStatus.FURNISHED) {
                if (dates.length === 2) {
                  const isDateDisabled = getDisabledDates().some((disabledDate) => {
                    const date = new Date(disabledDate);
                    return date >= dates[0] && date <= dates[1];
                  });

                  if (isDateDisabled) {
                    toast.error("Certaines dates dans cette plage ne sont pas disponibles");
                    return;
                  }

                  setFormData((prev) => ({
                    ...prev,
                    startDate: dates[0],
                    endDate: dates[1],
                  }));
                }
              } else {
                setFormData((prev) => ({
                  ...prev,
                  startDate: dates[0],
                  endDate: null,
                }));
              }
            },
          }}
          className="date-input"
          placeholder={
            property.furnishingStatus === FurnishingStatus.FURNISHED
              ? "Sélectionnez vos dates"
              : "Sélectionnez la date et l'heure"
          }
        />
      </div>

      <div className="form-group">
        <textarea
          placeholder="Message (optionnel)"
          value={formData.description}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, description: e.target.value }))
          }
          rows={3}
        />
      </div>

      {property.furnishingStatus === FurnishingStatus.FURNISHED &&
        formData.startDate &&
        formData.endDate && (
          <div className="price-summary">
            <div className="price-row">
              <span>Total du séjour</span>
              <span className="amount">
                {calculateTotalPrice().toLocaleString()} FCFA
              </span>
            </div>
          </div>
        )}

      {!isAuthenticated ? (
        <a
          href="#"
          className="login-info d-flex align-items-center btn btn-primary text-center d-flex justify-content-center"
          data-bs-toggle="modal"
          data-bs-target="#loginSignupModal"
          role="button"
        >
          <i className="far fa-user-circle fz16 me-2" />
          <span className="d-none d-xl-block">Se connecter / S'inscrire</span>
        </a>
      ) : (
        (!user?.adminAgency || !(user?.userType == "AGENT")) && (
          <button
            type="submit"
            className="submit-button"
            disabled={
              !formData.startDate ||
              (property.furnishingStatus === FurnishingStatus.FURNISHED &&
                !formData.endDate)
            }
          >
            {property.furnishingStatus === FurnishingStatus.FURNISHED
              ? "Continuer la réservation"
              : "Continuer la demande de visite"}
          </button>
        )
      )}
    </form>
  );

  // Version desktop
  if (!isMobile) {
    return (
      <div className="booking-card desktop">
        <div className="card-header">
          <h3 className="title">
            {property.furnishingStatus === FurnishingStatus.FURNISHED
              ? "Réserver un séjour"
              : "Programmer une visite"}
          </h3>
          {property.furnishingStatus === FurnishingStatus.FURNISHED && (
            <div className="price">
              <span className="amount">
                {property.rentalPrice?.toLocaleString()} FCFA
              </span>
              <span className="period">/nuit</span>
            </div>
          )}
        </div>
        {bookingForm}
      </div>
    );
  }

  // Version mobile
  return (
    <>
      <button className="booking-float-button" onClick={() => setIsOpen(true)}>
        <div className="float-button-content">
          <div className="left-content">
            <span className="price">
              {property.furnishingStatus === FurnishingStatus.FURNISHED
                ? `${property.rentalPrice?.toLocaleString()} FCFA/nuit`
                : "Gratuit"}
            </span>
            <span className="action">
              {property.furnishingStatus === FurnishingStatus.FURNISHED
                ? "Réserver"
                : "Programmer une visite"}
            </span>
          </div>
          <span className="button-arrow">→</span>
        </div>
      </button>

      {isOpen && (
        <div
          className="booking-modal-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsOpen(false);
          }}
        >
          <div className={`booking-modal ${isOpen ? "open" : ""}`}>
            <div className="modal-header">
              <div className="modal-handle" />
              <button className="close-button" onClick={() => setIsOpen(false)}>
                ×
              </button>
            </div>

            <div className="modal-content">
              <div className="card-header">
                <h5 className="title">
                  {property.furnishingStatus === FurnishingStatus.FURNISHED
                    ? "Réserver un séjour"
                    : "Programmer une visite"}
                </h5>
                {property.furnishingStatus === FurnishingStatus.FURNISHED && (
                  <div className="price">
                    <span className="amount">
                      {property.rentalPrice?.toLocaleString()} FCFA
                    </span>
                    <span className="period">/nuit</span>
                  </div>
                )}
              </div>
              {bookingForm}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ScheduleBooking;