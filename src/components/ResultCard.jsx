import { useNavigate } from "react-router-dom";

function ResultCard() {
  const navigate = useNavigate();

  return (
    <div className="form-card">
      <h2><span>📋</span> Results & Recommendations</h2>

      <div className="result-header">
        <div className="result-icon">🔍</div>
        <div>
          <h3>Eczema (Atopic Dermatitis)</h3>
          <p>Chronic inflammatory skin condition detected</p>
        </div>
        <div className="confidence-badge">92% Confidence</div>
      </div>

      <div className="result-grid">
        <div className="result-card">
          <h4>Severity Level</h4>
          <p>Moderate — affecting a visible area with mild to moderate inflammation.</p>
          <div className="severity-bar">
            <div className="severity-dot active low" />
            <div className="severity-dot active" />
            <div className="severity-dot active" />
            <div className="severity-dot" />
            <div className="severity-dot" />
          </div>
        </div>
        <div className="result-card">
          <h4>Possible Triggers</h4>
          <p>Environmental allergens, dry skin, stress, certain soaps or detergents, sweat.</p>
        </div>
        <div className="result-card">
          <h4>Affected Area</h4>
          <p>Facial region — cheeks and perioral area. Common in atopic presentations.</p>
        </div>
        <div className="result-card">
          <h4>Duration Estimate</h4>
          <p>Chronic condition — manageable with proper treatment and lifestyle changes.</p>
        </div>
      </div>

      <div className="result-card" style={{ marginBottom: 16 }}>
        <h4>Recommended Actions</h4>
        <ul className="recommend-list">
          <li>Apply fragrance-free moisturizer 2–3 times daily after bathing</li>
          <li>Use mild, non-soap cleansers for face washing</li>
          <li>Consult a dermatologist for prescription topical corticosteroids</li>
          <li>Avoid known environmental triggers and allergens</li>
          <li>Wear soft, breathable cotton fabrics</li>
          <li>Keep skin hydrated — drink 8+ glasses of water daily</li>
        </ul>
      </div>

      <div className="disclaimer">
        ⚠️ <strong>Medical Disclaimer:</strong> This analysis is for informational purposes only
        and does not constitute medical advice. Please consult a qualified dermatologist for
        proper diagnosis and treatment.
      </div>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <button className="btn-back" onClick={() => navigate("/upload")}>← Back</button>
        <button
          className="btn-primary"
          style={{ flex: 1, background: "var(--primary)" }}
          onClick={() => navigate("/")}
        >
          🔄 Start New Consultation
        </button>
        <button
          className="btn-primary"
          style={{ flex: 1, background: "#16a34a" }}
          onClick={() => window.print()}
        >
          ⬇ Download Report
        </button>
      </div>
    </div>
  );
}

export default ResultCard;