import { useState } from "react";
import { WHATSAPP_NUMBER } from "../data/cakes";
import "./CakeDetailPage.css";

export default function CakeDetailPage({ cake, onNavigate, onOrder }) {
  const [selectedSize, setSelectedSize] = useState(cake.sizes[0]);
  const [selectedFlavour, setSelectedFlavour] = useState(cake.flavours[0]);

  const openWhatsApp = () => {
    const msg = `Hi! I'd like to order a ${cake.name} — ${selectedSize.label}, ${selectedFlavour} flavour. Price: KES ${selectedSize.price.toLocaleString()}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <div className="detail-page animate-fade-in">
      <div className="container">
        <button className="back-btn" onClick={() => onNavigate("home")}>
          ← Back to Cakes
        </button>

        <div className="detail-grid">
   {/* Photo */}
<div className="detail-photo" style={{ background: cake.bgColor }}>
  {/* Render the cake image */}
  <img src={cake.image} alt={cake.name} className="detail-photo-img" />
  
  <span className="detail-emoji">{cake.emoji}</span>
  <div className="detail-photo-badge">
    <span>Made Fresh</span>
  </div>
</div>

          {/* Info */}
          <div className="detail-info">
            <span className="detail-cat-tag">{cake.category} cake</span>
            <h1 className="detail-name">{cake.name}</h1>
            <p className="detail-price">
              From <strong>KES {selectedSize.price.toLocaleString()}</strong>
            </p>
            <p className="detail-desc">{cake.description}</p>

            {/* Size selector */}
            <div className="detail-section">
              <h4 className="detail-label">Choose Size</h4>
              <div className="size-grid">
                {cake.sizes.map((size) => (
                  <button
                    key={size.label}
                    className={`size-btn ${selectedSize.label === size.label ? "active" : ""}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    <strong>{size.label}</strong>
                    <span>Serves {size.serves}</span>
                    <span className="size-price">KES {size.price.toLocaleString()}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Flavour selector */}
            <div className="detail-section">
              <h4 className="detail-label">Choose Flavour</h4>
              <div className="flavour-pills">
                {cake.flavours.map((fl) => (
                  <button
                    key={fl}
                    className={`flavour-pill ${selectedFlavour === fl ? "active" : ""}`}
                    onClick={() => setSelectedFlavour(fl)}
                  >
                    {fl}
                  </button>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="detail-summary">
              <div className="summary-row">
                <span>Size:</span><strong>{selectedSize.label} (serves {selectedSize.serves})</strong>
              </div>
              <div className="summary-row">
                <span>Flavour:</span><strong>{selectedFlavour}</strong>
              </div>
              <div className="summary-row summary-total">
                <span>Price:</span><strong>KES {selectedSize.price.toLocaleString()}</strong>
              </div>
            </div>

            {/* Actions */}
            <div className="detail-actions">
              <button
                className="btn btn-primary detail-action-btn"
                onClick={() => onOrder(cake, selectedSize, selectedFlavour)}
              >
                Order This Cake
              </button>
              <button className="btn btn-whatsapp detail-action-btn" onClick={openWhatsApp}>
                <WAIcon /> WhatsApp Order
              </button>
            </div>

            <p className="detail-note">
              Orders require 24–48 hours notice. We will confirm via WhatsApp.
            </p>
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
