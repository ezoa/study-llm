// components/EmptyState.tsx
import Link from "next/link";

const EmptyState = () => {
  return (
    <div className="empty-state-container">
      <div className="empty-state-content">
        <div className="icon-container">
          <span className="flaticon-like text-thm" />
        </div>
        <h3>Aucun favori pour le moment</h3>
        <p>Explorez nos propriétés et ajoutez-les à vos favoris</p>
        <Link href="/listing" className="ud-btn btn-thm">
          Explorer les propriétés
        </Link>
      </div>

      <style jsx>{`
        .empty-state-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 400px;
          width: 100%;
          padding: 2rem;
        }

        .empty-state-content {
          text-align: center;
          max-width: 400px;
        }

        .icon-container {
          margin-bottom: 1.5rem;
        }

        .icon-container span {
          font-size: 4rem;
          opacity: 0.7;
        }

        h3 {
          margin-bottom: 1rem;
          font-size: 1.5rem;
          font-weight: 600;
        }

        p {
          color: #64748b;
          margin-bottom: 2rem;
        }
      `}</style>
    </div>
  );
};

export default EmptyState;
