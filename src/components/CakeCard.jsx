import "./CakeCard.css";

export default function CakeCard({ cake, onSelect, onOrder }) {
  return (
    <div className="cake-card" onClick={() => onSelect(cake)}>
      <div className="cake-card-photo">
        <img src={cake.image} alt={cake.name} className="cake-image" />

        <div className="cake-card-overlay">
          <button
            className="btn btn-primary overlay-btn"
            onClick={(e) => { e.stopPropagation(); onSelect(cake); }}
          >
            View Details
          </button>
        </div>
      </div>

      <div className="cake-card-body">
        <h3 className="cake-card-name">{cake.name}</h3>
        <p className="cake-card-desc">{cake.description.slice(0, 70)}...</p>

        <div className="cake-card-footer">
          <span className="cake-card-price">
            From <strong>KES {cake.priceFrom.toLocaleString()}</strong>
          </span>

          <button
            className="btn btn-primary cake-order-btn"
            onClick={(e) => { e.stopPropagation(); onOrder(cake); }}
          >
            Order
          </button>
        </div>
      </div>
    </div>
  );
}