// "use client";

// import { useRouter } from "next/navigation";
// import { French } from "flatpickr/dist/l10n/fr.js";
// import "flatpickr/dist/themes/airbnb.css";
// import React, { useEffect, useState } from "react";
// import Flatpickr from "react-flatpickr";
// import { toast } from "react-hot-toast";
// import useAuthStore from "@/services/auth.service";
// import { FurnishingStatus, PropertyFormData } from "@/types/property";
// import {Sheet} from 'react-modal-sheet';
// import "../../../../styles/booking.css";

// interface ScheduleBookingProps {
//   property: PropertyFormData;
// }

// const ScheduleBooking: React.FC<ScheduleBookingProps> = ({ property }) => {
//   const router = useRouter();
//   const { user, isAuthenticated } = useAuthStore();
//   const [isOpen, setIsOpen] = useState(false);
//   const [isMobile, setIsMobile] = useState(false);
//   const [selectedDates, setSelectedDates] = useState<Date[]>([]);

//   const [formData, setFormData] = useState({
//     startDate: null,
//     endDate: null,
//     description: "",
//   });

//   useEffect(() => {
//     const checkMobile = () => {
//       setIsMobile(window.innerWidth <= 768);
//     };
//     checkMobile();
//     window.addEventListener("resize", checkMobile);
//     return () => window.removeEventListener("resize", checkMobile);
//   }, []);

//   useEffect(() => {
//     if (isMobile && isOpen) {
//       document.body.style.overflow = "hidden";
//     } else {
//       document.body.style.overflow = "unset";
//     }
//     return () => {
//       document.body.style.overflow = "unset";
//     };
//   }, [isMobile, isOpen]);

//   const getDisabledDates = () => {
//     if (!property.reservations || property.reservations.length === 0) return [];

//     const disabledDates: Date[] = [];
//     property.reservations.forEach((reservation) => {
//       const startDate = new Date(reservation.debut);
//       const endDate = new Date(reservation.fin);
//       const currentDate = new Date(startDate);
//       while (currentDate <= endDate) {
//         disabledDates.push(new Date(currentDate));
//         currentDate.setDate(currentDate.getDate() + 1);
//       }
//     });
//     return disabledDates;
//   };

//   const calculateTotalPrice = () => {
//     if (!formData.startDate || !formData.endDate || !property.rentalPrice)
//       return 0;
//     const days = Math.ceil(
//       (formData.endDate.getTime() - formData.startDate.getTime()) /
//       (1000 * 60 * 60 * 24)
//     );
//     return days * property.rentalPrice;
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
    
//     if (!user) {
//       toast.error("Veuillez vous connecter pour continuer");
//       return;
//     }

//     if (property.furnishingStatus === FurnishingStatus.FURNISHED) {
//       if (!formData.endDate) {
//         toast.error("Veuillez sélectionner une date de fin");
//         return;
//       }

//       const disabledDates = getDisabledDates();
//       const selectedStartDate = formData.startDate;
//       const selectedEndDate = formData.endDate;

//       const isDateDisabled = disabledDates.some((disabledDate) => {
//         const date = new Date(disabledDate);
//         return date >= selectedStartDate && date <= selectedEndDate;
//       });

//       if (isDateDisabled) {
//         toast.error("Ces dates ne sont pas disponibles");
//         return;
//       }
//     }

//     const params = new URLSearchParams({
//       propertyId: property.id,
//       propertyTitle: property.title,
//       propertyImage: property.images[0],
//       propertyAddress: JSON.stringify(property.address),
//       startDate: formData.startDate?.toISOString() || '',
//       endDate: formData.endDate?.toISOString() || '',
//       description: formData.description,
//       totalPrice: calculateTotalPrice().toString(),
//       rentalPrice: (property.rentalPrice || 0).toString(),
//       furnishingStatus: property.furnishingStatus,
//       userFirstName: user.firstName,
//       userLastName: user.lastName,
//       userEmail: user.email,
//       userContact: user.contact,
//     });

//     router.push(`/booking/confirm?${params.toString()}`);
//   };

