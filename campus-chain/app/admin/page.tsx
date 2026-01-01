"use client";

import { useState } from "react";
import { ethers } from "ethers";
import Navbar from "@/components/Navbar";
import { getSigner } from "@/lib/ethers";
import campusIdentityABI from "@/lib/contracts/campusIdentityABI";
import { CAMPUS_ID_ADDRESS } from "@/lib/contracts/addresses";
import { Wallet, Upload, Loader2, Shield } from "lucide-react";

export default function AdminPage() {
  const [form, setForm] = useState({
    name: "",
    rollNo: "",
    department: "",
    college: "",
    student: "",
  });

  const [photo, setPhoto] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const autofillWallet = async () => {
    try {
      const signer = await getSigner();
      if (!signer) return;
      const addr = await signer.getAddress();
      setForm((prev) => ({ ...prev, student: addr }));
    } catch {
      alert("Connect wallet first");
    }
  };

  const issueStudentId = async () => {
    if (!photo) {
      alert("Please upload student photo");
      return;
    }

    try {
      setLoading(true);

      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      fd.append("photo", photo);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: fd,
      });

      const { metadataURI } = await res.json();

      const signer = await getSigner();
      const contract = new ethers.Contract(
        CAMPUS_ID_ADDRESS,
        campusIdentityABI,
        signer
      );

      const tx = await contract.issueId(form.student, metadataURI, {
        gasLimit: 500_000,
      });

      await tx.wait();
      alert("🎉 Student ID issued successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to issue Student ID");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ minHeight: "100vh", background: "#000", color: "#fff" }}>
        {/* Animated Background */}
        <div style={{ position: "fixed", inset: 0, pointerEvents: "none" }}>
          <div style={{
            position: "absolute",
            top: "20%",
            left: "30%",
            width: 500,
            height: 500,
            background: "rgba(124,58,237,0.25)",
            borderRadius: "50%",
            filter: "blur(90px)",
            animation: "pulse 4s infinite"
          }} />
          <div style={{
            position: "absolute",
            bottom: "20%",
            right: "30%",
            width: 500,
            height: 500,
            background: "rgba(217,70,239,0.25)",
            borderRadius: "50%",
            filter: "blur(90px)",
            animation: "pulse 4s infinite 1s"
          }} />
        </div>

        {/* Admin Card */}
        <main style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "6rem 1.5rem"
        }}>
          <div style={{
            width: "100%",
            maxWidth: 560,
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "1.5rem",
            padding: "2.5rem"
          }}>
            {/* Header */}
            <div style={{ marginBottom: "2rem" }}>
              <h1 style={{
                fontSize: "2rem",
                fontWeight: 900,
                display: "flex",
                alignItems: "center",
                gap: "0.75rem"
              }}>
                <Shield />
                Issue Student ID
              </h1>
              <p style={{ color: "#9ca3af", marginTop: "0.5rem" }}>
                Admin-only blockchain identity minting
              </p>
            </div>

            {/* Inputs */}
            {[
              { name: "name", label: "Student Name" },
              { name: "rollNo", label: "Roll Number" },
              { name: "department", label: "Department" },
              { name: "college", label: "College" },
            ].map((f) => (
              <div key={f.name} style={{ marginBottom: "1.25rem" }}>
                <label style={{ fontSize: 14, color: "#d1d5db" }}>
                  {f.label}
                </label>
                <input
                  name={f.name}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    marginTop: 6,
                    padding: "0.75rem 1rem",
                    borderRadius: "0.75rem",
                    background: "rgba(0,0,0,0.4)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    color: "#fff"
                  }}
                />
              </div>
            ))}

            {/* Wallet */}
            <div style={{ marginBottom: "1.25rem" }}>
              <label style={{ fontSize: 14, color: "#d1d5db" }}>
                Student Wallet
              </label>
              <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                <input
                  name="student"
                  value={form.student}
                  onChange={handleChange}
                  style={{
                    flex: 1,
                    padding: "0.75rem 1rem",
                    borderRadius: "0.75rem",
                    background: "rgba(0,0,0,0.4)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    color: "#fff"
                  }}
                />
                <button
                  onClick={autofillWallet}
                  style={{
                    padding: "0.75rem 1rem",
                    borderRadius: "0.75rem",
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    color: "#c4b5fd",
                    cursor: "pointer"
                  }}
                >
                  <Wallet size={16} />
                </button>
              </div>
            </div>

            {/* Upload */}
            <label style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
              padding: "1.5rem",
              borderRadius: "1rem",
              border: "2px dashed rgba(255,255,255,0.2)",
              cursor: "pointer",
              marginBottom: "1.5rem"
            }}>
              <Upload />
              Upload Student Photo
              <input
                type="file"
                hidden
                onChange={(e) => setPhoto(e.target.files?.[0] || null)}
              />
            </label>

            {/* Button */}
            <button
              onClick={issueStudentId}
              disabled={loading}
              style={{
                width: "100%",
                padding: "0.9rem",
                borderRadius: "1rem",
                fontWeight: 700,
                background: "linear-gradient(to right,#7c3aed,#d946ef)",
                border: "none",
                color: "#fff",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8
              }}
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" />
                  Issuing...
                </>
              ) : (
                "Issue Student ID"
              )}
            </button>
          </div>
        </main>

        <style>{`
          @keyframes pulse {
            0%,100% { opacity: 1 }
            50% { opacity: 0.5 }
          }
        `}</style>
      </div>
    </>
  );
}
