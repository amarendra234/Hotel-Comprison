import React, { useState } from "react";

export default function AIAssistant({ visible, onClose, lastSearch }) {
  const [budget, setBudget] = useState("");
  const [priority, setPriority] = useState("price");
  const [requirements, setRequirements] = useState("");

  if (!visible) return null;

  const nights = lastSearch?.nights || 1;
  const perNight = budget && nights > 0 ? (Number(budget) / nights).toFixed(2) : 0;

  const buildRecommendation = () => {
    if (!budget || !lastSearch?.destination) {
      return "Enter destination and budget to get a recommendation.";
    }

    let base = `Destination: ${lastSearch.destination}. Total budget: $${budget} (~$${perNight}/night for ${nights} night${nights > 1 ? "s" : ""}). `;

    switch (priority) {
      case "price":
        base +=
          "Focus on the cheapest hotel that still has WiFi and at least a 4.0 rating. In the mock data, that’s similar to Business / Capsule style properties.";
        break;
      case "luxury":
        base +=
          "Prioritize hotels with spa, restaurant, and high review count (4.6+). In the mock data, these map to names like Grand Plaza or Parisian Elegance.";
        break;
      case "business":
        base +=
          "Choose hotels with WiFi, gym, and possibly a bar/restaurant for meetings. Business Inn–style properties fit this profile in the mock dataset.";
        break;
      case "location":
        base +=
          "Pick mid‑range options in central locations. In real data, you’d filter by distance from city center or business district.";
        break;
      case "rating":
        base +=
          "Target 4.7+ rating and 800+ reviews, even if price is slightly higher, to maximize reliability.";
        break;
      default:
        break;
    }

    if (requirements) {
      base += ` Extra requirements detected: ${requirements}. Prefer hotels whose amenities mention these keywords.`;
    }

    base += " Treat this as a heuristic recommendation based on the current mock prices and ratings.";
    return base;
  };

  const recommendation = buildRecommendation();

  return (
    <div className="ai-modal-backdrop" onClick={onClose}>
      <div className="ai-modal" onClick={(e) => e.stopPropagation()}>
        <button className="ai-modal-close" onClick={onClose}>
          ✕
        </button>
        <h2>✨ Smart Recommendation (Rule-based)</h2>
        <div className="ai-form">
          <label>
            Budget for stay (total, USD)
            <input
              type="number"
              min="0"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="e.g. 600"
            />
          </label>
          <label>
            What matters most?
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="price">Lowest Price</option>
              <option value="luxury">Luxury & Comfort</option>
              <option value="business">Business Amenities</option>
              <option value="location">Best Location</option>
              <option value="rating">Highest Rating</option>
            </select>
          </label>
          <label>
            Special requirements
            <textarea
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              placeholder="e.g. need gym, pet friendly, quiet room"
            />
          </label>
          <div className="ai-output">
            <h3>Suggested Strategy</h3>
            <p>{recommendation}</p>
            <p className="ai-note">
              This runs fully in the browser with simple rules. You can later
              replace this logic with a real OpenAI API call.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
