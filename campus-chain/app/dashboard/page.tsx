"use client";

import { useEffect, useState } from "react";
import { ethers, EventLog } from "ethers";
import Navbar from "@/components/Navbar";
import { getSigner } from "@/lib/ethers";

import campusIdentityABI from "@/lib/contracts/campusIdentityABI";
import certificateABI from "@/lib/contracts/certificateABI";
import {
  CAMPUS_ID_ADDRESS,
  CERTIFICATE_ADDRESS,
} from "@/lib/contracts/addresses";

import {
  ShieldCheck,
  Award,
  Calendar,
  User,
  Trophy,
  CheckCircle2,
  XCircle,
  Tag,
} from "lucide-react";

type StudentMetadata = {
  name: string;
  rollNo: string;
  department: string;
  college: string;
  photo?: string;
};

type Certificate = {
  tokenId: number;
  revoked: boolean;
  meta: any;
  photo?: string;
};

export default function DashboardPage() {
  const [wallet, setWallet] = useState("");
  const [student, setStudent] = useState<StudentMetadata | null>(null);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setRefreshing(true);
      setStudent(null);
      setCertificates([]);

      const signer = await getSigner();
      const addr = await signer.getAddress();
      setWallet(addr);

      /* ===== STUDENT ID ===== */
      const idContract = new ethers.Contract(
        CAMPUS_ID_ADDRESS,
        campusIdentityABI,
        signer
      );

      const idLogs = await idContract.queryFilter(
        idContract.filters.Transfer(ethers.ZeroAddress, addr)
      );

      if (idLogs.length) {
        const ev = idLogs[0] as EventLog;
        const uri = await idContract.tokenURI(ev.args?.tokenId);
        const res = await fetch(uri.replace("ipfs://", "https://ipfs.io/ipfs/"));
        setStudent(await res.json());
      }

      /* ===== CERTIFICATES ===== */
      const certContract = new ethers.Contract(
        CERTIFICATE_ADDRESS,
        certificateABI,
        signer
      );

      const certLogs = await certContract.queryFilter(
        certContract.filters.Transfer(ethers.ZeroAddress, addr)
      );

      const certs: Certificate[] = [];

      for (const log of certLogs) {
        const ev = log as EventLog;
        const tokenId = Number(ev.args?.tokenId);

        const uri = await certContract.tokenURI(tokenId);
        const meta = await fetch(
          uri.replace("ipfs://", "https://ipfs.io/ipfs/")
        ).then((r) => r.json());

        const revoked = await certContract.isRevoked(tokenId);

        certs.push({
          tokenId,
          revoked,
          meta,
          photo: meta.photo,
        });
      }

      setCertificates(certs);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  /* ================= INITIAL LOADING ================= */
  if (loading) {
    return (
      <>
        <Navbar />
        <div style={pageStyle}>
          <div style={centerStyle}>
            <div className="spinner" />
            <p style={{ color: "#9ca3af" }}>Loading dashboard…</p>
          </div>
        </div>
      </>
    );
  }

  /* ================= NO STUDENT ================= */
  if (!student) {
    return (
      <>
        <Navbar />
        <div style={pageStyle}>
          <div style={glassCard}>
            <XCircle size={64} color="#f87171" />
            <h2 style={h2}>No Student ID Found</h2>
            <p style={{ color: "#9ca3af" }}>
              Please register as a student first.
            </p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div style={pageStyle}>
        {/* Background blobs */}
        <div style={blob1} />
        <div style={blob2} />

        {/* Refresh overlay */}
        {refreshing && (
          <div style={overlay}>
            <div style={{ textAlign: "center" }}>
              <div className="spinner" />
              <p style={{ marginTop: 12, color: "#9ca3af" }}>
                Syncing wallet data…
              </p>
            </div>
          </div>
        )}

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "6rem 1.5rem" }}>
          {/* ================= STUDENT CARD ================= */}
          <div style={{ ...glassCard, marginBottom: "3rem" }}>
            <div style={cardHeader}>
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <img
                  src={student.photo?.replace(
                    "ipfs://",
                    "https://ipfs.io/ipfs/"
                  )}
                  style={avatar}
                />
                <div>
                  <h1 style={h1}>{student.name}</h1>
                  <p style={{ opacity: 0.9 }}>Roll No: {student.rollNo}</p>
                </div>
              </div>
              <ShieldCheck />
            </div>

            <div style={grid2}>
              <Info label="Department" value={student.department} />
              <Info label="College" value={student.college} />
              <Info
                label="Wallet"
                value={`${wallet.slice(0, 8)}...${wallet.slice(-6)}`}
                mono
              />
              <Info label="Status" value="Verified Student" success />
            </div>
          </div>

          {/* ================= CERTIFICATES ================= */}
          <h2 style={h2}>My Certificates</h2>
          <p style={{ color: "#9ca3af", marginBottom: 20 }}>
            {certificates.length} certificate(s)
          </p>

          <div style={grid3}>
            {certificates.map((c) => (
              <div
                key={c.tokenId}
                style={{
                  ...glassCard,
                  borderColor: c.revoked
                    ? "rgba(239,68,68,0.4)"
                    : "rgba(255,255,255,0.1)",
                }}
              >
                {c.photo && (
                  <div style={certImageWrapper}>
                    <img
                      src={c.photo.replace(
                        "ipfs://",
                        "https://ipfs.io/ipfs/"
                      )}
                      style={certImg}
                    />
                    <div
                      style={{
                        position: "absolute",
                        top: 10,
                        right: 10,
                        padding: "4px 10px",
                        borderRadius: 999,
                        fontSize: 12,
                        fontWeight: 700,
                        background: c.revoked
                          ? "rgba(127,29,29,0.9)"
                          : "rgba(16,185,129,0.9)",
                        color: "#fff",
                      }}
                    >
                      {c.revoked ? "REVOKED" : "VERIFIED"}
                    </div>
                  </div>
                )}

                <h3 style={{ fontWeight: 700 }}>{c.meta.title}</h3>

                <Meta icon={<Calendar size={14} />} text={c.meta.event} />
                {c.meta.organizer && (
                  <Meta icon={<User size={14} />} text={c.meta.organizer} />
                )}
                {c.meta.type && (
                  <Meta icon={<Tag size={14} />} text={c.meta.type} />
                )}
                {c.meta.prize && (
                  <Meta
                    icon={<Trophy size={14} />}
                    text={c.meta.prize}
                    highlight
                  />
                )}

                <div style={footerRow}>
                  <span style={mono}>#{c.tokenId}</span>
                  {c.revoked ? (
                    <XCircle size={18} color="#f87171" />
                  ) : (
                    <CheckCircle2 size={18} color="#34d399" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          .spinner {
            width:48px;
            height:48px;
            border:4px solid #22d3ee;
            border-top-color:transparent;
            border-radius:50%;
            animation:spin 1s linear infinite;
          }
          @keyframes spin { to { transform: rotate(360deg); } }
        `}</style>
      </div>
    </>
  );
}

/* ================= COMPONENTS ================= */

const Info = ({ label, value, mono, success }: any) => (
  <div style={infoBox}>
    <span style={{ color: "#9ca3af" }}>{label}</span>
    <span
      style={{
        fontWeight: 700,
        color: success ? "#34d399" : "#fff",
        fontFamily: mono ? "monospace" : "inherit",
      }}
    >
      {value}
    </span>
  </div>
);

const Meta = ({ icon, text, highlight }: any) => (
  <div style={{ display: "flex", gap: 8, color: highlight ? "#34d399" : "#9ca3af" }}>
    {icon}
    <span>{text}</span>
  </div>
);

/* ================= STYLES ================= */

const pageStyle = {
  minHeight: "100vh",
  background: "#000",
  position: "relative" as const,
};

const overlay = {
  position: "fixed" as const,
  inset: 0,
  background: "rgba(0,0,0,0.55)",
  backdropFilter: "blur(6px)",
  zIndex: 50,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const blob1 = {
  position: "fixed" as const,
  top: "20%",
  left: "25%",
  width: 500,
  height: 500,
  background: "rgba(124,58,237,0.25)",
  filter: "blur(90px)",
  borderRadius: "50%",
};

const blob2 = {
  position: "fixed" as const,
  bottom: "20%",
  right: "25%",
  width: 500,
  height: 500,
  background: "rgba(217,70,239,0.25)",
  filter: "blur(90px)",
  borderRadius: "50%",
};

const glassCard = {
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(16px)",
  border: "2px solid",
  borderRadius: "1.5rem",
  padding: "2rem",
  color: "#fff",
};

const cardHeader = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "2rem",
};

const avatar = {
  width: 96,
  height: 96,
  borderRadius: "50%",
  objectFit: "cover" as const,
  border: "4px solid #fff",
};

const grid2 = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
  gap: 16,
};

const grid3 = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
  gap: 24,
};

const infoBox = {
  padding: "1rem",
  borderRadius: "0.75rem",
  background: "rgba(0,0,0,0.4)",
  display: "flex",
  justifyContent: "space-between",
};

const certImageWrapper = {
  position: "relative" as const,
  width: "100%",
  minHeight: 220,
  borderRadius: "1rem",
  overflow: "hidden",
  marginBottom: 14,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "rgba(0,0,0,0.2)",
};

const certImg = {
  width: "100%",
  height: "auto",
  maxHeight: "400px",
  objectFit: "contain" as const,
  display: "block",
};

const footerRow = {
  display: "flex",
  justifyContent: "space-between",
  marginTop: 12,
};

const h1 = { fontSize: "2rem", fontWeight: 900 };
const h2 = { fontSize: "1.75rem", fontWeight: 800 };
const mono = { fontFamily: "monospace", fontSize: 12 };
const centerStyle = { textAlign: "center" as const };
  

