"use client";
import DashboardHeader from "@/components/common/DashboardHeader";
import MobileMenu from "@/components/common/mobile-menu";
import TopStateBlock from "@/components/property/dashboard/dashboard-home/TopStateBlock";
import DboardMobileNavigation from "@/components/property/dashboard/DboardMobileNavigation";
import Footer from "@/components/property/dashboard/Footer";
import SidebarDashboard from "@/components/property/dashboard/SidebarDashboard";
import Image from "next/image";
import useAuthStore from "@/services/auth.service";
import SingleAgencyCta from "@/components/property/dashboard/dashboard-agents/SingleAgencyCta";
import { UserType } from "@/types/auth";

const DashboardHome = () => {
  const { user } = useAuthStore();
  const isAdmin = !!user?.adminAgency;

  return (
    <>
      <DashboardHeader />
      <MobileMenu />

      <div className="dashboard_content_wrapper">
        <div className="dashboard dashboard_wrapper pr30 pr0-xl">
          <SidebarDashboard />

          <div className="dashboard__main pl0-md">
            <div className="dashboard__content bgc-f7">
              <div className="row pb40">
                <div className="col-lg-12">
                  <DboardMobileNavigation />
                </div>

                <div className="col-lg-12">
                  <div className="dashboard_title_area">
                    <div className="row">
                    <h2>Bonjour {user?.firstName || "Mon compte"}!</h2>
                    {/* {isAdmin && (
                        <span className="badge bg-primary">Administrateur d'agence</span>
                    )} */}
                    </div>
                    {/* <p className="text">
                      {isAdmin
                        ? "Bienvenue dans votre espace administrateur"
                        : "Bienvenue dans votre espace personnel"}
                    </p> */}
                    
                  </div>
                </div>
                


                {user?.agency && (
                        
                <div className="row mt-3">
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
                  </div>
                  </div>
                )}




              </div>

              <div className="row">
                <TopStateBlock isAgent={user?.userType === UserType.AGENT} />
              </div>

              {isAdmin ? (
                <div>

                </div>
                // <div className="row mt-4">
                //   <div className="col-12">
                //     <div className="ps-widget bgc-white bdrs12 default-box-shadow2 p30 mb30">
                //       <h4 className="title fz17 mb25">Dernières activités de l'agence</h4>
                //       Composant pour les activités d'admin
                //     </div>
                //   </div>
                // </div>
              ) : (
                // <div className="row mt-4">
                //   <div className="col-12">
                //     <div className="ps-widget bgc-white bdrs12 default-box-shadow2 p30 mb30">
                //       <h4 className="title fz17 mb25">Mes dernières activités</h4>
                //       Composant pour les activités utilisateur
                //     </div>
                //   </div>
                // </div>
                <div>
                  
                </div>
              )}
            </div>

            <Footer />
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardHome;

              {/* <div className="row">
                <div className="col-xl-8">
                  <div className="ps-widget bgc-white bdrs12 default-box-shadow2 p30 mb30 overflow-hidden position-relative">
                    <div className="row">
                      <PropertyViews />
                    </div>
                  </div>
                </div>

                <div className="col-xl-4">
                  <div className="ps-widget bgc-white bdrs12 default-box-shadow2 p30 mb30 overflow-hidden position-relative">
                    <h4 className="title fz17 mb25">Recent Activities</h4>
                    <RecentActivities />
                  </div>
                </div>
              </div> */}

