import { CATEGORIES, TESTIMONIALS, SHOP_PHONE, SHOP_LOCATION, SHOP_INSTAGRAM, WHATSAPP_NUMBER, SHOP_NAME } from "../data/cakes";
import "./Sections.css";
import chooseCakeImg from "/images/choose-cake.jpg";
import sendOrderImg from "/images/send-order.png";
import confirmBakeImg from "/images/confirm-bake.jpg";

/* ── Categories (Instagram Stories style) ───────────────────── */
export function Categories({ onFilterChange }) {
  return (
    <section className="section categories-section" id="categories">
      <div className="container">
        <p className="section-tag">Browse by Occasion</p>
        <h2 className="section-title">Find Your Perfect Cake</h2>
        <p className="section-sub">
          Every occasion deserves something special — made just for you
        </p>
        <div className="cat-grid-stories">
          {CATEGORIES.map((cat, i) => (
            <div
              key={cat.id}
              className={`cat-card-stories animate-fade-up delay-${i + 1}`}
              onClick={() => onFilterChange(cat.id)}
            >
              <div className="cat-img-wrap" style={{ borderColor: cat.bg }}>
                <img src={cat.img} alt={cat.label} />
              </div>
              <div className="cat-body">
                <h3>{cat.label}</h3>
                <p>{cat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── How It Works ───────────────────────────────────────────── */
export function HowItWorks({ onNavigate }) {
  const steps = [
    {
      num: "01",
      title: "Choose Your Cake",
      desc: "Browse our catalogue, pick your cake, flavour, and size. Something for every occasion.",
      img: chooseCakeImg,
    },
    {
      num: "02",
      title: "Send Order Request",
      desc: "Fill our simple order form or message us directly on WhatsApp. Takes 2 minutes.",
      img: sendOrderImg,
    },
    {
      num: "03",
      title: "Confirm & We Bake",
      desc: "We confirm via WhatsApp, you pay a deposit, and we bake your cake fresh.",
      img: confirmBakeImg,
    },
  ];

  return (
    <section className="section how-section" id="how">
      <div className="container">
        <p className="section-tag">Simple Process</p>
        <h2 className="section-title">How Ordering Works</h2>
        <p className="section-sub">
          Three easy steps from browsing to enjoying your perfect cake
        </p>
        <div className="steps-grid">
          {steps.map((step, i) => (
            <div key={step.num} className={`step-card animate-fade-up delay-${i + 1}`}>
              <div className="step-num-wrap">
                <span className="step-num">{step.num}</span>
                <div className="step-icon">
                  <img src={step.img} alt={step.title} />
                </div>
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
              {i < steps.length - 1 && <div className="step-connector" />}
            </div>
          ))}
        </div>
        <div className="how-cta">
          <button className="btn btn-primary" onClick={() => onNavigate("order")}>
            Place an Order
          </button>
          <button
            className="btn btn-whatsapp"
            onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=Hi!%20I'd%20like%20to%20order%20a%20cake.`, "_blank")}
          >
            <WAIcon /> Chat on WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
}

/* ── Testimonials ───────────────────────────────────────────── */
export function Testimonials() {
  return (
    <section className="section testi-section">
      <div className="container">
        <p className="section-tag">Happy Customers</p>
        <h2 className="section-title">What People Say</h2>
        <p className="section-sub">Over 500 celebrations and counting</p>
        <div className="testi-grid">
          {TESTIMONIALS.map((t, i) => (
            <div key={t.id} className={`testi-card animate-fade-up delay-${i + 1}`}>
              <div className="testi-stars">{"★".repeat(t.stars)}</div>
              <p className="testi-text">"{t.text}"</p>
              <div className="testi-author">
                <div className="testi-avatar">{t.author.charAt(0)}</div>
                <div>
                  <strong>{t.author}</strong>
                  <small>{t.location}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Contact Section ────────────────────────────────────────── */
export function ContactSection() {
  const openWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=Hi!%20I'd%20like%20to%20order%20a%20cake.`, "_blank");
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <p className="section-tag" style={{ color: "#F3C6A0" }}>Get In Touch</p>
        <h2 className="section-title" style={{ color: "#fff" }}>Order or Enquire Today</h2>
        <p className="section-sub" style={{ color: "rgba(255,255,255,0.65)" }}>
          We respond within 30 minutes during business hours
        </p>
        <div className="contact-grid">
          <div className="contact-card">
            <span className="contact-icon">📱</span>
            <h3>WhatsApp</h3>
            <p>{SHOP_PHONE}</p>
            <small>Mon – Sat, 8am – 8pm</small>
          </div>
          <div className="contact-card">
            <span className="contact-icon">📍</span>
            <h3>Location</h3>
            <p>{SHOP_LOCATION}</p>
            <small>Pickup available daily</small>
          </div>
          <div className="contact-card">
            <span className="contact-icon">📸</span>
            <h3>Instagram</h3>
            <p>{SHOP_INSTAGRAM}</p>
            <small>See our latest creations</small>
          </div>
        </div>
        <div className="contact-cta">
          <button className="btn btn-whatsapp contact-wa-btn" onClick={openWhatsApp}>
            <WAIcon /> Chat on WhatsApp Now
          </button>
        </div>
      </div>
    </section>
  );
}

/* ── Footer ─────────────────────────────────────────────────── */
export function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <button className="footer-logo" onClick={() => onNavigate("home")}>
              {SHOP_NAME}<span>.</span>
            </button>
            <p>Custom cakes made with love. Every celebration deserves something sweet.</p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><button onClick={() => onNavigate("home")}>Home</button></li>
              <li><button onClick={() => document.getElementById("cakes")?.scrollIntoView({ behavior: "smooth" })}>Our Cakes</button></li>
              <li><button onClick={() => onNavigate("order")}>Order Now</button></li>
              <li><button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>Contact</button></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>Hours</h4>
            <ul>
              <li><span>Monday – Friday</span><span>8am – 8pm</span></li>
              <li><span>Saturday</span><span>8am – 6pm</span></li>
              <li><span>Sunday</span><span>10am – 4pm</span></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {SHOP_NAME} Bakery · Made with love.</p>
          <p>
            Built by{" "}
            <a 
              href="https://glimmerink.co.ke/" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <strong>GlimmerInk Creations</strong>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ── WhatsApp Icon ─────────────────────────────────────────── */
function WAIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}