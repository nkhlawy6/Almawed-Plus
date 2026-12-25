import "./App.css";
import Header from "./components/layout/header/Header";
import Hero from "./components/sections/hero/Hero";
import Services from "./components/sections/services/Services";
import WhyChooseUs from './components/sections/why-choose-us/WhyChooseUs'
import Contact from './components/sections/contact/Contact'
import TrustedCompanies from './components/sections/trusted-companies/TrustedCompanies'
function App() {
  return (
    <div className="website" dir="rtl">
      <Header />
      <main>
        {/* Page sections will be added here */}
        <Hero />
        <Services />
        <WhyChooseUs/>
        <Contact />
        <TrustedCompanies />
      </main>
    </div>
  );
}

export default App;