//   const BookingContent = () => (
//     <div className="booking-form-container p-3">
//       <div className="booking-header mb-4">
//         <h5 className="booking-title fw-bold mb-3">
//           {property.furnishingStatus === FurnishingStatus.FURNISHED
//             ? "Réserver un séjour"
//             : "Programmer une visite"}
//         </h5>
//         {property.furnishingStatus === FurnishingStatus.FURNISHED && (
//           <div className="price-display d-flex align-items-center">
//             <span className="amount fw-bold">
//               {property.rentalPrice?.toLocaleString()} FCFA
//             </span>
//             <span className="period ms-2">/nuit</span>
//           </div>
//         )}
//       </div>

//       <form onSubmit={handleSubmit} className="booking-form">
//         <div className="date-picker-section mb-4">
//           <label className="form-label">
//             {property.furnishingStatus === FurnishingStatus.FURNISHED
//               ? "Dates du séjour"
//               : "Date de visite"}
//           </label>
//           <Flatpickr
//             value={selectedDates}
//             options={{
//               mode: property.furnishingStatus === FurnishingStatus.FURNISHED
//                 ? "range"
//                 : "single",
//               minDate: "today",
//               locale: French,
//               dateFormat: property.furnishingStatus === FurnishingStatus.FURNISHED
//                 ? "d/m/Y"
//                 : "d/m/Y H:i",
//               disableMobile: true,
//               enableTime: !(property.furnishingStatus === FurnishingStatus.FURNISHED),
//               time_24hr: true,
//               minTime: "09:00",
//               maxTime: "18:00",
//               disable: getDisabledDates(),
//               onChange: (dates) => {
//                 setSelectedDates(dates);
//                 if (property.furnishingStatus === FurnishingStatus.FURNISHED) {
//                   if (dates.length === 2) {
//                     const isDateDisabled = getDisabledDates().some((disabledDate) => {
//                       const date = new Date(disabledDate);
//                       return date >= dates[0] && date <= dates[1];
//                     });

//                     if (isDateDisabled) {
//                       toast.error("Certaines dates dans cette plage ne sont pas disponibles");
//                       return;
//                     }

//                     setFormData((prev) => ({
//                       ...prev,
//                       startDate: dates[0],
//                       endDate: dates[1],
//                     }));
//                   }
//                 } else {
//                   setFormData((prev) => ({
//                     ...prev,
//                     startDate: dates[0],
//                     endDate: null,
//                   }));
//                 }
//               },
//             }}
//             className="form-control date-input"
//             placeholder={
//               property.furnishingStatus === FurnishingStatus.FURNISHED
//                 ? "Sélectionnez vos dates"
//                 : "Sélectionnez la date et l'heure"
//             }
//           />
//         </div>

//         <div className="message-section mb-4">
//           <textarea
//             className="form-control"
//             placeholder="Message (optionnel)"
//             value={formData.description}
//             onChange={(e) =>
//               setFormData((prev) => ({ ...prev, description: e.target.value }))
//             }
//             rows={3}
//           />
//         </div>

//         {property.furnishingStatus === FurnishingStatus.FURNISHED &&
//           formData.startDate &&
//           formData.endDate && (
//             <div className="price-summary p-3 bg-light rounded mb-4">
//               <div className="d-flex justify-content-between">
//                 <span>Total du séjour</span>
//                 <span className="fw-bold">
//                   {calculateTotalPrice().toLocaleString()} FCFA
//                 </span>
//               </div>
//             </div>
//           )}

//         {!isAuthenticated ? (
//           <a
//             href="#"
//             className="btn btn-primary w-100 d-flex align-items-center justify-content-center"
//             data-bs-toggle="modal"
//             data-bs-target="#loginSignupModal"
//           >
//             <i className="far fa-user-circle me-2"></i>
//             <span>Se connecter / S'inscrire</span>
//           </a>
//         ) : (
//           (!user?.adminAgency || !(user?.userType == "AGENT")) && (
//             <button
//               type="submit"
//               className="btn btn-primary w-100"
//               disabled={
//                 !formData.startDate ||
//                 (property.furnishingStatus === FurnishingStatus.FURNISHED &&
//                   !formData.endDate)
//               }
//             >
//               {property.furnishingStatus === FurnishingStatus.FURNISHED
//                 ? "Continuer la réservation"
//                 : "Continuer la demande de visite"}
//             </button>
//           )
//         )}
//       </form>
//     </div>
//   );

