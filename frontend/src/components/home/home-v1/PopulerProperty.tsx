"use client";

import { ListingType, PropertyFormData } from "@/types/property";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import PopularListings from "./PopularListings";
import { useFeaturedPropertyService } from "@/services/feature-property.service";
import { useTranslations } from 'next-intl';

export default function PopulerProperty() {
  const t = useTranslations('common');
  const { fetchProperties } = useFeaturedPropertyService();
  const [pageData, setPageData] = useState<PropertyFormData[]>([]);
  const [currentType, setCurrentType] = useState<ListingType>(ListingType.BOTH);
  const [loading, setLoading] = useState(true);
  const initialFetchDone = useRef(false);
  const allProperties = useRef<PropertyFormData[]>([]);

  // Fetch initial data
  useEffect(() => {
    if (!initialFetchDone.current) {
      const loadInitialData = async () => {
        try {
          setLoading(true);
          const properties = await fetchProperties();
          allProperties.current = properties as PropertyFormData[];

          const filtered: any =
            currentType === ListingType.BOTH
              ? properties
              : (properties as PropertyFormData[]).filter(
                  (property) => property.listingType === currentType
                );

          setPageData(filtered);
        } catch (error) {
          console.error("Error loading properties:", error);
        } finally {
          setLoading(false);
          initialFetchDone.current = true;
        }
      };

      loadInitialData();
    }
  }, [fetchProperties]);

  // Filter data when type changes
  useEffect(() => {
    if (initialFetchDone.current) {
      const filtered =
        currentType === ListingType.BOTH
          ? allProperties.current
          : allProperties.current.filter(
              (property) => property.listingType === currentType
            );

      setPageData(filtered);
    }
  }, [currentType]);

  const handleTypeChange = (type: ListingType) => {
    setCurrentType(type);
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">{t('loading')}</span>
        </div>
      </div>
    );
  }

  return (
    <section className="bgc-dark">
      <div className="container">
        <div className="row" data-aos="fade-up">
          <div className="col-lg-9">
            <div className="main-title2">
              <h2 className="title text-white">
                {t('properties')}
              </h2>
              <p className="paragraph text-white">
                {t('properties')}
              </p>
            </div>
          </div>

          <div className="col-lg-3">
            <div className="dark-light-navtab text-start text-lg-end mt-0 mt-lg-4 mb-4">
              <ul className="nav nav-pills justify-content-start justify-content-lg-end">
                <li className="nav-item">
                  <button
                    className={`nav-link ${
                      currentType === ListingType.BOTH ? "active" : ""
                    }`}
                    onClick={() => handleTypeChange(ListingType.BOTH)}
                  >
                    {t('properties')}
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${
                      currentType === ListingType.RENT ? "active" : ""
                    }`}
                    onClick={() => handleTypeChange(ListingType.RENT)}
                  >
                    {t('rentProperty')}
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link me-0 ${
                      currentType === ListingType.SALE ? "active" : ""
                    }`}
                    onClick={() => handleTypeChange(ListingType.SALE)}
                  >
                    {t('buyProperty')}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="row" data-aos="fade-up" data-aos-delay="300">
          <div className="col-lg-12">
            <PopularListings data={pageData} />
            <div className="d-grid d-md-block text-center mt30 mt0-md">
              <Link
                href={`/property-list${
                  currentType !== ListingType.BOTH ? `?type=${currentType}` : ""
                }`}
                className="ud-btn btn-thm"
              >
                {t('properties')}
                <i className="fal fa-arrow-right-long"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
