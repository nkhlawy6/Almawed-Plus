import "./App.css";
import Header from "./components/layout/header/Header";
import Hero from "./components/sections/hero/Hero";
import Services from "./components/sections/services/Services";
import WhyChooseUs from "./components/sections/why-choose-us/WhyChooseUs";
import Contact from "./components/sections/contact/Contact";
import TrustedCompanies from "./components/sections/trusted-companies/TrustedCompanies";
import Footer from "./components/layout/footer/Footer";
import FloatingActions from "./components/layout/floating-actions/FloatingActions";
import { Routes, Route, useLocation } from "react-router-dom";
import AdminDashboard from "./components/admin/pages/AdminDashboard";
import AdminLogin from "./components/admin/pages/AdminLogin";
import AnnouncementBar from "./components/layout/announcement-bar/AnnouncementBar";
import AdminProtectedRoute from "./components/admin/components/AdminProtectedRoute";
import AdminLayout from "./components/admin/layout/AdminLayout";
import Requests from "./components/admin/pages/Requests";
import CompletedRequests from "./components/admin/pages/CompletedRequests";
import ServiceDetails from "./components/sections/service-details/ServiceDetails";
import { useEffect } from "react";
import { Toaster, toast } from "react-hot-toast";

function App() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.replace("#", "");

      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    }
  }, [location]);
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
    <>
      <Routes>
        <Route
          path="/"
          element={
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
          }
        />
        <Route path="/services/:serviceId" element={<ServiceDetails />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <AdminProtectedRoute>
              <AdminLayout />
            </AdminProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="requests" element={<Requests />} />
          <Route path="completed-requests" element={<CompletedRequests />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
