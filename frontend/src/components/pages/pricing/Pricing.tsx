"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useApi } from "@/lib/api-client";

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

const Pricing = () => {
  const [isYearlyBilling, setIsYearlyBilling] = useState(false);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const api = useApi();

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        setIsLoading(true);
        const response = await api.get<Offer[]>('/offers');
        setOffers(response);
      } catch (error) {
        console.error("Erreur lors de la récupération des offres:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOffers();
  }, []);

  const handleBillingToggle = () => {
    setIsYearlyBilling((prev) => !prev);
  };

  const getAdjustedPrice = (price: number) => {
    if (isYearlyBilling) {
      return (price * 12 * 0.8); 
    }
    return price;
  };

  const getDefaultFeatures = (propertyNumber: number, durationValidityDays: number) => [
    `${propertyNumber} propriétés incluses`,
    `Validité de ${durationValidityDays} jours`,
    "Interface intuitive",
    "Support technique 24/7",
    "Mises à jour régulières",
    "Sauvegarde sécurisée"
  ];

  if (isLoading) {
    return <div className="text-center p-8">Chargement des offres...</div>;
  }

  return (
    <>
      <div className="row" data-aos="fade-up" data-aos-delay="200">
        <div className="col-lg-12">
          <div className="pricing_packages_top d-flex align-items-center justify-content-center mb60">
            <div className="toggle-btn">
              <span className="pricing_save1 ff-heading">Facturation mensuelle</span>
              <label className="switch">
                <input
                  type="checkbox"
                  id="checkbox"
                  checked={isYearlyBilling}
                  onChange={handleBillingToggle}
                />
                <span className="pricing_table_switch_slide round" />
              </label>
              <span className="pricing_save2 ff-heading">Facturation annuelle</span>
              <span className="pricing_save3">Économisez 20%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="row" data-aos="fade-up" data-aos-delay="300">
        {offers.map((offer, index) => (
          <div className="col-md-6 col-xl-4" key={offer.id}>
            <div className={`pricing_packages ${index === 1 ? "active" : ""}`}>
              <div className="heading mb60">
                <h4 className="package_title">
                  {offer.title}
                </h4>
                <h1 className="text2">
                  {offer.price === 0 ? "Gratuit" : `${getAdjustedPrice(offer.price)} FCFA`}
                </h1>
                <p className="text">{isYearlyBilling ? "par an" : "par mois"}</p>
                <Image
                  width={70}
                  height={70}
                  className="price-icon"
                  src={`/images/icon/pricing-icon-${index + 1}.svg`}
                  alt="icon"
                />
              </div>
              <div className="details">
                <p className="text mb35">
                  {offer.description}
                </p>
                <div className="list-style1 mb40">
                  <ul>
                    {getDefaultFeatures(offer.propertyNumber, offer.durationValidityDays).map((feature, featureIndex) => (
                      <li key={featureIndex}>
                        <i className="far fa-check text-white bgc-dark fz15" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="d-grid">
                  <a href="#" className="ud-btn btn-thm-border text-thm">
                    Souscrire
                    <i className="fal fa-arrow-right-long" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Pricing;