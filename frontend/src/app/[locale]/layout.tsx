"use client";
import ScrollToTop from "@/components/common/ScrollTop";
import Aos from "aos";
import "aos/dist/aos.css";
import { DM_Sans, Poppins } from "next/font/google";
import "rc-slider/assets/index.css";
import { useEffect } from "react";
import "react-modal-video/scss/modal-video.scss";
import "../../../public/scss/main.scss";
import { NextIntlClientProvider } from 'next-intl';
import useMessages from '@/hooks/useMessages';

if (typeof window !== "undefined") {
  import("bootstrap");
}

// DM_Sans font
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--body-font-family",
});

// Poppins font
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--title-font-family",
});

export default function RootLayout({ children, params }) {
  const { locale } = params || { locale: 'fr' }; // Utiliser fr comme fallback
  const { messages, isLoading } = useMessages(locale);

  useEffect(() => {
    Aos.init({
      duration: 1200,
      once: true,
    });
  }, []);

  // Afficher un chargement pendant le chargement des messages
  if (isLoading) {
    return (
      <html lang={locale}>
        <body className={`body ${poppins.variable} ${dmSans.variable}`}>
          <div style={{
            height: '100vh',
            width: '100vw',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        </body>
      </html>
    );
  }

  return (
    <html lang={locale}>
      <body
        className={`body ${poppins.variable} ${dmSans.variable}`}
        cz-shortcut-listen="false"
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <div className="wrapper ovh">{children}</div>
          <ScrollToTop />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}