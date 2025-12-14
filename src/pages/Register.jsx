import { useState } from "react";
import { useWallet } from "../context/WalletContext";
import { checkRegistered, registerUser } from "../services/walletService";
import "../styles/register.css";
function Register() {
  const [username, setUsername] = useState("");
  const { walletAddress } = useWallet();

  const handleRegister = async () => {
    if (!walletAddress) {
      alert("Please connect your wallet first!");
      return;
    }

    const alreadyRegistered = await checkRegistered(walletAddress);
    if (alreadyRegistered) {
      alert("Wallet already registered!");
      return;
    }

    // Generate browser public key
    const keyPair = await window.crypto.subtle.generateKey(
      {
        name: "RSA-OAEP",
        modulusLength: 2048,
        publicExponent: new Uint8Array([1, 0, 1]),
        hash: "SHA-256",
      },
      true,
      ["encrypt", "decrypt"]
    );

    const exportedPublicKey = await window.crypto.subtle.exportKey("spki", keyPair.publicKey);
    const publicKeyBase64 = btoa(String.fromCharCode(...new Uint8Array(exportedPublicKey)));

    const success = await registerUser(username, publicKeyBase64);
    if (success) {
      alert("User Registered! You can now go to Chat.");
    }
  };

  return (
    <div className="register">
      <h2>Create Cryptalk Profile</h2>
      <input
        type="text"
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button onClick={handleRegister}>Continue</button>
    </div>
  );
}

export default Register;


