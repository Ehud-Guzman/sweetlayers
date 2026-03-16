import { WHATSAPP_NUMBER } from "../data/cakes";
import "./Hero.css";
import cakeHero from "/images/hero-cake.jpg";

export default function Hero({ onNavigate }) {

  const openWhatsApp = () => {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=Hi!%20I'd%20like%20to%20order%20a%20cake.`,
      "_blank"
    );
  };

  return (
    <section className="hero">
      <div className="hero-inner container">

        {/* LEFT SIDE */}
        <div className="hero-text">

          <span className="hero-tag animate-fade-up">
            Freshly Baked Daily
          </span>

          <h1 className="hero-h1 animate-fade-up delay-1">
            Beautiful Cakes <br />
            for Every <span className="hero-accent">Celebration</span>
          </h1>

          <p className="hero-sub animate-fade-up delay-2">
            Custom birthday, wedding and celebration cakes made fresh to order.
            Delivered with love.
          </p>

          <div className="hero-btns animate-fade-up delay-3">
            <button
              className="btn btn-primary hero-btn"
              onClick={() =>
                document
                  .getElementById("cakes")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              View Cakes
            </button>

            <button
              className="btn btn-whatsapp hero-btn"
              onClick={openWhatsApp}
            >
              <WhatsAppIcon />
              Order on WhatsApp
            </button>
          </div>

          <div className="hero-stats animate-fade-up delay-4">
            <div className="stat">
              <strong>500+</strong>
              <span>Happy Customers</span>
            </div>

            <div className="stat-divider" />

            <div className="stat">
              <strong>5★</strong>
              <span>Average Rating</span>
            </div>

            <div className="stat-divider" />

            <div className="stat">
              <strong>3+</strong>
              <span>Years Baking</span>
            </div>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="hero-visual animate-fade-in delay-2">

          <div className="cake-illustration">
            <img
              src={cakeHero}
              alt="Beautiful celebration cake"
              className="cake-image"
            />
          </div>

          <div className="hero-badge">
            <span className="badge-emoji">🎂</span>
            <div>
              <strong>Made Fresh</strong>
              <small>Every order baked to order</small>
            </div>
          </div>

          <div className="hero-dot dot-1" />
          <div className="hero-dot dot-2" />
          <div className="hero-dot dot-3" />

        </div>
      </div>

      <div className="hero-wave">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
          <path
            d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z"
            fill="#FFF0F5"
          />
        </svg>
      </div>
    </section>
  );
}
function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
    </svg>
  );
}