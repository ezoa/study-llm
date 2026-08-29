import React, { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
import { Sheet } from 'react-modal-sheet';

const VisitsCalendar = ({ visits, onEventClick }) => {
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

  // Transformer les visites en événements pour le calendrier
  const events = visits.map(visit => ({
    id: visit.id,
    title: `${visit.userInfo.firstName} ${visit.userInfo.lastName}`,
    start: new Date(visit.wishDate),
    end: new Date(new Date(visit.wishDate).getTime() + 60 * 60 * 1000), // Durée de 1h par défaut
    extendedProps: {
      status: visit.status,
      description: visit.description,
      contact: visit.userInfo.contact,
      email: visit.userInfo.email
    },
    className: `status-${visit.status}`,
  }));

  const calendarOptions = {
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin],
    initialView: isMobile ? 'dayGridMonth' : 'timeGridWeek',
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: isMobile ? 'dayGridMonth,listWeek' : 'dayGridMonth,timeGridWeek,timeGridDay,listWeek'
    },
    events: events,
    slotMinTime: "09:00:00",
    slotMaxTime: "19:00:00",
    allDaySlot: false,
    eventClick: (info) => {
      onEventClick(info.event);
      if (isMobile) setIsCalendarModalOpen(false);
    },
    eventContent: renderEventContent,
    height: 'auto',
    stickyHeaderDates: true,
    nowIndicator: true,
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
          Calendrier des visites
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
                  <h6 className="mb-0">Calendrier des visites</h6>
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
          .visits-calendar {
            margin-top: 2rem;
            box-shadow: 0 0 20px rgba(0,0,0,0.05);
            border-radius: 12px;
            overflow: hidden;
          }

          .fc {
            --fc-border-color: #eee;
            --fc-today-bg-color: rgba(235, 103, 83, 0.05);
            --fc-event-bg-color: #eb6753;
            --fc-event-border-color: #eb6753;
            --fc-now-indicator-color: #eb6753;
            position: relative;
            z-index: 99999;
          }

          /* Styles existants du calendrier */
          .fc .fc-toolbar {
            padding: 1rem;
          }

          .fc .fc-toolbar-title {
            font-size: 1.25rem;
            font-weight: 600;
          }

          .fc .fc-button {
            background: #f8f9fa;
            border: 1px solid #eee;
            color: #333;
            text-transform: capitalize;
            padding: 0.5rem 1rem;
            font-weight: 500;
            transition: all 0.3s ease;
          }

          .fc .fc-button:hover {
            background: #eb6753;
            border-color: #eb6753;
            color: white;
          }

          .fc .fc-button-active {
            background: #eb6753 !important;
            border-color: #eb6753 !important;
            color: white !important;
          }

          .status-new {
            background-color: #007bff !important;
            border-color: #007bff !important;
          }

          .status-accepted {
            background-color: #28a745 !important;
            border-color: #28a745 !important;
          }

          .status-rejected {
            background-color: #dc3545 !important;
            border-color: #dc3545 !important;
          }

          .status-cancelled {
            background-color: #6c757d !important;
            border-color: #6c757d !important;
          }

          .fc-event {
            border-radius: 4px;
            padding: 2px 4px;
            cursor: pointer;
          }

          .visit-event {
            display: flex;
            flex-direction: column;
            gap: 2px;
            font-size: 12px;
          }

          .visit-time {
            font-weight: 600;
          }

          .visit-name {
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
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
    <div className="visits-calendar card">
      <div className="card-body">
        {calendarContent}
      </div>

      <style jsx global>{`
        .visits-calendar {
          margin-top: 2rem;
          box-shadow: 0 0 20px rgba(0,0,0,0.05);
          border-radius: 12px;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

// Fonction pour personnaliser le rendu des événements
const renderEventContent = (eventInfo) => {
  return (
    <div className="visit-event">
      <div className="visit-time">
        {eventInfo.event.start.toLocaleTimeString('fr-FR', { 
          hour: '2-digit', 
          minute: '2-digit' 
        })}
      </div>
      <div className="visit-name">{eventInfo.event.title}</div>
    </div>
  );
};

export default VisitsCalendar;