import "./App.css";
import Header from "./components/layout/header/Header";
import Hero from "./components/sections/hero/Hero";
function App() {
  return (
    <div className="website" dir="rtl">
      <Header />

      <main>
        {/* Page sections will be added here */}
        <Hero />
      </main>
    </div>
  );
}

export default App;
