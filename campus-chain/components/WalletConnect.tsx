"use client";

import { useState } from "react";
import { getSigner } from "@/lib/ethers";
import { Fingerprint } from "lucide-react";

export default function WalletConnect() {
  const [address, setAddress] = useState("");

  const connectWallet = async () => {
    try {
      const signer = await getSigner();
      if (!signer) return;
      const addr = await signer.getAddress();
      setAddress(addr);
    } catch {
      alert("MetaMask not installed or connection rejected");
    }
  };

  return (
    <button
      onClick={connectWallet}
      style={{ 
        display: 'inline-flex', 
        alignItems: 'center', 
        gap: '0.75rem', 
        padding: '0.75rem 1.75rem', 
        fontSize: '1rem', 
        fontWeight: 700, 
        color: '#fff',
        background: 'linear-gradient(to right, #7c3aed, #d946ef)',
        border: 'none',
        borderRadius: '0.75rem',
        cursor: 'pointer',
        transition: 'transform 0.2s'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.05)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
      }}
    >
      <Fingerprint style={{ width: '1.25rem', height: '1.25rem' }} />
      <span>
        {address ? `${address.slice(0, 6)}...${address.slice(-4)}` : "Connect Wallet"}
      </span>
    </button>
  );
}