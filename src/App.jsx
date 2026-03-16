import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import { Footer } from "./components/Sections";
import HomePage from "./pages/HomePage";
import CakeDetailPage from "./pages/CakeDetailPage";
import OrderPage from "./pages/OrderPage";
import "./styles/globals.css";

export default function App() {
  const [page, setPage] = useState("home");
  const [selectedCake, setSelectedCake] = useState(null);
  const [preselectedCake, setPreselectedCake] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const handleNavigate = (targetPage, cake = null) => {
    if (targetPage === "order" && cake) setPreselectedCake(cake);
    if (targetPage === "home") { setSelectedCake(null); setPreselectedCake(null); }
    setPage(targetPage);
  };

  const handleSelectCake = (cake) => {
    setSelectedCake(cake);
    setPage("detail");
  };

  const handleOrder = (cake, size, flavour) => {
    setPreselectedCake({ ...cake, selectedSize: size, selectedFlavour: flavour });
    setPage("order");
  };

  return (
    <div className="app">
      <Navbar onNavigate={handleNavigate} currentPage={page} />

      <main>
        {page === "home" && (
          <HomePage onNavigate={handleNavigate} onSelectCake={handleSelectCake} />
        )}
        {page === "detail" && selectedCake && (
          <CakeDetailPage
            cake={selectedCake}
            onNavigate={handleNavigate}
            onOrder={handleOrder}
          />
        )}
        {page === "order" && (
          <OrderPage onNavigate={handleNavigate} preselectedCake={preselectedCake} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
