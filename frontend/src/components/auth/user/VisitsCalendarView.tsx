"use client";

import React, { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
// import frLocale from '@fullcalendar/core/locales/fr';
import { Sheet } from 'react-modal-sheet';

const VisitsCalendarView = ({ 
  visits, 
  setSelectedProperty, 
  setShowPropertyDetails 
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Gestionnaire d'événement lors du clic sur un événement
  const handleEventClick = (clickInfo) => {
    const visit = clickInfo.event.extendedProps.visit;
    setSelectedProperty(visit);
    setShowPropertyDetails(true);
    if (isMobile) setIsModalOpen(false);
  };

  // Configuration des événements
  const events = visits.map(visit => ({
    title: visit.property.title,
    start: visit.wishDate,
    visit: visit, // Données supplémentaires
    className: `event-${visit.status}` // Pour personnaliser le style
  }));

  const calendarOptions = {
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
    initialView: isMobile ? 'dayGridMonth' : 'timeGridWeek',
    events: events,
    // locale: frLocale,
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: isMobile ? 'dayGridMonth,listMonth' : 'dayGridMonth,timeGridWeek,timeGridDay'
    },
    eventClick: handleEventClick,
    height: 'auto',
    eventContent: (arg) => (
      <div>
        <div>{arg.event.title}</div>
        <div style={{ fontSize: '0.8em' }}>
          {new Date(arg.event.start).toLocaleTimeString('fr-FR', { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </div>
      </div>
    ),
    eventClassNames: (arg) => {
      const status = arg.event.extendedProps.visit.status;
      return [`event-${status}`];
    }
  };

  if (isMobile) {
    return (
      <>
        <button 
          className="btn btn-primary w-100 mb-3"
          onClick={() => setIsModalOpen(true)}
        >
          <i className="fas fa-calendar-alt me-2"></i>
          Voir le calendrier des visites
        </button>

        <Sheet
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          snapPoints={[0.9]}
          initialSnap={0}
        >
          <Sheet.Container>
            <Sheet.Header>
              <div className="px-4 py-3">
                <div className="d-flex justify-content-between align-items-center">
                  <h6 className="mb-0">Calendrier des visites</h6>
                  <button 
                    className="btn-close"
                    onClick={() => setIsModalOpen(false)}
                  />
                </div>
                <div className="sheet-indicator mx-auto mt-2" />
              </div>
            </Sheet.Header>
            <Sheet.Content>
              <div className="px-4 calendar-mobile-container">
                <FullCalendar {...calendarOptions} />
              </div>
            </Sheet.Content>
          </Sheet.Container>
          <Sheet.Backdrop onTap={() => setIsModalOpen(false)} />
        </Sheet>

        <style jsx global>{`
          .calendar-mobile-container {
            height: calc(90vh - 80px);
            overflow-y: auto;
            padding-bottom: 20px;
          }

          .sheet-indicator {
            width: 40px;
            height: 4px;
            background: #e0e0e0;
            border-radius: 2px;
          }

          /* Styles mobiles pour le calendrier */
          @media (max-width: 768px) {
            .fc-toolbar {
              flex-direction: column;
              gap: 8px;
            }

            .fc-toolbar-title {
              font-size: 16px;
              font-weight: 500;
            }

            .fc-button-group {
              width: 100%;
              display: flex !important;
              gap: 4px;
            }

            .fc-button-group button {
              flex: 1;
              padding: 6px !important;
            }

            .fc-col-header {
              padding: 4px !important;
            }

            .fc-event {
              padding: 2px 4px !important;
            }
          }

          .event-new .fc-event {
            background-color: #2196f3 !important;
            border-color: #2196f3 !important;
          }

          .event-confirmed .fc-event {
            background-color: #4caf50 !important;
            border-color: #4caf50 !important;
          }

          .event-cancelled .fc-event {
            background-color: #f44336 !important;
            border-color: #f44336 !important;
          }

          .event-completed .fc-event {
            background-color: #9e9e9e !important;
            border-color: #9e9e9e !important;
          }
        `}</style>
      </>
    );
  }

  return (
    <div className="visits-calendar">
      <FullCalendar {...calendarOptions} />
    </div>
  );
};

export default VisitsCalendarView;