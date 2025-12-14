import { gun } from "./gun";

// Generate key pair for user
export const generateKeyPair = async () => {
  const pair = await Gun.SEA.pair();
  return pair;
};

// Encrypt message with recipient's public key
export const encryptMessage = async (message, recipientPub) => {
  return await Gun.SEA.encrypt(message, recipientPub);
};

// Decrypt message with user's private key
export const decryptMessage = async (encryptedMessage, priv) => {
  return await Gun.SEA.decrypt(encryptedMessage, priv);
};
