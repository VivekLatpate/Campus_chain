"use client";

import { useState } from "react";
import { ethers } from "ethers";
import Navbar from "@/components/Navbar";
import { getSigner } from "@/lib/ethers";
import certificateABI from "@/lib/contracts/certificateABI";
import { CERTIFICATE_ADDRESS } from "@/lib/contracts/addresses";
import {
  Award,
  Loader2,
  Upload,
  Trophy,
  GraduationCap,
  User,
  Calendar,
  Tag,
  Image as ImageIcon,
} from "lucide-react";

export default function OrganizerPage() {
  const [form, setForm] = useState({
    title: "",
    event: "",
    type: "",
    student: "",
    prize: "",
  });

  const [certificatePhoto, setCertificatePhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: any) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCertificatePhoto(file);
    const reader = new FileReader();
    reader.onload = () => setPhotoPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const issueCertificate = async () => {
    try {
      if (!certificatePhoto) return alert("Upload certificate image");

      setLoading(true);

      const photoFD = new FormData();
      photoFD.append("photo", certificatePhoto);

      const photoRes = await fetch("/api/upload-certificate-photo", {
        method: "POST",
        body: photoFD,
      });

      const { photoURI } = await photoRes.json();

      const metaRes = await fetch("/api/upload-certificate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          photo: photoURI,
          issuedAt: new Date().toISOString(),
        }),
      });

      const { metadataURI } = await metaRes.json();

      const signer = await getSigner();
      const contract = new ethers.Contract(
        CERTIFICATE_ADDRESS,
        certificateABI,
        signer
      );

      const tx = await contract.issueCertificate(
        form.student,
        metadataURI
      );
      await tx.wait();

      alert("✅ Certificate issued successfully");
      setForm({ title: "", event: "", type: "", student: "", prize: "" });
      setCertificatePhoto(null);
      setPhotoPreview(null);
    } catch (e) {
      console.error(e);
      alert("❌ Issuance failed. Check organizer permissions.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div style={page}>
        {/* Glowing background */}
        <div style={blobA} />
        <div style={blobB} />

        <main style={center}>
          <div style={card}>
            {/* Header */}
            <div style={header}>
              <div style={iconWrap}>
                <Trophy size={28} color="#fff" />
              </div>
              <div>
                <h1 style={h1}>Issue Certificate</h1>
                <p style={sub}>
                  Award blockchain-verified achievements
                </p>
              </div>
            </div>

            {/* Inputs */}
            <Field
              icon={<User size={16} />}
              label="Student Wallet"
              name="student"
              value={form.student}
              onChange={handleChange}
              placeholder="0xAbC...123"
            />

            <Field
              icon={<GraduationCap size={16} />}
              label="Certificate Title"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Winner – Hackathon 2026"
            />

            <Field
              icon={<Calendar size={16} />}
              label="Event"
              name="event"
              value={form.event}
              onChange={handleChange}
              placeholder="Annual Tech Fest"
            />

            <SelectField
              icon={<Tag size={16} />}
              label="Certificate Type"
              name="type"
              value={form.type}
              onChange={handleChange}
            />

            <Field
              icon={<Trophy size={16} />}
              label="Prize (optional)"
              name="prize"
              value={form.prize}
              onChange={handleChange}
              placeholder="₹10,000 Cash Prize"
            />

            {/* Upload */}
            <div style={{ marginBottom: 20 }}>
              <label style={labelStyle}>
                <ImageIcon size={16} /> Certificate Image *
              </label>

              <label style={uploadBox}>
                <Upload />
                <span>
                  {certificatePhoto
                    ? certificatePhoto.name
                    : "Click to upload image"}
                </span>
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={handlePhotoChange}
                />
              </label>

              {photoPreview && (
                <img src={photoPreview} style={preview} />
              )}
            </div>

            {/* Button */}
            <button
              onClick={issueCertificate}
              disabled={loading}
              style={button}
            >
              {loading ? (
                <>
                  <Loader2 className="spin" /> Issuing…
                </>
              ) : (
                <>
                  <Award size={18} /> Issue Certificate
                </>
              )}
            </button>
          </div>
        </main>

        <style>{`
          .spin { animation: spin 1s linear infinite; }
          @keyframes spin { to { transform: rotate(360deg); } }
        `}</style>
      </div>
    </>
  );
}

/* ================= REUSABLE ================= */

const Field = ({ icon, label, ...props }: any) => (
  <div style={{ marginBottom: 18 }}>
    <label style={labelStyle}>
      {icon} {label}
    </label>
    <input {...props} style={input} />
  </div>
);

const SelectField = ({ icon, label, ...props }: any) => (
  <div style={{ marginBottom: 18 }}>
    <label style={labelStyle}>
      {icon} {label}
    </label>
    <select {...props} style={input}>
      <option value="">Select type…</option>
      <option>Participation</option>
      <option>Winner</option>
      <option>Runner Up</option>
      <option>Excellence</option>
    </select>
  </div>
);

/* ================= STYLES ================= */

const page = {
  minHeight: "100vh",
  background: "#000",
  position: "relative" as const,
};

const center = {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "6rem 1.5rem",
};

const blobA = {
  position: "fixed" as const,
  top: "20%",
  left: "25%",
  width: 500,
  height: 500,
  background: "rgba(124,58,237,0.25)",
  filter: "blur(90px)",
  borderRadius: "50%",
};

const blobB = {
  position: "fixed" as const,
  bottom: "20%",
  right: "25%",
  width: 500,
  height: 500,
  background: "rgba(217,70,239,0.25)",
  filter: "blur(90px)",
  borderRadius: "50%",
};

const card = {
  width: "100%",
  maxWidth: 520,
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(16px)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "1.5rem",
  padding: "2.5rem",
  color: "#fff",
};

const header = {
  display: "flex",
  gap: 16,
  alignItems: "center",
  marginBottom: 32,
};

const iconWrap = {
  padding: 14,
  borderRadius: 16,
  background: "linear-gradient(to right,#7c3aed,#d946ef)",
};

const h1 = { fontSize: "1.75rem", fontWeight: 900 };
const sub = { color: "#9ca3af" };

const labelStyle = {
  display: "flex",
  gap: 8,
  alignItems: "center",
  fontSize: 14,
  color: "#d1d5db",
  marginBottom: 6,
};

const input = {
  width: "100%",
  padding: "0.75rem 1rem",
  borderRadius: "0.75rem",
  background: "rgba(0,0,0,0.4)",
  border: "1px solid rgba(255,255,255,0.15)",
  color: "#fff",
};

const uploadBox = {
  border: "2px dashed rgba(255,255,255,0.2)",
  borderRadius: "1rem",
  padding: "1.25rem",
  display: "flex",
  gap: 10,
  alignItems: "center",
  cursor: "pointer",
  color: "#9ca3af",
};

const preview = {
  width: "100%",
  marginTop: 12,
  borderRadius: "1rem",
};

const button = {
  width: "100%",
  padding: "0.9rem",
  borderRadius: "1rem",
  fontWeight: 700,
  background: "linear-gradient(to right,#7c3aed,#d946ef)",
  border: "none",
  color: "#fff",
  display: "flex",
  justifyContent: "center",
  gap: 8,
  cursor: "pointer",
};
