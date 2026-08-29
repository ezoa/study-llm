"use client";

import CustomImage from "@/components/common/CustomImage";
import { DEFAULT_IMAGE, formatImageUrls } from "@/utils/imageUtils";
import "photoswipe/dist/photoswipe.css";
import { Gallery, Item } from "react-photoswipe-gallery";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { Navigation, Thumbs } from "swiper";

interface PropertyGalleryProps {
  property: {
    images: string[];
    title: string;
  };
}

const PropertyGallery = ({ property }: PropertyGalleryProps) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const allFormattedImages = formatImageUrls(property.images);
  const displayImages = allFormattedImages.slice(0, 5);
  const mainImage = displayImages[0];
  const additionalImages = displayImages.slice(1);

  const displayedImages = [...additionalImages];
  while (displayedImages.length < 4) {
    displayedImages.push(DEFAULT_IMAGE);
  }
  if (displayedImages.length > 4) {
    displayedImages.length = 4;
  }

  return (
    <>
      <Gallery>
        {/* Galerie principale */}
        <div className="row g-2 mb-3">
          <div className="col-sm-6">
            <div className="sp-img-content">
              <div className="popup-img preview-img-1 sp-img">
                <Item
                  original={mainImage}
                  thumbnail={mainImage}
                  width={1200}
                  height={800}
                >
                  {({ ref, open }) => (
                    <div 
                      className="image-container" 
                      style={{ height: "558px" }}
                      ref={ref as any}
                      onClick={open}
                    >
                      <CustomImage
                        src={mainImage}
                        fill
                        alt={`${property.title} - Image principale`}
                        className="w-100 h-100 object-cover"
                        priority
                      />
                    </div>
                  )}
                </Item>
              </div>
            </div>
          </div>

          <div className="col-sm-6">
            <div className="row g-2">
              {displayedImages.map((image, index) => (
                <div className="col-6" key={index}>
                  <div className="sp-img-content">
                    <div className={`popup-img preview-img-${index + 2} sp-img`}>
                      <Item
                        original={allFormattedImages[index + 1] || image}
                        thumbnail={image}
                        width={1200}
                        height={800}
                      >
                        {({ ref, open }) => (
                          <div 
                            className="image-container"
                            style={{ height: "274px" }}
                            ref={ref as any}
                            onClick={open}
                          >
                            <CustomImage
                              src={image}
                              fill
                              alt={`${property.title} - Image ${index + 2}`}
                              className="w-100 h-100 object-cover"
                            />
                          </div>
                        )}
                      </Item>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Carrousel des miniatures */}
        <div className="thumbnails-container">
          <Swiper
            modules={[Navigation, Thumbs]}
            spaceBetween={10}
            slidesPerView="auto"
            navigation
            watchSlidesProgress
            className="thumbnail-swiper"
          >
            {allFormattedImages.map((image, index) => (
              <SwiperSlide key={index} className="thumbnail-slide">
                <Item
                  original={image}
                  thumbnail={image}
                  width={1200}
                  height={800}
                >
                  {({ ref, open }) => (
                    <div 
                      className={`thumbnail-wrapper ${selectedIndex === index ? 'active' : ''}`}
                      ref={ref as any}
                      onClick={() => {
                        setSelectedIndex(index);
                        // open();
                      }}
                    >
                      <CustomImage
                        src={image}
                        alt={`${property.title} - Miniature ${index + 1}`}
                        width={120}
                        height={80}
                        className="thumbnail-image object-cover"
                      />
                    </div>
                  )}
                </Item>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Gallery>

      <style jsx>{`
        .image-container {
          position: relative;
          overflow: hidden;
          border-radius: 10px;
          cursor: pointer;
          transition: transform 0.3s ease;
        }

        .image-container:hover {
          transform: scale(1.02);
        }

        .sp-img {
          background-color: #f8f9fa;
        }

        .thumbnails-container {
          padding: 20px 0;
          background: white;
        }

        :global(.thumbnail-swiper) {
          padding: 0 40px;
        }

        :global(.thumbnail-slide) {
          width: auto !important;
          height: 80px;
        }

        .thumbnail-wrapper {
          width: 120px;
          height: 80px;
          border-radius: 6px;
          overflow: hidden;
          cursor: pointer;
          border: 2px solid transparent;
          transition: all 0.3s ease;
          opacity: 0.7;
        }

        .thumbnail-wrapper:hover,
        .thumbnail-wrapper.active {
          border-color: #eb6753;
          opacity: 1;
        }

        :global(.thumbnail-image) {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        :global(.swiper-button-next),
        :global(.swiper-button-prev) {
          color: #eb6753;
        }

        :global(.swiper-button-next:after),
        :global(.swiper-button-prev:after) {
          font-size: 20px;
        }

        @media (max-width: 768px) {
          .image-container {
            height: 200px !important;
          }

          :global(.thumbnail-slide) {
            height: 60px;
          }

          .thumbnail-wrapper {
            width: 90px;
            height: 60px;
          }
        }
      `}</style>
    </>
  );
};

export default PropertyGallery;