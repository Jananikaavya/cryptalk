import "../styles/welcome.css";
import { useNavigate } from "react-router-dom";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome">

      {/* 🔹 HERO SECTION */}
      <section className="hero">
        <h1>
          <span>Cryptalk</span>
        </h1>
        <p className="tagline">
          Secure. Decentralized. End-to-End Encrypted Messaging.
        </p>

        <div className="hero-buttons">
          <button className="primary" onClick={() => navigate("/register")}>
            Get Started
          </button>
          <button className="secondary">
            How It Works
          </button>
        </div>
      </section>

      {/* 🔹 FEATURES SECTION */}
      <section className="features">
        <div className="feature-card">
          <h3>🔐 End-to-End Encryption</h3>
          <p>
            Messages are encrypted before sending. Only you and the receiver can read them.
          </p>
        </div>

        <div className="feature-card">
          <h3>🌐 Decentralized Network</h3>
          <p>
            No central servers. Your data is distributed and censorship-resistant.
          </p>
        </div>

        <div className="feature-card">
          <h3>👛 Wallet Login</h3>
          <p>
            Login using your crypto wallet. No passwords. No tracking.
          </p>
        </div>
      </section>

      {/* 🔹 FOOTER */}
      <footer className="footer">
        <p>© 2025 Cryptalk • Built with Web3 & Privacy in mind</p>
      </footer>

    </div>
  );
}

export default Welcome;
