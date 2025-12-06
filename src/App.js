import React, { useState, useEffect } from "react";
import { hotelDatabase } from "./hotelData";
import AIAssistant from "./AIAssistant";

function App() {
  const [destination, setDestination] = useState("New York");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showAI, setShowAI] = useState(false);
  const [lastSearchInfo, setLastSearchInfo] = useState(null);

  // init dates
  useEffect(() => {
    const today = new Date();
    const ci = new Date(today);
    const co = new Date(today);
    co.setDate(co.getDate() + 3);
    setCheckIn(ci.toISOString().slice(0, 10));
    setCheckOut(co.toISOString().slice(0, 10));
  }, []);

  const searchHotels = () => {
    setError("");
    if (!destination || !checkIn || !checkOut) {
      setError("Please fill all fields.");
      return;
    }

    setLoading(true);
    setHotels([]);

    setTimeout(() => {
      const normalized = destination.split(",")[0].trim().toLowerCase();
      const matchedKey = Object.keys(hotelDatabase).find(
        (city) => city.toLowerCase() === normalized
      );

      if (!matchedKey) {
        setLoading(false);
        setError(
          `No hotels found in "${destination}". Try: ${Object.keys(
            hotelDatabase
          ).join(", ")}`
        );
        return;
      }

      const nights =
        Math.max(
          1,
          Math.ceil(
            (new Date(checkOut) - new Date(checkIn)) /
              (1000 * 60 * 60 * 24)
          )
        ) || 1;

      const enriched = hotelDatabase[matchedKey]
        .map((hotel) => {
          const prices = Object.values(hotel.providers).map((p) => p.price);
          const bestPrice = Math.min(...prices);
          return { ...hotel, bestPrice, nights };
        })
        .sort((a, b) => a.bestPrice - b.bestPrice);

      setHotels(enriched);
      setLastSearchInfo({
        destination: matchedKey,
        nights,
        guests,
      });
      setLoading(false);
    }, 600);
  };

  const clearSearch = () => {
    setDestination("");
    setHotels([]);
    setError("");
  };

  return (
    <div className="app-root">
      <header className="app-header">
        <h1>🏨 Hotel Price Comparison AI</h1>
        <p>
          Compare prices across providers and get smart, rule-based
          recommendations.
        </p>
      </header>

      <section className="search-section">
        <div className="search-grid">
          <div className="form-group">
            <label>Destination City</label>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="New York, Paris, Tokyo"
            />
          </div>
          <div className="form-group">
            <label>Check-in</label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Check-out</label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Guests</label>
            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
            >
              {[1, 2, 3, 4].map((g) => (
                <option key={g} value={g}>
                  {g} Guest{g > 1 ? "s" : ""}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="button-row">
          <button className="btn-primary" onClick={searchHotels}>
            🔍 Search Hotels
          </button>
          <button className="btn-secondary" onClick={clearSearch}>
            Clear
          </button>
        </div>

        <div className="ai-buttons-row">
          <button className="ai-feature-btn" onClick={() => setShowAI(true)}>
            💡 Smart Recommendation
          </button>
          <button
            className="ai-feature-btn"
            onClick={() => alert("Price analysis uses the same mock bands: Budget 85–155, Mid 160–195, Luxury 200–220 USD/night.")}
          >
            📊 Price Analysis
          </button>
          <button
            className="ai-feature-btn"
            onClick={() => alert("Budget optimizer: Economy ~85/night, Recommended ~150/night, Premium ~200/night times number of nights.")}
          >
            💰 Budget Optimizer
          </button>
        </div>
      </section>

      <main className="results-container">
        {error && <div className="error-box">{error}</div>}
        {loading && (
          <div className="loading">
            <div className="spinner" /> Searching hotels…
          </div>
        )}

        {!loading && hotels.length > 0 && (
          <div className="results-list">
            <h2>
              Found {hotels.length} hotels in {lastSearchInfo?.destination} for{" "}
              {hotels[0].nights} night
              {hotels[0].nights > 1 ? "s" : ""}
            </h2>
            {hotels.map((h, idx) => {
              const providers = Object.entries(h.providers);
              const bestNight = h.bestPrice;
              const total = bestNight * h.nights;
              return (
                <article key={h.id} className="hotel-card">
                  <div className="hotel-header">
                    <div className="hotel-title-row">
                      {idx === 0 && (
                        <span className="badge-best">BEST PRICE</span>
                      )}
                      <h3>{h.name}</h3>
                    </div>
                    <div className="hotel-meta">
                      <span>
                        ⭐ {h.rating} ({h.reviews} reviews)
                      </span>
                    </div>
                  </div>
                  <div className="hotel-details">
                    <div>
                      <div className="detail-label">Amenities</div>
                      <div className="detail-value">
                        {h.amenities.join(", ")}
                      </div>
                    </div>
                    <div>
                      <div className="detail-label">Best price / night</div>
                      <div className="detail-value best-price">
                        ${bestNight}
                      </div>
                    </div>
                    <div>
                      <div className="detail-label">
                        {h.nights} night{h.nights > 1 ? "s" : ""} total
                      </div>
                      <div className="detail-value total-price">${total}</div>
                    </div>
                  </div>
                  <div className="providers-row">
                    {providers.map(([name, data]) => (
                      <div
                        key={name}
                        className={
                          data.price === bestNight
                            ? "provider-card provider-best"
                            : "provider-card"
                        }
                      >
                        <div className="provider-name">{name}</div>
                        <div className="provider-price">${data.price}</div>
                        {data.discount > 0 ? (
                          <div className="provider-discount">
                            {data.discount}% OFF
                          </div>
                        ) : (
                          <div style={{ height: 20 }} />
                        )}
                        <button className="booking-btn">Book Now</button>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      <AIAssistant
        visible={showAI}
        onClose={() => setShowAI(false)}
        lastSearch={lastSearchInfo}
      />
    </div>
  );
}

export default App;
