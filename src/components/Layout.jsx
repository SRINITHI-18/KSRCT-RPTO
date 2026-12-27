import EnquiryPopup from "./EnquiryPopup.jsx";
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Banner from "./Banner";
import TabNav from "./TabNav";
import HelpDeskSection from "./HelpDeskSection";
import Footer from "./Footer";

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <>
      <Header />
      <Banner />
      <TabNav />
      <main>
        <Outlet />
      </main>
      <HelpDeskSection />
      <Footer />
      <EnquiryPopup />
    </>
  );
}