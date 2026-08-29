import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
// import frLocale from '@fullcalendar/core/locales/fr';


const VisitsCalendar = ({ visits, onEventClick }) => {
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

  return (
    <div className="visits-calendar card">
      <div className="card-body">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
          initialView="timeGridWeek"
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek'
          }}
        //   locale={frLocale}
          events={events}
          slotMinTime="09:00:00"
          slotMaxTime="19:00:00"
          allDaySlot={false}
          eventClick={info => onEventClick(info.event)}
          eventContent={renderEventContent}
          height="auto"
          stickyHeaderDates={true}
          nowIndicator={true}
        />
      </div>

      <style jsx global>{`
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
        }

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