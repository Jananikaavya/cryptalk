import { useWallet } from "../context/WalletContext";
import "./Navbar.css";

function Navbar() {
  const { walletAddress, connect, loading } = useWallet();

  return (
    <nav className="navbar">
      <h3>Cryptalk</h3>

      {walletAddress ? (
        <span className="wallet">
          {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
        </span>
      ) : (
        <button onClick={connect} disabled={loading}>
          {loading ? "Connecting..." : "Connect Wallet"}
        </button>
      )}
    </nav>
  );
}

export default Navbar;