//   // Version desktop
//   if (!isMobile) {
//     return (
//       <div className="booking-card">
//         <BookingContent />
//       </div>
//     );
//   }

//   // Version mobile
//   return (
//     <>
//       <button 
//         className="booking-float-button" 
//         onClick={() => setIsOpen(true)}
//       >
//         <div className="d-flex justify-content-between align-items-center">
//           <div>
//             <div className="price-text fw-bold">
//               {property.furnishingStatus === FurnishingStatus.FURNISHED
//                 ? `${property.rentalPrice?.toLocaleString()} FCFA/nuit`
//                 : `${property.rentalPrice?.toLocaleString()} FCFA/visite`}
//             </div>
//             <div className="action-text">
//               {property.furnishingStatus === FurnishingStatus.FURNISHED
//                 ? "Réserver un séjour"
//                 : "Programmer une visite"}
//             </div>
//           </div>
//           <i className="fas fa-arrow-right"></i>
//         </div>
//       </button>

//       <Sheet
//         isOpen={isOpen}
//         onClose={() => setIsOpen(false)}
//         snapPoints={[0.95, 0.5]}
//         initialSnap={0}
//       >
//         <Sheet.Container>
//           <Sheet.Header>
//             <div className="sheet-header px-3 py-2">
//               <div className="sheet-indicator mx-auto" />
//             </div>
//           </Sheet.Header>
//           <Sheet.Content>
//             <BookingContent />
//           </Sheet.Content>
//         </Sheet.Container>
//         <Sheet.Backdrop onTap={() => setIsOpen(false)} />
//       </Sheet>

//       <style jsx global>{`
//         .booking-float-button {
//           position: fixed;
//           bottom: 20px;
//           left: 50%;
//           transform: translateX(-50%);
//           width: calc(100% - 32px);
//           padding: 16px;
//           background: #eb6753;
//           border: none;
//           border-radius: 12px;
//           color: white;
//           box-shadow: 0 4px 12px rgba(0,0,0,0.1);
//           z-index: 1000;
//         }

//         .sheet-indicator {
//           width: 40px;
//           height: 4px;
//           background: #e0e0e0;
//           border-radius: 2px;
//         }

//         .booking-form-container {
//           max-height: calc(100vh - 70px);
//           overflow-y: auto;
//         }

//         .react-modal-sheet-container {
//           border-radius: 20px 20px 0 0 !important;
//         }

//         .react-modal-sheet-header {
//           height: auto !important;
//         }

//         .react-modal-sheet-drag-indicator {
//           display: none !important;
//         }

//         .flatpickr-input {
//           background-color: white !important;
//         }

//         .date-input {
//           background: white !important;
//         }

//         .price-text {
//           font-size: 16px;
//         }

//         .action-text {
//           font-size: 14px;
//           opacity: 0.9;
//         }

//         /* Styles Flatpickr */
//         .flatpickr-calendar {
//           background: white !important;
//           box-shadow: 0 4px 12px rgba(0,0,0,0.1) !important;
//         }

//         .flatpickr-day.selected {
//           background: #eb6753 !important;
//           border-color: #eb6753 !important;
//         }

//         .flatpickr-day.inRange {
//           background: #ffeae7 !important;
//           border-color: #ffeae7 !important;
//         }

//         .flatpickr-day.selected.startRange,
//         .flatpickr-day.selected.endRange {
//           background: #eb6753 !important;
//         }

//         .flatpickr-day.inRange:hover {
//           background: #ffded9 !important;
//         }

//         .flatpickr-day.today {
//           border-color: #eb6753 !important;
//         }

//         .flatpickr-day.today:hover {
//           background: #eb6753 !important;
//           color: white !important;
//         }

//         .flatpickr-time input:hover,
//         .flatpickr-time input:focus {
//           background: #ffeae7 !important;
//         }
//       `}</style>
//     </>
//   );
// };

// export default ScheduleBooking;