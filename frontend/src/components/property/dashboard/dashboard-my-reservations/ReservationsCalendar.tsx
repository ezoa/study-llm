import React, { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
import { Sheet } from 'react-modal-sheet';
import { Reservation } from './ReservationsTable';

interface ReservationsCalendarProps {
  reservations: Reservation[];
  onEventClick: (reservation: Reservation) => void;
}

const ReservationsCalendar: React.FC<ReservationsCalendarProps> = ({ 
  reservations, 
  onEventClick 
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isCalendarModalOpen, setIsCalendarModalOpen] = useState(false);

  // Détection du mode mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Transformer les réservations en événements pour le calendrier
  const events = reservations.map(reservation => ({
    id: reservation.id,
    title: `${reservation.property.title} - ${reservation.userInfo.firstName} ${reservation.userInfo.lastName}`,
    start: new Date(reservation.debut),
    end: new Date(reservation.fin),
    extendedProps: {
      status: reservation.status,
      price: reservation.price,
      propertyTitle: reservation.property.title,
      propertyType: reservation.property.propertyType.title,
      contact: reservation.userInfo.contact
    },
    className: `status-${reservation.status}`,
    description: reservation.description || ''
  }));

  const calendarOptions = {
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin],
    initialView: isMobile ? 'dayGridMonth' : 'dayGridMonth',
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: isMobile ? 'dayGridMonth,listWeek' : 'dayGridMonth,timeGridWeek,timeGridDay,listWeek'
    },
    events: events,
    eventClick: (info) => {
      const reservation = reservations.find(r => r.id === info.event.id);
      if (reservation) {
        onEventClick(reservation);
        if (isMobile) setIsCalendarModalOpen(false);
      }
    },
    eventContent: renderEventContent,
    height: 'auto',
    stickyHeaderDates: true,
    nowIndicator: true,
    dayMaxEvents: 3,
    eventDisplay: "block",
    views: {
      dayGridMonth: {
        dayMaxEvents: 3,
        moreLinkText: infos => `+ ${infos} autres`
      }
    }
  };

  // Rendu du calendrier
  const calendarContent = (
    <FullCalendar {...calendarOptions} />
  );

  // Rendu conditionnel
  if (isMobile) {
    return (
      <>
        <button 
          className="btn btn-primary w-100 mb-3"
          onClick={() => setIsCalendarModalOpen(true)}
        >
          <i className="fas fa-calendar-alt me-2"></i>
          Calendrier des réservations
        </button>

        <Sheet
          isOpen={isCalendarModalOpen}
          onClose={() => setIsCalendarModalOpen(false)}
          snapPoints={[0.9]}
          initialSnap={0}
        >
          <Sheet.Container style={{ zIndex: 99999 }}>
            <Sheet.Header style={{ zIndex: 99999 }}>
              <div className="px-4 py-3">
                <div className="d-flex justify-content-between align-items-center">
                  <h6 className="mb-0">Calendrier des réservations</h6>
                  <button 
                    className="btn-close"
                    onClick={() => setIsCalendarModalOpen(false)}
                  />
                </div>
                <div className="sheet-indicator mx-auto mt-2" />
              </div>
            </Sheet.Header>
            <Sheet.Content style={{ zIndex: 99999, position: 'relative' }}>
              <div className="px-4 calendar-mobile-container">
                {calendarContent}
              </div>
            </Sheet.Content>
            <Sheet.Backdrop 
              onTap={() => setIsCalendarModalOpen(false)} 
              style={{ zIndex: 9999 }}
            />
          </Sheet.Container>
        </Sheet>

        <style jsx global>{`
          .calendar-mobile-container {
            height: calc(90vh - 80px);
            overflow-y: auto;
            padding-bottom: 20px;
            position: relative;
            z-index: 99999;
          }

          .sheet-indicator {
            width: 40px;
            height: 4px;
            background: #e0e0e0;
            border-radius: 2px;
          }

          /* Écraser les z-index potentiels */
          .ReactModalSheet__container,
          .ReactModalSheet__backdrop {
            z-index: 99999 !important;
          }

          /* Styles du calendrier */
          .reservations-calendar {
            background: white;
            padding: 1rem;
            border-radius: 8px;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
          }

          /* Autres styles du calendrier */
          .fc {
            --fc-border-color: #eee;
            --fc-today-bg-color: rgba(235, 103, 83, 0.05);
            --fc-event-bg-color: #eb6753;
            --fc-event-border-color: #eb6753;
            --fc-now-indicator-color: #eb6753;
            position: relative;
            z-index: 99999;
          }

          /* Menus déroulants du calendrier */
          .fc-popover {
            z-index: 99999 !important;
          }
        `}</style>
      </>
    );
  }

  // Rendu desktop
  return (
    <div className="reservations-calendar">
      {calendarContent}

      <style jsx global>{`
        .reservations-calendar {
          background: white;
          padding: 1rem;
          border-radius: 8px;
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }
      `}</style>
    </div>
  );
};

// Fonction pour personnaliser le rendu des événements
const renderEventContent = (eventInfo: any) => {
  return (
    <div className="event-content">
      <div className="event-title">
        {eventInfo.event.title}
      </div>
      <div className="event-info">
        {eventInfo.event.extendedProps.propertyType} - {eventInfo.event.extendedProps.price.toLocaleString()} FCFA
      </div>
    </div>
  );
};

export default ReservationsCalendar;