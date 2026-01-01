"use client";

import { useState } from "react";
import { ethers, EventLog } from "ethers";
import Navbar from "@/components/Navbar";

import campusIdentityABI from "@/lib/contracts/campusIdentityABI";
import certificateABI from "@/lib/contracts/certificateABI";
import {
  CAMPUS_ID_ADDRESS,
  CERTIFICATE_ADDRESS,
} from "@/lib/contracts/addresses";

import {
  Search,
  BadgeCheck,
  XCircle,
  GraduationCap,
  Wallet,
} from "lucide-react";

export default function VerifyPage() {
  const [wallet, setWallet] = useState("");
  const [student, setStudent] = useState<any>(null);
  const [certificates, setCertificates] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const verify = async () => {
    try {
      if (!ethers.isAddress(wallet)) {
        alert("❌ Please enter a valid wallet address");
        return;
      }

      setLoading(true);
      setStudent(null);
      setCertificates([]);

      const provider = new ethers.JsonRpcProvider(
        "http://127.0.0.1:8545"
      );

      /* ===== Student ID ===== */
      const idContract = new ethers.Contract(
        CAMPUS_ID_ADDRESS,
        campusIdentityABI,
        provider
      );

      const idLogs = await idContract.queryFilter(
        idContract.filters.Transfer(ethers.ZeroAddress, wallet)
      );

      if (idLogs.length) {
        const ev = idLogs[0] as EventLog;
        const uri = await idContract.tokenURI(ev.args?.tokenId);
        const res = await fetch(
          uri.replace("ipfs://", "https://ipfs.io/ipfs/")
        );
        setStudent(await res.json());
      }

      /* ===== Certificates ===== */
      const certContract = new ethers.Contract(
        CERTIFICATE_ADDRESS,
        certificateABI,
        provider
      );

      const logs = await certContract.queryFilter(
        certContract.filters.Transfer(ethers.ZeroAddress, wallet)
      );

      const certs: any[] = [];

      for (const log of logs) {
        const ev = log as EventLog;
        const tokenId = Number(ev.args?.tokenId);
        const uri = await certContract.tokenURI(tokenId);
        const meta = await fetch(
          uri.replace("ipfs://", "https://ipfs.io/ipfs/")
        ).then((r) => r.json());

        const revoked = await certContract.isRevoked(tokenId);

        certs.push({ tokenId, revoked, meta });
      }

      setCertificates(certs);
    } catch (err) {
      console.error(err);
      alert("Verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div style={page}>
        {/* Glow */}
        <div style={blobA} />
        <div style={blobB} />

        <main style={container}>
          {/* Header */}
          <div style={header}>
            <div style={iconWrap}>
              <Search size={28} />
            </div>
            <h1 style={h1}>Verify Student Credentials</h1>
            <p style={sub}>
              Public blockchain verification of identity & certificates
            </p>
          </div>

          {/* Search Card */}
          <div style={card}>
            <label style={label}>
              <Wallet size={14} /> Student Wallet Address
            </label>

            <input
              value={wallet}
              onChange={(e) => setWallet(e.target.value)}
              placeholder="0xAbC...123"
              style={input}
            />

            <button
              onClick={verify}
              disabled={loading || !ethers.isAddress(wallet)}
              style={button}
            >
              <Wallet size={16} />
              {loading ? "Verifying..." : "Verify Wallet"}
            </button>
          </div>

          {/* Student Identity */}
          {student && (
            <div style={{ ...card, marginTop: 32 }}>
              <h2 style={h2}>🪪 Student Identity</h2>

              <div style={infoBox}>
                <Info label="Name" value={student.name} />
                <Info label="Roll No" value={student.rollNo} />
                <Info label="Department" value={student.department} />
                <Info label="College" value={student.college} />
              </div>

              <span style={verifiedBadge}>
                <BadgeCheck size={14} />
                Verified Student
              </span>
            </div>
          )}

          {/* Certificates */}
          <section style={{ marginTop: 40 }}>
            <h2 style={h2Row}>
              <GraduationCap size={20} />
              Certificates
            </h2>

            {certificates.length === 0 && (
              <p style={{ color: "#9ca3af" }}>
                No certificates found for this wallet.
              </p>
            )}

            <div style={grid}>
              {certificates.map((c) => (
                <div
                  key={c.tokenId}
                  style={{
                    ...certCard,
                    borderColor: c.revoked
                      ? "rgba(239,68,68,0.4)"
                      : "rgba(255,255,255,0.1)",
                    background: c.revoked
                      ? "rgba(127,29,29,0.35)"
                      : "rgba(255,255,255,0.05)",
                  }}
                >
                  <div style={certHeader}>
                    <h3 style={{ fontWeight: 700 }}>{c.meta.title}</h3>

                    {c.revoked ? (
                      <span style={revokedBadge}>
                        <XCircle size={14} />
                        Revoked
                      </span>
                    ) : (
                      <span style={activeBadge}>
                        <BadgeCheck size={14} />
                        Verified
                      </span>
                    )}
                  </div>

                  <div style={meta}>
                    <p><b>Event:</b> {c.meta.event}</p>
                    <p><b>Organizer:</b> {c.meta.organizer}</p>
                    <p><b>Type:</b> {c.meta.type}</p>
                  </div>

                  <div style={tokenId}>Token ID: #{c.tokenId}</div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </>
  );
}

/* ================= UI HELPERS ================= */

const Info = ({ label, value }: any) => (
  <div>
    <b style={{ color: "#fff" }}>{label}:</b>{" "}
    <span style={{ color: "#d1d5db" }}>{value}</span>
  </div>
);

/* ================= STYLES ================= */

const page = {
  minHeight: "100vh",
  background: "#000",
  position: "relative" as const,
};

const container = {
  maxWidth: 900,
  margin: "0 auto",
  padding: "6rem 1.5rem",
};

const blobA = {
  position: "fixed" as const,
  top: "25%",
  left: "25%",
  width: 480,
  height: 480,
  background: "rgba(34,211,238,0.25)",
  filter: "blur(100px)",
  borderRadius: "50%",
};

const blobB = {
  position: "fixed" as const,
  bottom: "20%",
  right: "30%",
  width: 480,
  height: 480,
  background: "rgba(20,184,166,0.25)",
  filter: "blur(100px)",
  borderRadius: "50%",
};

const header = {
  textAlign: "center" as const,
  marginBottom: 40,
};

const iconWrap = {
  margin: "0 auto 16px",
  width: 64,
  height: 64,
  borderRadius: 16,
  background: "linear-gradient(to right,#22d3ee,#14b8a6)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#fff",
};

const h1 = { fontSize: "2.25rem", fontWeight: 900, color: "#fff" };
const sub = { color: "#9ca3af" };

const card = {
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(16px)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "1.5rem",
  padding: "2rem",
};

const label = {
  display: "flex",
  gap: 6,
  alignItems: "center",
  color: "#d1d5db",
  fontSize: 14,
  marginBottom: 6,
};

const input = {
  width: "100%",
  padding: "0.75rem 1rem",
  borderRadius: "0.75rem",
  background: "rgba(0,0,0,0.4)",
  border: "1px solid rgba(255,255,255,0.15)",
  color: "#fff",
  marginBottom: 16,
};

const button = {
  width: "100%",
  padding: "0.75rem",
  borderRadius: "0.75rem",
  background: "linear-gradient(to right,#22d3ee,#14b8a6)",
  border: "none",
  color: "#fff",
  fontWeight: 700,
  display: "flex",
  justifyContent: "center",
  gap: 8,
  cursor: "pointer",
};

const h2 = { fontSize: "1.4rem", fontWeight: 800, color: "#fff", marginBottom: 12 };

const infoBox = {
  color: "#d1d5db",
  lineHeight: 1.6,
  marginBottom: 16,
};

const verifiedBadge = {
  display: "inline-flex",
  gap: 6,
  alignItems: "center",
  padding: "0.4rem 0.75rem",
  borderRadius: 999,
  background: "rgba(16,185,129,0.2)",
  color: "#34d399",
  fontSize: 12,
  fontWeight: 600,
};

const h2Row = {
  display: "flex",
  gap: 8,
  alignItems: "center",
  fontSize: "1.6rem",
  fontWeight: 900,
  color: "#fff",
  marginBottom: 20,
};

const grid = {
  display: "grid",
  gap: 20,
};

const certCard = {
  border: "2px solid",
  borderRadius: "1.25rem",
  padding: "1.5rem",
};

const certHeader = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 10,
};

const activeBadge = {
  display: "flex",
  gap: 4,
  alignItems: "center",
  color: "#34d399",
  fontSize: 13,
  fontWeight: 600,
};

const revokedBadge = {
  display: "flex",
  gap: 4,
  alignItems: "center",
  color: "#f87171",
  fontSize: 13,
  fontWeight: 600,
};

const meta = {
  color: "#d1d5db",
  fontSize: 14,
  lineHeight: 1.5,
};

const tokenId = {
  marginTop: 8,
  fontSize: 12,
  color: "#9ca3af",
  fontFamily: "monospace",
};
