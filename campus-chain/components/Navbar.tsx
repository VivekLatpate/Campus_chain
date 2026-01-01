"use client";

import Link from "next/link";
import { Shield, LayoutDashboard, UserCog, BadgeCheck, CalendarCheck, AlertTriangle } from "lucide-react";
import WalletConnect from "./WalletConnect";

export default function Navbar() {
  return (
    <nav style={{ 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      right: 0, 
      zIndex: 50, 
      background: 'rgba(0,0,0,0.6)', 
      backdropFilter: 'blur(24px)',
      borderBottom: '1px solid rgba(255,255,255,0.1)'
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '96px' }}>
          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none' }}>
            <div style={{ position: 'relative' }}>
              <div style={{ 
                position: 'absolute', 
                inset: 0, 
                background: 'linear-gradient(to right, #7c3aed, #d946ef)', 
                borderRadius: '1rem',
                filter: 'blur(12px)',
                opacity: 0.5
              }}></div>
              <div style={{ 
                position: 'relative', 
                background: 'linear-gradient(to right, #7c3aed, #d946ef)', 
                padding: '0.75rem', 
                borderRadius: '1rem'
              }}>
                <Shield style={{ width: '1.75rem', height: '1.75rem', color: '#fff' }} />
              </div>
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '1.5rem', fontWeight: 900, color: '#fff', letterSpacing: '-0.025em' }}>CampusChain</span>
              <span style={{ display: 'block', fontSize: '0.75rem', color: '#a78bfa', fontWeight: 600, letterSpacing: '0.05em' }}>WEB3 IDENTITY</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Link 
              href="/dashboard" 
              className="nav-link"
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem', 
                padding: '0.75rem 1.25rem', 
                fontSize: '1rem', 
                fontWeight: 600, 
                color: '#d1d5db',
                textDecoration: 'none',
                borderRadius: '0.75rem',
                transition: 'all 0.2s'
              }}
            >
              <LayoutDashboard style={{ width: '1.25rem', height: '1.25rem' }} />
              Dashboard
            </Link>

            <Link 
              href="/admin"
              className="nav-link" 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem', 
                padding: '0.75rem 1.25rem', 
                fontSize: '1rem', 
                fontWeight: 600, 
                color: '#d1d5db',
                textDecoration: 'none',
                borderRadius: '0.75rem',
                transition: 'all 0.2s'
              }}
            >
              <UserCog style={{ width: '1.25rem', height: '1.25rem' }} />
              Admin
            </Link>

            <Link 
              href="/organizer"
              className="nav-link" 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem', 
                padding: '0.75rem 1.25rem', 
                fontSize: '1rem', 
                fontWeight: 600, 
                color: '#d1d5db',
                textDecoration: 'none',
                borderRadius: '0.75rem',
                transition: 'all 0.2s'
              }}
            >
              <CalendarCheck style={{ width: '1.25rem', height: '1.25rem' }} />
              Events
            </Link>

            <Link 
              href="/verify"
              className="nav-link" 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem', 
                padding: '0.75rem 1.25rem', 
                fontSize: '1rem', 
                fontWeight: 600, 
                color: '#d1d5db',
                textDecoration: 'none',
                borderRadius: '0.75rem',
                transition: 'all 0.2s'
              }}
            >
              <BadgeCheck style={{ width: '1.25rem', height: '1.25rem' }} />
              Verify
            </Link>

            <Link 
              href="/organizer/revoke"
              className="nav-link-danger" 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem', 
                padding: '0.75rem 1.25rem', 
                fontSize: '1rem', 
                fontWeight: 600, 
                color: '#f87171',
                textDecoration: 'none',
                borderRadius: '0.75rem',
                transition: 'all 0.2s'
              }}
            >
              <AlertTriangle style={{ width: '1.25rem', height: '1.25rem' }} />
              Revoke
            </Link>

            <div style={{ width: '1px', height: '2rem', background: 'rgba(255,255,255,0.1)', margin: '0 0.5rem' }}></div>

            {/* Wallet Connect */}
            <WalletConnect />
          </div>
        </div>
      </div>

      <style jsx global>{`
        .nav-link:hover {
          background: rgba(255, 255, 255, 0.05) !important;
          color: #fff !important;
        }
        
        .nav-link-danger:hover {
          background: rgba(239, 68, 68, 0.1) !important;
          color: #fca5a5 !important;
        }
      `}</style>
    </nav>
  );
}