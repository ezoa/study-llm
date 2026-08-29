// components/LoadingProperties.tsx
const LoadingProperties = () => {
  return (
    <div className="container">
      <div className="row">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="col-sm-6 col-lg-6 mb30">
            <div className="property-loading-card">
              <div className="image-skeleton animate-pulse"></div>
              <div className="content-skeleton">
                <div className="title-skeleton animate-pulse"></div>
                <div className="price-skeleton animate-pulse"></div>
                <div className="details-skeleton">
                  <div className="detail animate-pulse"></div>
                  <div className="detail animate-pulse"></div>
                  <div className="detail animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .property-loading-card {
          background: white;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .image-skeleton {
          width: 100%;
          height: 220px;
          background: #e2e8f0;
          border-radius: 10px 10px 0 0;
        }

        .content-skeleton {
          padding: 20px;
        }

        .title-skeleton {
          height: 24px;
          background: #e2e8f0;
          border-radius: 4px;
          margin-bottom: 15px;
          width: 80%;
        }

        .price-skeleton {
          height: 20px;
          background: #e2e8f0;
          border-radius: 4px;
          margin-bottom: 20px;
          width: 60%;
        }

        .details-skeleton {
          display: flex;
          gap: 10px;
        }

        .detail {
          height: 16px;
          background: #e2e8f0;
          border-radius: 4px;
          flex: 1;
        }

        @keyframes pulse {
          0% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
          100% {
            opacity: 1;
          }
        }

        .animate-pulse {
          animation: pulse 1.5s ease-in-out infinite;
        }

        @media (max-width: 768px) {
          .image-skeleton {
            height: 180px;
          }

          .content-skeleton {
            padding: 15px;
          }
        }
      `}</style>
    </div>
  );
};

export default LoadingProperties;
