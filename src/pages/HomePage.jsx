import { useState } from "react";
import Hero from "../components/Hero";
import CakeCard from "../components/CakeCard";
import { Categories, HowItWorks, Testimonials, ContactSection } from "../components/Sections";
import { CAKES } from "../data/cakes";
import "./HomePage.css";

export default function HomePage({ onNavigate, onSelectCake }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredCakes =
    activeFilter === "all"
      ? CAKES
      : CAKES.filter((c) => c.category === activeFilter);

  const handleFilterChange = (category) => {
    setActiveFilter(category);
    setTimeout(() => {
      document.getElementById("cakes")?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  return (
    <div className="home-page">
      <Hero onNavigate={onNavigate} />

      <Categories onFilterChange={handleFilterChange} />

      {/* Featured Cakes */}
      <section className="section cakes-section" id="cakes">
        <div className="container">
          <p className="section-tag">Freshly Baked</p>
          <h2 className="section-title">Our Cakes</h2>
          <p className="section-sub">
            All cakes made fresh to order — no preservatives, just pure love
          </p>

          {/* Filter tabs */}
          <div className="filter-tabs">
            {[
              { id: "all", label: "All Cakes" },
              { id: "birthday", label: "Birthday" },
              { id: "wedding", label: "Wedding" },
              { id: "custom", label: "Custom" },
            ].map((f) => (
              <button
                key={f.id}
                className={`filter-tab ${activeFilter === f.id ? "active" : ""}`}
                onClick={() => setActiveFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="cakes-grid">
            {filteredCakes.map((cake, i) => (
              <div key={cake.id} className={`animate-fade-up delay-${(i % 4) + 1}`}>
                <CakeCard
                  cake={cake}
                  onSelect={onSelectCake}
                  onOrder={() => onNavigate("order", cake)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <HowItWorks onNavigate={onNavigate} />
      <Testimonials />
      <ContactSection />
    </div>
  );
}
