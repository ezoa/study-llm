"use client";

import { useEffect, useState } from 'react';
import { useApi } from '@/lib/api-client';
import { toast } from 'react-hot-toast';
import Image from 'next/image';
import Link from 'next/link';
import { PropertyFormData } from '@/types/property';
import { useFavoriteService } from '@/services/favorites.service';

const VIEW_MODES = {
  GRID: 'grid',
  LIST: 'list',
} as const;

type ViewMode = typeof VIEW_MODES[keyof typeof VIEW_MODES];

const FavoritesSection = () => {
  const api = useApi();
  const [favorites, setFavorites] = useState<PropertyFormData[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>(VIEW_MODES.GRID);
  const [sortBy, setSortBy] = useState('date');
  const [filterType, setFilterType] = useState('all');
  const { removeFromFavorites } = useFavoriteService();

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      const response = await api.get<PropertyFormData[]>('/favorites');
      setFavorites(response);
    } catch (error) {
      console.error('Erreur lors du chargement des favoris:', error);
      toast.error('Erreur lors du chargement des favoris');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const handleRemoveFavorite = async (propertyId: string) => {
    try {
      await removeFromFavorites(propertyId);
      setFavorites(prev => prev.filter(fav => fav.id !== propertyId));
      toast.success('Retiré des favoris');
    } catch (error) {
      console.error('Erreur lors du retrait des favoris:', error);
      toast.error('Une erreur est survenue');
    }
  };

  const filteredAndSortedFavorites = favorites
    .filter(property => {
      if (filterType === 'all') return true;
      return property.listingType === filterType;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return (a.listingType === 'rent' ? a.rentalPrice : a.price) - 
                 (b.listingType === 'rent' ? b.rentalPrice : b.price);
        case 'price-desc':
          return (b.listingType === 'rent' ? b.rentalPrice : b.price) - 
                 (a.listingType === 'rent' ? a.rentalPrice : a.price);
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  if (favorites.length === 0) {
    return (
      <div className="empty-state text-center py-5">
        <div className="empty-icon mb-3">
          <i className="far fa-heart"></i>
        </div>
        <h4 className="mb-2">Aucun favori</h4>
        <p className="text-muted mb-4">Vous n'avez pas encore ajouté de propriétés à vos favoris.</p>
        <Link href="/property-list" className="ud-btn btn-thm">
          Découvrir des propriétés
        </Link>
      </div>
    );
  }

  return (
    <div className="favorites-section">
      {/* En-tête avec filtres et contrôles */}
      <div className="controls-header mb-4">
        <div className="row align-items-center">
          <div className="col-md-6 mb-3 mb-md-0">
            <h4 className="mb-1">Mes Favoris</h4>
            <p className="text-muted mb-0">
              {filteredAndSortedFavorites.length} propriété{filteredAndSortedFavorites.length > 1 ? 's' : ''} enregistrée{filteredAndSortedFavorites.length > 1 ? 's' : ''}
            </p>
          </div>
          <div className="col-md-6">
            <div className="d-flex gap-3 justify-content-md-end">
              {/* Filtres */}
              <select 
                className="form-select w-auto"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="all">Tous les types</option>
                <option value="rent">Location</option>
                <option value="sale">Vente</option>
              </select>

              {/* Tri */}
              <select 
                className="form-select w-auto"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="date">Plus récents</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
              </select>

              {/* Vue */}
              <div className="btn-group" role="group">
                <button
                  type="button"
                  className={`btn ${viewMode === VIEW_MODES.GRID ? 'btn-thm' : 'btn-light'}`}
                  onClick={() => setViewMode(VIEW_MODES.GRID)}
                >
                  <i className="far fa-grid-2"></i>
                </button>
                <button
                  type="button"
                  className={`btn ${viewMode === VIEW_MODES.LIST ? 'btn-thm' : 'btn-light'}`}
                  onClick={() => setViewMode(VIEW_MODES.LIST)}
                >
                  <i className="far fa-list"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Liste des favoris */}
      <div className={viewMode === VIEW_MODES.GRID ? 'row g-4' : 'list-view'}>
        {filteredAndSortedFavorites.map((property) => (
          <div 
            key={property.id} 
            className={viewMode === VIEW_MODES.GRID ? 'col-md-6 col-lg-4' : 'mb-4'}
          >
            <div className={`property-card h-100 border-0 shadow-sm position-relative ${viewMode === VIEW_MODES.LIST ? 'list-card' : ''}`}>
              {/* Image et badges */}
              <div className="property-image position-relative">
                <Link href={`/properties/${property.id}`}>
                  <div style={{ height: viewMode === VIEW_MODES.LIST ? '240px' : '200px', position: 'relative' }}>
                    <Image
                      src={property.images[0]}
                      alt={property.title}
                      fill
                      className="object-fit-cover rounded-top"
                    />
                  </div>
                </Link>

                {/* Badge type */}
                <div className="property-badge">
                  <span className={`badge ${property.listingType === 'rent' ? 'bg-info' : 'bg-primary'}`}>
                    {property.listingType === 'rent' ? 'À Louer' : 'À Vendre'}
                  </span>
                </div>

                {/* Action favoris */}
                <button
                  onClick={() => handleRemoveFavorite(property.id)}
                  className="btn-remove-favorite"
                  title="Retirer des favoris"
                >
                  <i className="far fa-heart"></i>
                </button>
              </div>

              {/* Contenu */}
              <div className="card-body">
                <div className="property-content">
                  <div className="property-title mb-2">
                    <Link href={`/properties/${property.id}`} className="text-decoration-none">
                      <h5 className="mb-0 text-truncate">{property.title}</h5>
                    </Link>
                    <p className="text-muted small mb-2 text-truncate">
                      {property.address?.display_name}
                    </p>
                  </div>

                  <div className="property-details mb-3">
                    {property.propertyType.title !== "Terrain" ? (
                      <div className="d-flex gap-3">
                        <div className="detail-item">
                          <i className="far fa-bed text-primary me-1"></i>
                          <span>{property.bedrooms} ch.</span>
                        </div>
                        <div className="detail-item">
                          <i className="far fa-bath text-primary me-1"></i>
                          <span>{property.bathrooms} sdb.</span>
                        </div>
                        <div className="detail-item">
                          <i className="far fa-ruler-combined text-primary me-1"></i>
                          <span>{property.squareFootage} m²</span>
                        </div>
                      </div>
                    ) : (
                      <div className="detail-item">
                        <i className="far fa-ruler-combined text-primary me-1"></i>
                        <span>Superficie : {property.squareFootage} m²</span>
                      </div>
                    )}
                  </div>

                  <div className="property-footer d-flex justify-content-between align-items-center">
                    <div className="price">
                      <strong className="text-primary">
                        {property.listingType === 'rent'
                          ? `${property.rentalPrice?.toLocaleString()} FCFA`
                          : `${property.price?.toLocaleString()} FCFA`}
                      </strong>
                      {property.listingType === 'rent' && <small className="text-muted">/mois</small>}
                    </div>
                    <Link
                      href={`/properties/${property.id}`}
                      className="btn btn-outline-primary btn-sm"
                    >
                      Voir détails
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .empty-state .empty-icon {
          font-size: 3rem;
          color: #ddd;
        }

        .controls-header select {
          min-width: 140px;
        }

        .property-card {
          transition: transform 0.3s ease;
        }

        .property-card:hover {
          transform: translateY(-5px);
        }

        .list-card {
          display: flex;
          flex-direction: row;
        }

        .list-card .property-image {
          flex: 0 0 350px;
        }

        .property-badge {
          position: absolute;
          top: 15px;
          left: 15px;
        }

        .btn-remove-favorite {
          position: absolute;
          top: 15px;
          right: 15px;
          width: 32px;
          height: 32px;
          padding: 0;
          border-radius: 50%;
          background: white;
          border: none;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          color: #dc3545;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-remove-favorite:hover {
          transform: scale(1.1);
          background-color: #dc3545;
          color: white;
        }

        .property-title h5 {
          color: #2d3436;
          font-weight: 600;
        }

        .detail-item {
          font-size: 0.875rem;
          color: #636e72;
        }

        .price {
          font-size: 1.1rem;
        }

        .price small {
          font-size: 0.75rem;
          margin-left: 4px;
        }

        @media (max-width: 768px) {
          .list-card {
            flex-direction: column;
          }

          .list-card .property-image {
            flex: none;
          }
        }
      `}</style>
    </div>
  );
};

export default FavoritesSection;