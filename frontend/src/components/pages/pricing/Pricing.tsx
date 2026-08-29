"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useApi } from "@/lib/api-client";
import { useTranslations } from 'next-intl';
interface Offer {
  id: string;
  title: string;
  description: string;
  propertyNumber: number;
  durationValidityDays: number;
  price: number;
  enable: boolean;
  createdAt: string;
  updatedAt: string;
}

interface OfferType {
  id: string;
  title: string;
  discountPercent?: number;
  monthAggregate: number;
  enable: boolean;
  createdAt: string;
  updatedAt: string;
}

const Pricing = () => {
  const [selectedOfferType, setSelectedOfferType] = useState<OfferType | null>(null);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [offerTypes, setOfferTypes] = useState<OfferType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const api = useApi();
  const t = useTranslations('common');

  // Débloquer le scroll dès que le composant est monté
  useEffect(() => {
    // Rétablir le scrolling normal
    document.body.style.overflow = 'auto';
    document.body.style.height = 'auto';
    
    // Nettoyer tous les styles overflow qui pourraient être définis ailleurs
    const htmlElement = document.documentElement;
    htmlElement.style.overflow = 'auto';
    htmlElement.style.height = 'auto';
    
    return () => {
      // S'assurer que les styles sont réinitialisés quand le composant est démonté
      document.body.style.overflow = '';
      document.body.style.height = '';
      htmlElement.style.overflow = '';
      htmlElement.style.height = '';
    };
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [offersResponse, offerTypesResponse] = await Promise.all([
          api.get<Offer[]>('/offers'),
          api.get<OfferType[]>('/offer-types')
        ]);
        
        setOffers(offersResponse);
        setOfferTypes(offerTypesResponse.filter(type => type.enable));
        // Par défaut, sélectionner le type mensuel
        const monthlyType = offerTypesResponse.find(type => type.title === "Mensuel");
        setSelectedOfferType(monthlyType || null);
      } catch (error) {
        console.error("Erreur lors de la récupération des données:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const getAdjustedPrice = (price: number) => {
    if (!selectedOfferType) return price;

    const multiplier = selectedOfferType.title === t('annual') ? 12 : 
                      selectedOfferType.title === t('week') ? 0.25 : 1;
    
    const discount = selectedOfferType.discountPercent || 0;
    const priceWithPeriod = price * multiplier;
    const finalPrice = priceWithPeriod * (1 - discount / 100);

    return Math.round(finalPrice);
  };

  const getDefaultFeatures = (propertyNumber: number, durationValidityDays: number) => [
    `${propertyNumber} ${t('properties_included')}`,
    `${t('validity')} ${durationValidityDays} ${t('days')}`,
    t('intuitive_interface'),
    t('technical_support'),
    t('regular_updates'),
    t('secure_backup')
  ];

  if (isLoading) {
    return (
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 text-center p-5">
            <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">{t('loading_offers')}</span>
            </div>
            <p className="mt-3">{t('loading_offers')}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pricing-wrapper">
      <div className="container" style={{ paddingBottom: '3rem' }}>
        {/* Indicateur de défilement sur mobile */}
        <div className="d-md-none text-center mb-2" style={{ 
          opacity: 0.8, 
          animation: 'pulse 2s infinite' 
        }}>
          <span className="badge bg-light text-dark">
            <i className="fas fa-arrow-left"></i> {t('scroll_to_see_all_offers')} <i className="fas fa-arrow-right"></i>
          </span>
        </div>

        {/* Période de facturation */}
        <div className="row justify-content-center mb-5" data-aos="fade-up" data-aos-delay="200">
          <div className="col-12">
            <div className="text-center">
              <div 
                className="btn-group bg-light rounded-pill p-2 d-inline-flex" 
                style={{ boxShadow: '0 .125rem .25rem rgba(0,0,0,.075)' }}
              >
                {offerTypes.map((type, index) => (
                  <button
                    key={type.id}
                    type="button"
                    className={`btn ${selectedOfferType?.id === type.id
                      ? 'btn-primary text-white'
                      : 'btn-light text-muted'} rounded-pill px-4`}
                    onClick={() => setSelectedOfferType(type)}
                    style={{
                      borderRadius: '0.5rem',
                      margin: '0.25rem'
                    }}
                  >
                    {type.title}
                    {type.discountPercent ? (
                      <span 
                        className="badge bg-warning text-dark ms-2 position-relative" 
                        style={{ fontSize: '0.65rem', top: '-8px' }}
                      >
                        -{type.discountPercent}%
                      </span>
                    ) : null}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Cards des offres - Scroll horizontal sur mobile uniquement */}
        <div 
          className="pricing-cards-container g-4" 
          data-aos="fade-up" 
          data-aos-delay="300"
          style={{
            padding: '0.5rem',
            display: 'flex',
            flexWrap: 'nowrap',
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            
          }}
        >
          {offers.map((offer, index) => (
            <div 
              className="pricing-card-container col-12 col-md-6 col-lg-4" 
              key={offer.id}
              style={{
                padding: '0.75rem'
              }}
            >
              <div 
                className={`card h-100 border-0 shadow-sm ${index === 1 ? "border-primary" : ""}`}
                style={{
                  transition: 'all 0.3s ease',
                  borderRadius: '1rem',
                  overflow: 'hidden',
                  transform: index === 1 ? 'scale(1.03)' : 'none',
                  zIndex: index === 1 ? 1 : 'auto',
                  border: index === 1 ? '2px solid #0d6efd' : 'none'
                }}
              >
                {index === 1 && (
                  <div style={{
                    width: '150px',
                    height: '150px',
                    overflow: 'hidden',
                    position: 'absolute',
                    zIndex: 1,
                    top: '-10px',
                    right: '-10px'
                  }}>
                    <span style={{
                      position: 'absolute',
                      display: 'block',
                      width: '225px',
                      padding: '8px 0',
                      backgroundColor: '#0d6efd',
                      boxShadow: '0 5px 10px rgba(0, 0, 0, 0.1)',
                      color: '#fff',
                      fontSize: '0.85rem',
                      textAlign: 'center',
                      fontWeight: 600,
                      left: '-25px',
                      top: '30px',
                      transform: 'rotate(45deg)'
                    }}>
                      {t('popular')}
                    </span>
                  </div>
                )}
                
                <div className="card-header bg-transparent border-0 text-center pt-4 pb-0">
                  <div className="mb-3">
                    <Image
                      width={60}
                      height={60}
                      className="price-icon"
                      src={`/images/icon/pricing-icon-${index + 1}.svg`}
                      alt={`Icône ${offer.title}`}
                    />
                  </div>
                  <h4 className="card-title fw-bold">{offer.title}</h4>
                  <p className="text-muted mb-3">{offer.description}</p>
                </div>
                
                <div className="card-body d-flex flex-column">
                  <div className="text-center mb-4" style={{ position: 'relative' }}>
                    <h2 className="display-4 fw-bold mb-0" style={{ fontSize: '2.5rem' }}>
                      {offer.price === 0 ? t('free') : `${getAdjustedPrice(offer.price)}`}
                    </h2>
                    {offer.price !== 0 && (
                      <div style={{ fontSize: '1rem', verticalAlign: 'super', color: '#6c757d' }}>
                        FCFA
                      </div>
                    )}
                    <p className="text-muted">
                      {offer.price !== 0 ? `${t('per')} ${selectedOfferType?.title.toLowerCase() || "mois"}` : t('forever')}
                    </p>
                  </div>
                  
                  <ul className="list-group list-group-flush mb-4">
                    {getDefaultFeatures(offer.propertyNumber, offer.durationValidityDays).map((feature, featureIndex) => (
                      <li key={featureIndex} className="list-group-item border-0 d-flex align-items-center ps-0">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="mt-auto">
                    <a 
                      href="#" 
                      className={`btn btn-lg w-100 ${index === 1 ? 'btn-primary' : 'btn-outline-primary'}`}
                    >
                      {t('subscribe_now')}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Style interne pour les animations et les media queries */}
        <style jsx global>{`
          @keyframes pulse {
            0% { opacity: 0.6; }
            50% { opacity: 1; }
            100% { opacity: 0.6; }
          }

          .card:hover {
            transform: translateY(-10px);
            box-shadow: 0 1rem 3rem rgba(0,0,0,.175)!important;
          }

          /* Styles globaux pour corriger le problème de scroll */
          html, body {
            overflow-y: auto !important;
            overflow-x: hidden;
            position: relative;
            height: auto !important;
            min-height: 100%;
          }

          .pricing-wrapper {
            overflow: visible;
            position: relative;
          }

          /* Configuration pour mobile - scroll horizontal */
          @media (max-width: 768px) {
            .pricing-cards-container {
              display: flex;
              flex-wrap: nowrap;
              overflow-x: auto;
              overflow-y: visible !important;
              scroll-behavior: smooth;
              -webkit-overflow-scrolling: touch;
              padding-bottom: 1.5rem;
              margin-left: -0.5rem;
              margin-right: -0.5rem;
              scroll-snap-type: x mandatory;
              max-height: none !important;
              height: auto !important;
              position: relative;
              z-index: 1;
            }

            .pricing-cards-container::-webkit-scrollbar {
              height: 6px;
            }
            
            .pricing-cards-container::-webkit-scrollbar-thumb {
              background-color: rgba(0, 0, 0, 0.2);
              border-radius: 10px;
            }

            .pricing-card-container {
              flex: 0 0 85%;
              max-width: 85%;
              scroll-snap-align: center;
              padding: 0 0.5rem;
              height: auto;
            }
            
            /* S'assurer que notre div de conteneur n'a pas de hauteur fixe */
            .our-pricing, .container, .row {
              height: auto !important;
              overflow: visible !important;
            }
          }
        `}</style>
      </div>
    </div>
  );
};

export default Pricing;