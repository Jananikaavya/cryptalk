import { useEffect, useState } from "react";
import { useWallet } from "../context/WalletContext";
import { gun } from "../services/gun.js";
import { generateKeyPair, encryptMessage, decryptMessage } from "../services/crypto.js";

function Chat() {
  const { walletAddress } = useWallet();
  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [keyPair, setKeyPair] = useState(null);

  // Generate user key pair
  useEffect(() => {
    if (!walletAddress) return;
    const initKeys = async () => {
      const pair = await generateKeyPair();
      setKeyPair(pair);
    };
    initKeys();
  }, [walletAddress]);

  // Load contacts
  useEffect(() => {
    if (!walletAddress) return;
    const usersNode = gun.get("users");
    usersNode.map().once((data, id) => {
      if (!data || id === walletAddress) return;
      setContacts((prev) => {
        if (!prev.find((c) => c.wallet === id))
          return [...prev, { wallet: id, username: data.username, pubKey: data.publicKey }];
        return prev;
      });
    });
  }, [walletAddress]);

  // Listen for messages with selected contact
  useEffect(() => {
    if (!walletAddress || !selectedContact) return;
    const chatNode = gun.get(`chat:${walletAddress}:${selectedContact.wallet}`);
    chatNode.map().on(async (data, id) => {
      if (!data) return;
      const decrypted = await decryptMessage(data.message, keyPair?.priv);
      setMessages((prev) => {
        if (!prev.find((m) => m.id === id)) return [...prev, { id, message: decrypted, sender: data.sender }];
        return prev;
      });
    });
  }, [walletAddress, selectedContact, keyPair]);

  // Send message
  const handleSend = async () => {
    if (!message || !selectedContact || !keyPair) return;

    const encrypted = await encryptMessage(message, selectedContact.pubKey);

    // Add message for both sender & recipient
    const chatNodeSender = gun.get(`chat:${walletAddress}:${selectedContact.wallet}`);
    const chatNodeRecipient = gun.get(`chat:${selectedContact.wallet}:${walletAddress}`);
    const msgData = { sender: walletAddress, message: encrypted, timestamp: Date.now() };

    chatNodeSender.set(msgData);
    chatNodeRecipient.set(msgData);

    setMessage("");
  };

  return (
    <div className="chat-container">
      <div className="contacts">
        <h3>Contacts</h3>
        {contacts.map((c) => (
          <div
            key={c.wallet}
            className={`contact ${selectedContact?.wallet === c.wallet ? "selected" : ""}`}
            onClick={() => {
              setSelectedContact(c);
              setMessages([]);
            }}
          >
            {c.username || c.wallet.slice(0, 6)}
          </div>
        ))}
      </div>

      <div className="chat-box">
        <h3>Chat with {selectedContact?.username || "..."}</h3>

        <div className="messages">
          {messages.map((m) => (
            <div key={m.id} className={m.sender === walletAddress ? "my-message" : "their-message"}>
              {m.message}
            </div>
          ))}
        </div>

        {selectedContact && (
          <div className="input-box">
            <input
              type="text"
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button onClick={handleSend}>Send</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Chat;


