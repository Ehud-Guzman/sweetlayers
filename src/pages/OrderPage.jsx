import { useState } from "react";
import { CAKES, WHATSAPP_NUMBER } from "../data/cakes";
import "./OrderPage.css";

const INITIAL_FORM = {
  name: "", phone: "", cakeType: "", cakeSize: "", date: "", message: "",
};

export default function OrderPage({ onNavigate, preselectedCake }) {
  const [form, setForm] = useState({
    ...INITIAL_FORM,
    cakeType: preselectedCake?.name || "",
    cakeSize: preselectedCake?.sizes?.[0]?.label || "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim())  e.name  = "Name is required";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    if (!form.cakeType)     e.cakeType = "Please select a cake";
    if (!form.date)         e.date  = "Please select a pickup/delivery date";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const e_ = validate();
    if (Object.keys(e_).length) { setErrors(e_); return; }
    setSubmitted(true);
  };

  const openWhatsApp = () => {
    const msg = `Hi! I just placed an order:\nName: ${form.name}\nCake: ${form.cakeType}\nSize: ${form.cakeSize}\nDate: ${form.date}\nPhone: ${form.phone}\n${form.message ? "Notes: " + form.message : ""}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  if (submitted) {
    return (
      <div className="order-page">
        <div className="container">
          <div className="success-card animate-fade-up">
            <span className="success-emoji">🎂</span>
            <h2>Order Received!</h2>
            <p>
              Thank you <strong>{form.name}</strong>! We have received your order for a{" "}
              <strong>{form.cakeType}</strong>. We will confirm your order via WhatsApp
              within 30 minutes.
            </p>
            <div className="success-ref">
              Order Ref: <strong>SL-{Date.now().toString().slice(-6)}</strong>
            </div>
            <div className="success-actions">
              <button className="btn btn-whatsapp" onClick={openWhatsApp}>
                <WAIcon /> Follow up on WhatsApp
              </button>
              <button className="btn btn-outline" onClick={() => onNavigate("home")}>
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="order-page">
      <div className="container">
        <button className="back-btn" onClick={() => onNavigate("home")}>
          ← Back to Home
        </button>

        <div className="order-layout">
          <div className="order-info">
            <p className="section-tag" style={{ textAlign: "left", marginBottom: 8 }}>Place an Order</p>
            <h1 className="order-title">Let's Make Your <span>Dream Cake</span></h1>
            <p className="order-desc">
              Fill in the form and we'll confirm your order via WhatsApp within 30 minutes.
            </p>
            <div className="order-info-cards">
              <div className="info-card">
                <span>⏰</span>
                <div>
                  <strong>48hr Notice</strong>
                  <small>All orders need 48 hours minimum</small>
                </div>
              </div>
              <div className="info-card">
                <span>💬</span>
                <div>
                  <strong>WhatsApp Confirm</strong>
                  <small>We'll message you to confirm details</small>
                </div>
              </div>
              <div className="info-card">
                <span>✅</span>
                <div>
                  <strong>Fresh Baked</strong>
                  <small>Every cake baked on the day</small>
                </div>
              </div>
            </div>
          </div>

          <div className="order-form-card">
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className={`form-group ${errors.name ? "error" : ""}`}>
                  <label>Your Name *</label>
                  <input
                    name="name" value={form.name} onChange={handleChange}
                    placeholder="e.g. Jane Kamau"
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>
                <div className={`form-group ${errors.phone ? "error" : ""}`}>
                  <label>Phone Number *</label>
                  <input
                    name="phone" value={form.phone} onChange={handleChange}
                    placeholder="e.g. 0712 345 678"
                  />
                  {errors.phone && <span className="form-error">{errors.phone}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className={`form-group ${errors.cakeType ? "error" : ""}`}>
                  <label>Cake Type *</label>
                  <select name="cakeType" value={form.cakeType} onChange={handleChange}>
                    <option value="">Select a cake...</option>
                    {CAKES.map((c) => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                    <option value="Custom Cake">Custom Cake (describe below)</option>
                  </select>
                  {errors.cakeType && <span className="form-error">{errors.cakeType}</span>}
                </div>
                <div className="form-group">
                  <label>Cake Size</label>
                  <select name="cakeSize" value={form.cakeSize} onChange={handleChange}>
                    <option value="">Select size...</option>
                    <option value="1kg">1kg (serves 8–10)</option>
                    <option value="2kg">2kg (serves 16–20)</option>
                    <option value="3kg">3kg (serves 24–30)</option>
                    <option value="Custom">Custom size</option>
                  </select>
                </div>
              </div>

              <div className={`form-group ${errors.date ? "error" : ""}`}>
                <label>Pickup / Delivery Date *</label>
                <input
                  type="date" name="date" value={form.date} onChange={handleChange}
                  min={new Date(Date.now() + 172800000).toISOString().split("T")[0]}
                />
                {errors.date && <span className="form-error">{errors.date}</span>}
              </div>

              <div className="form-group">
                <label>Special Instructions or Design Notes</label>
                <textarea
                  name="message" value={form.message} onChange={handleChange}
                  placeholder="Any special design, writing on cake, dietary requirements, delivery address..."
                  rows={4}
                />
              </div>

              <button type="submit" className="btn btn-primary submit-btn">
                Send Order Request
              </button>
              <p className="form-note">
                We will confirm your order via WhatsApp. No payment required yet.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function WAIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}
