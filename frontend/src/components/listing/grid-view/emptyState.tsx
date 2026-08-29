"use client";

const EmptyState = () => {
  return (
    <div className="empty-state-container text-center py-5 my-5">
      <div className="empty-state-content">
        {/* Illustration animée */}
        <div className="illustration-container mb-4">
          <svg
            className="empty-building-animation"
            width="200"
            height="200"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 21H21"
              className="svg-elem-1"
              stroke="#eb6753"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M5 21V7L13 3V21"
              className="svg-elem-2"
              stroke="#eb6753"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M19 21V11L13 7"
              className="svg-elem-3"
              stroke="#eb6753"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9 9V9.01"
              className="svg-elem-4"
              stroke="#eb6753"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9 13V13.01"
              className="svg-elem-5"
              stroke="#eb6753"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9 17V17.01"
              className="svg-elem-6"
              stroke="#eb6753"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h3 className="mb-3">Aucune propriété disponible</h3>
        <p className="text-muted mb-4">
          Soyez le premier à ajouter une propriété exceptionnelle à notre
          catalogue
        </p>

        {/* Bouton d'action */}
        {/* <button
          className="ud-btn btn-thm"
          onClick={() => (window.location.href = "/dashboard/add-property")}
        >
          Ajouter une propriété
          <i className="fal fa-arrow-right-long ms-2"></i>
        </button> */}
      </div>

      <style jsx>{`
        .empty-state-container {
          min-height: 400px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: white;
          border-radius: 12px;
          box-shadow: 0 0 20px rgba(0, 0, 0, 0.03);
        }

        .empty-state-content {
          max-width: 400px;
          margin: 0 auto;
        }

        .illustration-container {
          animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
          100% {
            transform: translateY(0px);
          }
        }

        .svg-elem-1,
        .svg-elem-2,
        .svg-elem-3,
        .svg-elem-4,
        .svg-elem-5,
        .svg-elem-6 {
          stroke-dasharray: 100;
          stroke-dashoffset: 100;
          animation: draw 3s ease forwards;
        }

        @keyframes draw {
          to {
            stroke-dashoffset: 0;
          }
        }

        .empty-building-animation {
          transform-origin: center;
          animation: scale 3s ease-out forwards;
        }

        @keyframes scale {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        h3 {
          color: #1b1b1b;
          font-weight: 600;
          opacity: 0;
          animation: fadeUp 0.5s ease forwards 0.5s;
        }

        p {
          opacity: 0;
          animation: fadeUp 0.5s ease forwards 0.7s;
        }

        button {
          opacity: 0;
          animation: fadeUp 0.5s ease forwards 0.9s;
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default EmptyState;
