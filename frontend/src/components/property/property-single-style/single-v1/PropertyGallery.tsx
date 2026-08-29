"use client";

import CustomImage from "@/components/common/CustomImage";
import { DEFAULT_IMAGE, formatImageUrls } from "@/utils/imageUtils";
import "photoswipe/dist/photoswipe.css";
import { Gallery, Item } from "react-photoswipe-gallery";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

type UIElementAppendTo = 'bar' | 'wrapper' | 'root';

interface UIElementData {
  name: string;
  order: number;
  appendTo: UIElementAppendTo;
  onInit: (el: HTMLElement, pswpInstance: any) => void;
}

interface PropertyGalleryProps {
  property: {
    images: string[];
    title: string;
  };
}

const PropertyGallery = ({ property }: PropertyGalleryProps) => {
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

  const uiElements: UIElementData[] = [
    {
      name: 'thumbnails',
      order: 9,
      appendTo: 'wrapper',
      onInit: (el, pswpInstance) => {
        const thumbsContainer = document.createElement('div');
        thumbsContainer.className = 'pswp-thumbnails';
        
        const thumbsList = document.createElement('div');
        thumbsList.className = 'pswp-thumbnails-list';
        
        pswpInstance.options.dataSource.forEach((slide, index) => {
          const thumb = document.createElement('div');
          thumb.className = `pswp-thumbnail ${index === pswpInstance.currIndex ? 'active' : ''}`;
          
          const img = document.createElement('img');
          img.src = slide.thumbnail || slide.src;
          img.className = 'thumbnail-image';
          
          thumb.appendChild(img);
          thumb.onclick = () => pswpInstance.goTo(index);
          thumbsList.appendChild(thumb);
        });
        
        thumbsContainer.appendChild(thumbsList);
        el.appendChild(thumbsContainer);

        pswpInstance.on('change', () => {
          const thumbs = thumbsList.querySelectorAll('.pswp-thumbnail');
          thumbs.forEach((t, i) => {
            if (i === pswpInstance.currIndex) {
              t.classList.add('active');
            } else {
              t.classList.remove('active');
            }
          });
        });
      },
    },
  ];

  return (
    <>
      <Gallery uiElements={uiElements}>
        <div className="property-gallery">
          {/* Version Desktop */}
          <div className="desktop-gallery row g-2 mb-3">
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

          {/* Version Mobile */}
          <div className="mobile-gallery">
            <Swiper
              spaceBetween={10}
              slidesPerView={1}
            >
              {allFormattedImages.map((image, index) => (
                <SwiperSlide key={index}>
                  <Item
                    original={image}
                    thumbnail={image}
                    width={1200}
                    height={800}
                  >
                    {({ ref, open }) => (
                      <div 
                        className="image-container mobile-image"
                        ref={ref as any}
                        onClick={open}
                      >
                        <CustomImage
                          src={image}
                          fill
                          alt={`${property.title} - Image ${index + 1}`}
                          className="w-100 h-100 object-cover"
                        />
                      </div>
                    )}
                  </Item>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </Gallery>

      <style jsx global>{`
        .pswp-thumbnails {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: rgba(0, 0, 0, 0.8);
          padding: 10px 0;
          z-index: 1500;
        }

        .pswp-thumbnails-list {
          display: flex;
          justify-content: center;
          gap: 10px;
          padding: 0 40px;
          overflow-x: auto;
          scrollbar-width: thin;
          scrollbar-color: rgba(255, 255, 255, 0.5) transparent;
        }

        .pswp-thumbnails-list::-webkit-scrollbar {
          height: 6px;
        }

        .pswp-thumbnails-list::-webkit-scrollbar-track {
          background: transparent;
        }

        .pswp-thumbnails-list::-webkit-scrollbar-thumb {
          background-color: rgba(255, 255, 255, 0.5);
          border-radius: 3px;
        }

        .pswp-thumbnail {
          width: 80px;
          height: 60px;
          cursor: pointer;
          border: 2px solid transparent;
          border-radius: 4px;
          overflow: hidden;
          opacity: 0.7;
          transition: all 0.3s ease;
          flex-shrink: 0;
        }

        .pswp-thumbnail:hover,
        .pswp-thumbnail.active {
          opacity: 1;
          border-color: #eb6753;
        }

        .thumbnail-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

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

        .mobile-gallery {
          display: none;
        }

        .mobile-image {
          height: 300px;
        }

        @media (max-width: 768px) {
          .desktop-gallery {
            display: none;
          }

          .mobile-gallery {
            display: block;
          }

          .pswp-thumbnail {
            width: 60px;
            height: 45px;
          }
        }
      `}</style>
    </>
  );
};

export default PropertyGallery;