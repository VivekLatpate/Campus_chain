"use client";

import { useState } from "react";
import { ethers, EventLog } from "ethers";
import Navbar from "@/components/Navbar";
import { getSigner } from "@/lib/ethers";
import certificateABI from "@/lib/contracts/certificateABI";
import { CERTIFICATE_ADDRESS } from "@/lib/contracts/addresses";
import {
  AlertTriangle,
  Loader2,
  Search,
  User,
  Award,
  Calendar,
  Tag,
  XCircle,
  CheckCircle2,
  ShieldAlert,
} from "lucide-react";

type Certificate = {
  tokenId: number;
  revoked: boolean;
  meta: any;
  photo?: string;
};

export default function RevokeCertificatePage() {
  const [studentAddress, setStudentAddress] = useState("");
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [selectedTokenId, setSelectedTokenId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [searching, setSearching] = useState(false);

  const searchCertificates = async () => {
    if (!ethers.isAddress(studentAddress)) {
      alert("Invalid wallet address");
      return;
    }

    try {
      setSearching(true);
      setCertificates([]);
      setSelectedTokenId(null);

      const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
      const contract = new ethers.Contract(
        CERTIFICATE_ADDRESS,
        certificateABI,
        provider
      );

      const logs = await contract.queryFilter(
        contract.filters.Transfer(ethers.ZeroAddress, studentAddress)
      );

      const list: Certificate[] = [];

      for (const log of logs) {
        const ev = log as EventLog;
        const tokenId = Number(ev.args?.tokenId);
        const uri = await contract.tokenURI(tokenId);
        const meta = await fetch(
          uri.replace("ipfs://", "https://ipfs.io/ipfs/")
        ).then((r) => r.json());

        const revoked = await contract.isRevoked(tokenId);

        list.push({ tokenId, revoked, meta, photo: meta.photo });
      }

      setCertificates(list);
    } catch (e) {
      console.error(e);
      alert("Failed to fetch certificates");
    } finally {
      setSearching(false);
    }
  };

  const revoke = async () => {
    if (!selectedTokenId) return;

    if (!confirm(`Revoke certificate #${selectedTokenId}? This cannot be undone.`))
      return;

    try {
      setLoading(true);
      const signer = await getSigner();
      const contract = new ethers.Contract(
        CERTIFICATE_ADDRESS,
        certificateABI,
        signer
      );

      const tx = await contract.revokeCertificate(selectedTokenId);
      await tx.wait();

      alert("Certificate revoked");
      await searchCertificates();
      setSelectedTokenId(null);
    } catch (e) {
      console.error(e);
      alert("Revoke failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div style={page}>
        {/* Danger glow */}
        <div style={blobA} />
        <div style={blobB} />

        <main style={container}>
          {/* Header */}
          <div style={headerWrap}>
            <div style={dangerIcon}>
              <ShieldAlert size={32} />
            </div>
            <h1 style={h1}>Revoke Certificate</h1>
            <p style={sub}>
              Permanent on-chain revocation (admin / organizer only)
            </p>
          </div>

          {/* Search */}
          <div style={card}>
            <div style={dangerBox}>
              <AlertTriangle size={18} />
              <p>
                This action is <b>irreversible</b>. Revoked certificates remain
                visible but permanently marked as revoked on blockchain.
              </p>
            </div>

            <label style={label}>
              <User size={14} /> Student Wallet Address
            </label>

            <div style={{ display: "flex", gap: 12 }}>
              <input
                value={studentAddress}
                onChange={(e) => setStudentAddress(e.target.value)}
                placeholder="0xAbC...123"
                style={input}
              />
              <button
                onClick={searchCertificates}
                disabled={searching}
                style={searchBtn}
              >
                {searching ? (
                  <>
                    <Loader2 className="spin" /> Searching
                  </>
                ) : (
                  <>
                    <Search size={16} /> Search
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Certificates */}
          {certificates.length > 0 && (
            <div style={{ marginTop: 32 }}>
              <h2 style={h2}>
                <Award size={20} /> Found {certificates.length} Certificate(s)
              </h2>

              <div style={grid}>
                {certificates.map((c) => (
                  <div
                    key={c.tokenId}
                    onClick={() => {
                      if (!c.revoked) {
                        console.log("Selecting certificate:", c.tokenId);
                        setSelectedTokenId(c.tokenId);
                      }
                    }}
                    style={{
                      ...certCard,
                      borderColor: c.revoked
                        ? "#7f1d1d"
                        : selectedTokenId === c.tokenId
                        ? "#ef4444"
                        : "rgba(255,255,255,0.1)",
                      borderWidth: selectedTokenId === c.tokenId ? "3px" : "2px",
                      cursor: c.revoked ? "not-allowed" : "pointer",
                      transform: selectedTokenId === c.tokenId ? "scale(1.03)" : "scale(1)",
                      transition: "all 0.2s",
                      boxShadow: selectedTokenId === c.tokenId 
                        ? "0 8px 24px rgba(239,68,68,0.4)" 
                        : "none",
                    }}
                  >
                    {c.photo && (
                      <img
                        src={c.photo.replace(
                          "ipfs://",
                          "https://ipfs.io/ipfs/"
                        )}
                        style={img}
                      />
                    )}

                    <h3 style={{ fontWeight: 700 }}>{c.meta.title}</h3>
                    <Meta icon={<Calendar size={14} />} text={c.meta.event} />
                    {c.meta.type && (
                      <Meta icon={<Tag size={14} />} text={c.meta.type} />
                    )}

                    <div style={footer}>
                      <span style={mono}>#{c.tokenId}</span>
                      {c.revoked ? (
                        <XCircle color="#f87171" />
                      ) : selectedTokenId === c.tokenId ? (
                        <CheckCircle2 color="#ef4444" />
                      ) : (
                        <CheckCircle2 color="#22c55e" />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Revoke Button - Always visible when certificate is selected */}
              {selectedTokenId && (
                <div style={revokeButtonContainer}>
                  <div style={selectedInfo}>
                    <CheckCircle2 size={20} color="#ef4444" />
                    <span style={{ fontWeight: 600 }}>Certificate #{selectedTokenId} selected for revocation</span>
                    <button
                      onClick={() => setSelectedTokenId(null)}
                      style={cancelBtn}
                      title="Cancel selection"
                    >
                      <XCircle size={16} />
                    </button>
                  </div>
                  <button 
                    onClick={revoke} 
                    disabled={loading || certificates.find(c => c.tokenId === selectedTokenId)?.revoked} 
                    style={revokeBtn}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="spin" size={20} /> Revoking Certificate #{selectedTokenId}…
                      </>
                    ) : (
                      <>
                        <AlertTriangle size={20} /> Confirm Revoke Certificate #{selectedTokenId}
                      </>
                    )}
                  </button>
                  <p style={warningText}>
                    ⚠️ This action is permanent and cannot be undone. The certificate will be marked as revoked on the blockchain.
                  </p>
                </div>
              )}
            </div>
          )}
        </main>

        <style>{`
          .spin { animation: spin 1s linear infinite; }
          @keyframes spin { to { transform: rotate(360deg); } }
          button[style*="linear-gradient"]:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 6px 16px rgba(239,68,68,0.5);
          }
          button[style*="linear-gradient"]:disabled {
            opacity: 0.6;
            cursor: not-allowed;
          }
        `}</style>
      </div>
    </>
  );
}

/* ================= STYLES ================= */

const page = {
  minHeight: "100vh",
  background: "#000",
  position: "relative" as const,
};

const container = {
  maxWidth: 1100,
  margin: "0 auto",
  padding: "6rem 1.5rem",
};

const blobA = {
  position: "fixed" as const,
  top: "25%",
  left: "25%",
  width: 480,
  height: 480,
  background: "rgba(239,68,68,0.3)",
  filter: "blur(100px)",
  borderRadius: "50%",
};

const blobB = {
  position: "fixed" as const,
  bottom: "20%",
  right: "30%",
  width: 480,
  height: 480,
  background: "rgba(249,115,22,0.3)",
  filter: "blur(100px)",
  borderRadius: "50%",
};

const headerWrap = {
  textAlign: "center" as const,
  marginBottom: 40,
};

const dangerIcon = {
  margin: "0 auto 16px",
  width: 64,
  height: 64,
  borderRadius: 16,
  background: "linear-gradient(to right,#ef4444,#f97316)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const card = {
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(16px)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "1.5rem",
  padding: "2rem",
};

const dangerBox = {
  display: "flex",
  gap: 12,
  padding: "1rem",
  borderRadius: "1rem",
  background: "rgba(127,29,29,0.4)",
  border: "1px solid rgba(239,68,68,0.4)",
  color: "#fecaca",
  marginBottom: 20,
};

const label = {
  color: "#d1d5db",
  fontSize: 14,
  display: "flex",
  gap: 6,
  marginBottom: 6,
};

const input = {
  flex: 1,
  padding: "0.75rem 1rem",
  borderRadius: "0.75rem",
  background: "rgba(0,0,0,0.4)",
  border: "1px solid rgba(255,255,255,0.15)",
  color: "#fff",
};

const searchBtn = {
  padding: "0 1.5rem",
  borderRadius: "0.75rem",
  background: "linear-gradient(to right,#ef4444,#f97316)",
  border: "none",
  color: "#fff",
  display: "flex",
  gap: 6,
  alignItems: "center",
  cursor: "pointer",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
  gap: 20,
  marginTop: 20,
};

const certCard = {
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(14px)",
  borderRadius: "1.25rem",
  padding: "1.25rem",
  border: "2px solid",
};

const img = {
  width: "100%",
  height: "auto",
  minHeight: 160,
  maxHeight: "300px",
  objectFit: "contain" as const,
  borderRadius: "0.75rem",
  marginBottom: 10,
  display: "block",
  background: "rgba(0,0,0,0.2)",
};

const footer = {
  display: "flex",
  justifyContent: "space-between",
  marginTop: 10,
};

const revokeButtonContainer = {
  marginTop: 40,
  width: "100%",
  display: "flex",
  flexDirection: "column" as const,
  gap: 16,
  padding: "1.5rem",
  background: "rgba(127,29,29,0.2)",
  border: "2px solid rgba(239,68,68,0.5)",
  borderRadius: "1.25rem",
  backdropFilter: "blur(10px)",
};

const selectedInfo = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 12,
  padding: "1rem 1.25rem",
  borderRadius: "0.75rem",
  background: "rgba(239,68,68,0.15)",
  border: "1px solid rgba(239,68,68,0.4)",
  color: "#fecaca",
  fontSize: 15,
  fontWeight: 600,
};

const cancelBtn = {
  padding: "0.5rem",
  borderRadius: "0.5rem",
  background: "rgba(0,0,0,0.3)",
  border: "1px solid rgba(255,255,255,0.2)",
  color: "#fff",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "all 0.2s",
};

const revokeBtn = {
  width: "100%",
  padding: "1.25rem 1.5rem",
  borderRadius: "1rem",
  background: "linear-gradient(to right,#ef4444,#f97316)",
  color: "#fff",
  border: "none",
  fontWeight: 700,
  fontSize: "1.1rem",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: 10,
  cursor: "pointer",
  transition: "all 0.2s",
  boxShadow: "0 6px 20px rgba(239,68,68,0.5)",
  textTransform: "uppercase" as const,
  letterSpacing: "0.5px",
};

const warningText = {
  color: "#fecaca",
  fontSize: 13,
  textAlign: "center" as const,
  margin: 0,
  opacity: 0.9,
  lineHeight: 1.5,
};

const h1 = { fontSize: "2.25rem", fontWeight: 900 };
const h2 = {
  fontSize: "1.5rem",
  fontWeight: 800,
  color: "#fff",
  display: "flex",
  gap: 8,
  alignItems: "center",
};
const sub = { color: "#9ca3af" };
const mono = { fontFamily: "monospace", fontSize: 12 };

const Meta = ({ icon, text }: any) => (
  <div style={{ display: "flex", gap: 6, color: "#9ca3af", fontSize: 14 }}>
    {icon}
    <span>{text}</span>
  </div>
);
