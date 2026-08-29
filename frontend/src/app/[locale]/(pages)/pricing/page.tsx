"use client";
import CallToActions from "@/components/common/CallToActions";
import DefaultHeader from "@/components/common/DefaultHeader";
import Footer from "@/components/common/default-footer";
import MobileMenu from "@/components/common/mobile-menu";
import Pricing from "@/components/pages/pricing/Pricing";
import { useTranslations } from 'next-intl';
// export const metadata = {
//   title: "Pricing  || Baracah - Trouver votre maison de rêvee",
// };

const PricingPlan = () => {
  const t = useTranslations('common');
  return (
    <div className="page-wrapper">
      {/* Main Header Nav */}
      <DefaultHeader />
      {/* End Main Header Nav */}

      {/* Mobile Nav  */}
      <MobileMenu />
      {/* End Mobile Nav  */}

      {/* Pricing Section Area */}
      <div className="pricing-main-container">
        <br />
        <section className="our-pricing pb90 pt-0">
          <div className="container">
            <div className="row" data-aos="fade-up" data-aos-delay="100">
              <div className="col-lg-6 offset-lg-3">
                <div className="main-title text-center mb30">
                  <h2>{t('membership_plans')}</h2>
                  <p>{t('membership_plans_description')}</p>
                </div>
              </div>
            </div>
            {/* End .row */}
            <Pricing />
          </div>
          {/* End .container */}
        </section>
      </div>
      {/* End Pricing Section Area */}

      {/* Our CTA */}
      <CallToActions />
      {/* Our CTA */}

      {/* Start Our Footer */}
      <section className="footer-style1 pt60 pb-0">
        <Footer />
      </section>
      {/* End Our Footer */}
      
      {/* Style global pour la page */}
      <style jsx global>{`
        .page-wrapper {
          position: relative;
          overflow-y: auto;
          overflow-x: hidden;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        
        .pricing-main-container {
          flex: 1;
          position: relative;
          overflow: visible;
        }
        
        /* Assurez-vous que le footer ne bloque pas le défilement */
        .footer-style1 {
          position: relative;
          z-index: 1;
        }
        
        /* Réinitialiser les valeurs qui pourraient causer un problème */
        @media (max-width: 768px) {
          .our-pricing {
            height: auto !important;
            overflow: visible !important;
          }
        }
      `}</style>
    </div>
  );
};

export default PricingPlan;