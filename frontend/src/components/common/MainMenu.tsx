// import { agentsItems, homeItems, pageItems } from "@/data/navItems";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTranslations } from 'next-intl';

const MainMenu = () => {
  const pathname = usePathname();
  const [topMenu, setTopMenu] = useState("");
  const [submenu, setSubmenu] = useState("");
  const [activeLink, setActiveLink] = useState("");
  const t = useTranslations('common');

  useEffect(() => {
    // homeItems.forEach((elm) => {
    //   if (elm.href.split("/")[1] == pathname.split("/")[1]) {
    //     setTopMenu("home");
    //   }
    // });

    // agentsItems.forEach((elm) => {
    //   if (elm.href.split("/")[1] == pathname.split("/")[1]) {
    //     setTopMenu("agents");
    //   }
    // });
    // pageItems.forEach((elm) => {
    //   if (elm.href.split("/")[1] == pathname.split("/")[1]) {
    //     setTopMenu("pages");
    //   }
    // });
  }, [pathname]);

  const handleActive = (link) => {
    if (link.split("/")[1] == pathname.split("/")[1]) {
      return "menuActive";
    }
  };

  return (
    <nav className="main-nav">
      <ul className="ace-responsive-menu flex items-center gap-8">
        <li className="nav-item group">
          <Link 
            className={`nav-link relative px-4 py-2 text-lg font-medium transition-colors hover:text-primary-600
              ${topMenu == "home" ? "text-primary-600 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-primary-600" : "text-gray-700"}
            `}
            href="/"
          >
            {t('home')}
          </Link>
        </li>

        <li className="nav-item group">
          <Link 
            className={`nav-link relative px-4 py-2 text-lg font-medium transition-colors hover:text-primary-600
              ${topMenu == "listing" ? "text-primary-600 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-primary-600" : "text-gray-700"}
            `}
            href="/property-list"
          >
            <span className="flex items-center gap-1">
              <i className="far fa-home text-xl"></i>
              {t('properties')}
            </span>
          </Link>
        </li>

        <li className="nav-item group">
          <Link 
            className={`nav-link relative px-4 py-2 text-lg font-medium transition-colors hover:text-primary-600
              ${topMenu == "pricing" ? "text-primary-600 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-primary-600" : "text-gray-700"}
            `} 
            href="/pricing"
          >
            <span className="flex items-center gap-1">
              <i className="far fa-tag text-xl"></i>
              {t('pricing')}
            </span>
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default MainMenu;
