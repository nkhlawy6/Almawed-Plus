import "./App.css";
import Header from "./components/layout/header/Header";
import Hero from "./components/sections/hero/Hero";
import Services from "./components/sections/services/Services";
function App() {
  return (
    <div className="website" dir="rtl">
      <Header />
      <main>
        {/* Page sections will be added here */}
        <Hero />
        <Services />
      </main>
    </div>
  );
}

export default App;
