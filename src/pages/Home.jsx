import { Link } from "react-router-dom";
import heroImg from "../assets/hero.jpg"; // (you will add image)

function Home() {
  return (
    <div className="hero-container">
      {/* LEFT SIDE */}
      <div className="hero-text">
        <h1>
          Achieve Healthier Skin with Confidence
        </h1>

        <p>
          Struggling with skin concerns? SkinMed AI is here to help.
          Using advanced AI technology, we provide accurate skin disease
          detection and guidance, empowering you to take control of your
          skin health effortlessly and confidently.
        </p>

        <Link to="/upload" className="hero-btn">
          Start your Consultation Now →
        </Link>
      </div>

      {/* RIGHT SIDE */}
      <div className="hero-image">
        <img src={heroImg} alt="Skin analysis" />
      </div>
    </div>
  );
}

export default Home;