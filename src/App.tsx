import "./App.css";
import Header from "./components/layout/header/Header";
import Hero from "./components/sections/hero/Hero";
import Services from "./components/sections/services/Services";
import WhyChooseUs from "./components/sections/why-choose-us/WhyChooseUs";
import Contact from "./components/sections/contact/Contact";
import TrustedCompanies from "./components/sections/trusted-companies/TrustedCompanies";
import Footer from "./components/layout/footer/Footer";
import FloatingActions from "./components/layout/floating-actions/FloatingActions";
import AnnouncementBar from "./components/layout/announcement-bar/AnnouncementBar";
import { useEffect } from "react";
import { Toaster, toast } from "react-hot-toast";

function App() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest(".custom-toast")) {
        toast.dismiss();
      }
    };
    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);
  return (
    <div className="website" dir="rtl">
      <Header />
      <AnnouncementBar />
      <main>
        {/* Page sections will be added here */}
        <Hero />
        <Services />
        <WhyChooseUs />
        <Contact />
        <TrustedCompanies />
      </main>
      <Footer />
      <FloatingActions />
      <Toaster
        position="top-center"
        containerStyle={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
        reverseOrder={false}
        toastOptions={{
          className: "custom-toast",
          duration: 6000,
          style: {
            fontFamily: "IBM Plex Sans Arabic, sans-serif",
            direction: "rtl",
            borderRadius: "12px",
            padding: "14px 18px",
            fontSize: "20px",
            width: "1000px",
            height: "300px",
            backgroundColor: "#61ad10",
            color: "#fcfcfc",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
          },
        }}
      />
    </div>
  );
}

export default App;
