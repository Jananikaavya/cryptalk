// src/services/walletService.js
import { ethers } from "ethers";

// -----------------
// Smart Contract Setup
// -----------------
const CONTRACT_ADDRESS = "0x7712947273d3c43139F5285DF9afa179ca11C3Cc"; // Replace with deployed address
const CONTRACT_ABI = [
  "function registerUser(string _username, string _publicKey) public",
  "function isRegistered(address _wallet) public view returns (bool)",
  "function getUser(address _wallet) public view returns (string, address, string)"
];

// -----------------
// Connect Wallet
// -----------------
export const connectWallet = async () => {
  if (!window.ethereum) {
    alert("MetaMask not detected! Please install it.");
    return null;
  }

  try {
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    if (!accounts || accounts.length === 0) return null;

    const address = accounts[0];
    return address;
  } catch (err) {
    console.error("User rejected connection:", err);
    return null;
  }
};

// -----------------
// Get Ethers.js Contract Instance
// -----------------
export const getContract = (signerOrProvider) => {
  return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signerOrProvider);
};

// -----------------
// Check if wallet is registered
// -----------------
export const checkRegistered = async (walletAddress) => {
  if (!window.ethereum) return false;

  const provider = new ethers.BrowserProvider(window.ethereum);
  const contract = getContract(provider);
  return await contract.isRegistered(walletAddress);
};

// -----------------
// Register User
// -----------------
export const registerUser = async (username, publicKey) => {
  if (!window.ethereum) {
    alert("MetaMask not detected! Please install it.");
    return false;
  }

  try {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contract = getContract(signer);

    const tx = await contract.registerUser(username, publicKey);
    await tx.wait(); // wait for transaction confirmation

    alert("User registered successfully!");
    return true;
  } catch (err) {
    console.error("Registration failed:", err);
    alert("Registration failed: " + (err?.reason || err?.message));
    return false;
  }
};

// -----------------
// Get User Info
// -----------------
export const getUserInfo = async (walletAddress) => {
  if (!window.ethereum) return null;

  const provider = new ethers.BrowserProvider(window.ethereum);
  const contract = getContract(provider);

  const [username, wallet, publicKey] = await contract.getUser(walletAddress);
  return { username, wallet, publicKey };
};
