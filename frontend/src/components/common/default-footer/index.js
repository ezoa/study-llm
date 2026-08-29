import Link from "next/link";
import AppWidget from "./AppWidget";
import ContactMeta from "./ContactMeta";
import Copyright from "./Copyright";
import MenuWidget from "./MenuWidget";
import Social from "./Social";
import Subscribe from "./Subscribe";

const Footer = () => {
  return (
    <>
      <div className="d-none d-md-block">
        <div className="container">
          <div className="row">
            <div className="col-lg-5">
              <div className="footer-widget mb-4 mb-lg-5">
                <Link className="footer-logo" href="/">
                  <h4 className="">Baracah</h4>
                </Link>
                <ContactMeta />
                <AppWidget />
                <div className="social-widget">
                  <h6 className="text-white mb20">Follow us on social media</h6>
                  <Social />
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="footer-widget mb-4 mb-lg-5">
                <Subscribe />
                <div className="row justify-content-between">
                  <MenuWidget />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Copyright />
    </>
  );
};

export default Footer;
