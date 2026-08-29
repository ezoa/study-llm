import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
// import frLocale from '@fullcalendar/core/locales/fr';
import { Reservation } from './ReservationsTable';
// import { Reservation } from '@/types/reservation';

interface ReservationsCalendarProps {
  reservations: Reservation[];
  onEventClick: (reservation: Reservation) => void;
}

const ReservationsCalendar: React.FC<ReservationsCalendarProps> = ({ 
  reservations, 
  onEventClick 
}) => {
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

  return (
    <div className="reservations-calendar">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek'
        }}
        // locale={frLocale}
        events={events}
        eventClick={(info) => {
          const reservation = reservations.find(r => r.id === info.event.id);
          if (reservation) {
            onEventClick(reservation);
          }
        }}
        eventContent={renderEventContent}
        height="auto"
        stickyHeaderDates={true}
        nowIndicator={true}
        dayMaxEvents={3}
        eventDisplay="block"
        views={{
          dayGridMonth: {
            dayMaxEvents: 3,
            moreLinkText: infos => `+ ${infos} autres`
          }
        }}
      />

      <style jsx global>{`
        .reservations-calendar {
          background: white;
          padding: 1rem;
          border-radius: 8px;
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }

        .fc {
          --fc-border-color: #eee;
          --fc-today-bg-color: rgba(235, 103, 83, 0.05);
          --fc-event-bg-color: #eb6753;
          --fc-event-border-color: #eb6753;
          --fc-now-indicator-color: #eb6753;
        }

        .fc .fc-toolbar {
          padding: 1rem 0;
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

        .event-content {
          padding: 2px 4px;
          font-size: 12px;
        }

        .event-title {
          font-weight: 500;
          margin-bottom: 2px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .event-info {
          font-size: 11px;
          opacity: 0.8;
        }

        .status-available {
          background-color: #2196f3 !important;
          border-color: #2196f3 !important;
        }

        .status-occupied {
          background-color: #4caf50 !important;
          border-color: #4caf50 !important;
        }

        .status-cancelled {
          background-color: #f44336 !important;
          border-color: #f44336 !important;
        }

        .status-completed {
          background-color: #9e9e9e !important;
          border-color: #9e9e9e !important;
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