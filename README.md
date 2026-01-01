# Campus_chain

# 🎓 Decentralized Campus Credential Platform

**Proof of achievement, not claims of achievement.**

A blockchain-based platform that enables universities and campus clubs to issue **verifiable, revocable, and tamper-proof student identities and certificates**, eliminating fraud and manual verification.

---

## 🚀 Overview

Today, student identities and certificates are shared as PDFs and emails — systems built on trust, not verification.  
This leads to certificate forgery, unverifiable claims, and time-consuming manual verification for recruiters and institutions.

This project solves that problem by moving **campus credentials on-chain**.

---

## ✨ Key Features

### 🪪 Soulbound Student Identity
- Universities issue **non-transferable (soulbound) student IDs**
- IDs are permanently linked to a student’s wallet
- Enforced by smart contracts (cannot be transferred or forged)

### 🎓 Decentralized Certificate Issuance
- Campus clubs act as **authorized certificate issuers**
- Certificates are minted as NFTs
- Metadata stored on **IPFS (Pinata)**

### 🔍 Public Verification
- Anyone can verify student identity and certificates
- Requires **only a wallet address**
- No MetaMask or login required

### ❌ Transparent Revocation
- Admins or organizers can revoke certificates
- Revoked certificates remain visible but marked invalid
- Full on-chain audit trail

### 🧑‍🎓 Student Dashboard
- Wallet-based access (no usernames/passwords)
- Automatically displays student ID and certificates
- Always reflects on-chain truth

---

## 🧠 How It Works

1. **Admin (University)**  
   - Issues soulbound student IDs  
   - Authorizes campus clubs as organizers  

2. **Organizer (Club / Event Team)**  
   - Issues certificates to students  
   - Stored on IPFS, ownership on blockchain  

3. **Student**  
   - Connects wallet to view credentials  
   - No manual uploads required  

4. **Public / Recruiter**  
   - Verifies credentials via wallet address  
   - Instant, trustless verification  

---

## 🏗️ Architecture






Frontend (Next.js)
|
|-- ethers.js
|
Ethereum Smart Contracts (Sepolia)
|
|-- Soulbound Student ID (ERC721)
|-- Certificate System (ERC721)
|
IPFS (Pinata)




