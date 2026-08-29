"use client";
import DashboardHeader from "@/components/common/DashboardHeader";
import MobileMenu from "@/components/common/mobile-menu";
import DboardMobileNavigation from "@/components/property/dashboard/DboardMobileNavigation";
import Footer from "@/components/property/dashboard/Footer";
import SidebarDashboard from "@/components/property/dashboard/SidebarDashboard";
import useAuthStore from "@/services/auth.service";

import ProfessionalInfo from "@/components/property/ProfessionalInfo";
import AvailableAgent from "@/components/property/agency-single/AvailableAgent";
import SingleAgencyCta from "@/components/property/dashboard/dashboard-agents/SingleAgencyCta";
import Image from "next/image";

// export const metadata = {
//   title: "Dashboard Home || Baracah - Trouver votre maison de rêvee",
// };

const AgencySingle = () => {
  const { user, isAuthenticated, logout } = useAuthStore();

  return (
    <>
      {/* Main Header Nav */}
      <DashboardHeader />
      {/* End Main Header Nav */}

      {/* Mobile Nav  */}
      <MobileMenu />
      {/* End Mobile Nav  */}

      {/* dashboard_content_wrapper */}
      <div className="dashboard_content_wrapper">
        <div className="dashboard dashboard_wrapper pr30 pr0-xl">
          <SidebarDashboard />
          {/* End .dashboard__sidebar */}

          <div className="dashboard__main pl0-md">
            <div className="dashboard__content bgc-f7">
              <div className="row">
                <div className="col-lg-12">
                  <DboardMobileNavigation />
                </div>

                {/* col-lg-12 */}
              </div>
              {/* End .row */}

              <div className="row">
                <div className="agent-single">
                  <div className="cta-agent bgc-dark mx-auto maxw1600 pt60 pb60 bdrs12 position-relative mx20-lg">
                    <div className="container">
                      <div className="row align-items-center">
                        <div className="col-xl-7">
                          <SingleAgencyCta />
                          <div className="img-box-12 position-relative d-none d-xl-block">
                            <Image
                              width={120}
                              height={120}
                              className="img-1 spin-right"
                              src="/images/about/element-12.png"
                              alt="agents"
                            />
                            <Image
                              width={41}
                              height={11}
                              className="img-2 bounce-x"
                              src="/images/about/element-13.png"
                              alt="agents"
                            />
                            <Image
                              width={57}
                              height={49}
                              className="img-3 bounce-y"
                              src="/images/about/element-11.png"
                              alt="agents"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* End cta-agent */}

                  <div className="container">
                    <div className="row wow fadeInUp" data-aos-delay="300">
                      <div className="col-lg-8 pr40 pr20-lg">
                        {/* <div className="row">
                          <div className="col-lg-12">
                            <div className="agent-single-details mt30 pb30 bdrb1"> */}
                              {/* <h6 className="fz17 mb30">About Agents</h6>
                              <p className="text">
                                Retrouvez ici tout vos agent qui vous sont
                                affilié
                              </p> */}
                              {/* <div className="agent-single-accordion">
                                <div
                                  className="accordion accordion-flush"
                                  id="accordionFlushExample"
                                >
                                  <div className="accordion-item">
                                    <div
                                      id="flush-collapseOne"
                                      className="accordion-collapse collapse"
                                      aria-labelledby="flush-headingOne"
                                      data-bs-parent="#accordionFlushExample"
                                      style={{}}
                                    >
                                      <div className="accordion-body p-0">
                                        <p className="text">
                                          Placeholder content for this
                                          accordion, which is intended to
                                          demonstrate the class. This is the
                                          first item&apos;s accordion body you
                                          get groundbreaking performance and
                                          amazing battery life. Add to that a
                                          stunning Liquid Retina XDR display,
                                          the best camera and audio ever in a
                                          Mac notebook, and all the ports you
                                          need.
                                        </p>
                                      </div>
                                    </div>
                                    <h2
                                      className="accordion-header"
                                      id="flush-headingOne"
                                    >
                                      <button
                                        className="accordion-button p-0 collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#flush-collapseOne"
                                        aria-expanded="false"
                                        aria-controls="flush-collapseOne"
                                      >
                                        Show more
                                      </button>
                                    </h2>
                                  </div>
                                </div>
                              </div> */}
                            {/* </div>
                          </div>
                        </div> */}
                        {/* End .row */}

                        <div className="row pt30 bdrb1">
                          <div className="col-lg-12">
                            <h6 className="fz17">Agents</h6>
                          </div>
                          <AvailableAgent />
                        </div>
                        {/* End .row */}
                      </div>
                      {/* End .col-lg-8 */}

                      <div className="col-lg-4">
                        {/* <div className="agent-single-form home8-contact-form default-box-shadow1 bdrs12 bdr1 p30 mb30-md bgc-white position-relative">
                          <h4 className="form-title mb25">Contact Form</h4>
                          <FormContact />
                        </div> */}
                        <div className="agen-personal-info position-relative bgc-white default-box-shadow1 bdrs12 p30 mt30">
                          <ProfessionalInfo />
                        </div>
                      </div>
                      {/* End .col-lg-4 */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* End .dashboard__content */}

            <Footer />
          </div>
          {/* End .dashboard__main */}
        </div>
      </div>
      {/* dashboard_content_wrapper */}
    </>
  );
};

export default AgencySingle;
