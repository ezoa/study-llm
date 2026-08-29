// components/property/LoadingPropertyDetail.tsx
const LoadingPropertyDetail = () => {
  return (
    <div className="property-detail-loading">
      {/* Header Skeleton */}
      <div className="container">
        <div className="header-skeleton animate-pulse mb30">
          <div className="row">
            <div className="col-lg-8">
              <div className="title-skeleton"></div>
              <div className="address-skeleton"></div>
            </div>
            <div className="col-lg-4">
              <div className="price-skeleton"></div>
            </div>
          </div>
        </div>

        {/* Gallery Skeleton */}
        <div className="gallery-skeleton animate-pulse mb30">
          <div className="row">
            <div className="col-md-8">
              <div className="main-image-skeleton"></div>
            </div>
            <div className="col-md-4">
              <div className="thumbnail-grid">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="thumb-skeleton"></div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Content Skeleton */}
        <div className="row">
          <div className="col-lg-8">
            <div className="content-skeleton animate-pulse">
              {/* Overview */}
              <div className="section-skeleton mb30">
                <div className="section-title-skeleton"></div>
                <div className="overview-grid">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="overview-item-skeleton"></div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="section-skeleton mb30">
                <div className="section-title-skeleton"></div>
                <div className="text-lines">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="text-line-skeleton"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            {/* Sidebar Skeleton */}
            <div className="sidebar-skeleton animate-pulse">
              <div className="booking-skeleton"></div>
              <div className="agent-skeleton mt30"></div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .property-detail-loading {
          padding: 60px 0;
          background-color: #f7f7f7;
        }

        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        @keyframes pulse {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        .header-skeleton {
          background: white;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 4px 18px rgba(0, 0, 0, 0.08);
        }

        .title-skeleton {
          height: 36px;
          background: #e2e8f0;
          border-radius: 6px;
          margin-bottom: 15px;
          width: 70%;
        }

        .address-skeleton {
          height: 20px;
          background: #e2e8f0;
          border-radius: 4px;
          width: 50%;
        }

        .price-skeleton {
          height: 40px;
          background: #e2e8f0;
          border-radius: 6px;
          width: 100%;
        }

        .gallery-skeleton {
          background: white;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 4px 18px rgba(0, 0, 0, 0.08);
        }

        .main-image-skeleton {
          width: 100%;
          height: 400px;
          background: #e2e8f0;
          border-radius: 8px;
        }

        .thumbnail-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }

        .thumb-skeleton {
          width: 100%;
          height: 95px;
          background: #e2e8f0;
          border-radius: 6px;
        }

        .section-skeleton {
          background: white;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 4px 18px rgba(0, 0, 0, 0.08);
        }

        .section-title-skeleton {
          height: 28px;
          background: #e2e8f0;
          border-radius: 4px;
          width: 200px;
          margin-bottom: 20px;
        }

        .overview-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
        }

        .overview-item-skeleton {
          height: 80px;
          background: #e2e8f0;
          border-radius: 8px;
        }

        .text-lines {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .text-line-skeleton {
          height: 16px;
          background: #e2e8f0;
          border-radius: 4px;
          width: 100%;
        }

        .sidebar-skeleton {
          position: sticky;
          top: 20px;
        }

        .booking-skeleton {
          height: 400px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 18px rgba(0, 0, 0, 0.08);
        }

        .agent-skeleton {
          height: 300px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 18px rgba(0, 0, 0, 0.08);
        }

        @media (max-width: 768px) {
          .main-image-skeleton {
            height: 300px;
          }

          .overview-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .thumb-skeleton {
            height: 70px;
          }
        }

        @media (max-width: 576px) {
          .overview-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default LoadingPropertyDetail;
