import "./App.css";
import Header from "./components/layout/header/Header";
import Hero from "./components/sections/hero/Hero";
import Services from "./components/sections/services/Services";
import WhyChooseUs from './components/sections/why-choose-us/WhyChooseUs'
function App() {
  return (
    <div className="website" dir="rtl">
      <Header />
      <main>
        {/* Page sections will be added here */}
        <Hero />
        <Services />
        <WhyChooseUs/>
      </main>
    </div>
  );
}

export default App;
