import { ArrowRight, Shield, CheckCircle, Zap, Globe, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', background: '#000', color: '#fff' }}>
      {/* Animated Background */}
      <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <div style={{ 
          position: 'absolute', 
          top: 0, 
          left: '25%', 
          width: '600px', 
          height: '600px', 
          background: 'rgba(124, 58, 237, 0.3)', 
          borderRadius: '50%', 
          filter: 'blur(80px)',
          animation: 'pulse 4s infinite'
        }}></div>
        <div style={{ 
          position: 'absolute', 
          bottom: '25%', 
          right: '25%', 
          width: '600px', 
          height: '600px', 
          background: 'rgba(217, 70, 239, 0.3)', 
          borderRadius: '50%', 
          filter: 'blur(80px)',
          animation: 'pulse 4s infinite 1s'
        }}></div>
        <div style={{ 
          position: 'absolute', 
          top: '50%', 
          left: '50%', 
          transform: 'translate(-50%, -50%)',
          width: '500px', 
          height: '500px', 
          background: 'rgba(168, 85, 247, 0.2)', 
          borderRadius: '50%', 
          filter: 'blur(80px)',
          animation: 'pulse 4s infinite 2s'
        }}></div>
      </div>

      {/* Hero Section */}
      <section style={{ position: 'relative', paddingTop: '10rem', paddingBottom: '8rem', padding: '10rem 2rem 8rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          {/* Badge */}
          <div style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '0.5rem', 
            padding: '0.625rem 1.25rem', 
            borderRadius: '9999px', 
            background: 'rgba(124, 58, 237, 0.1)', 
            border: '1px solid rgba(124, 58, 237, 0.2)',
            backdropFilter: 'blur(12px)',
            marginBottom: '2.5rem'
          }}>
            <Sparkles style={{ width: '1rem', height: '1rem', color: '#a78bfa' }} />
            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#c4b5fd' }}>Next-Gen Campus Identity System</span>
          </div>

          {/* Hero Content */}
          <div style={{ maxWidth: '1280px', marginBottom: '5rem' }}>
            <h1 style={{ fontSize: '5rem', fontWeight: 900, marginBottom: '2.5rem', lineHeight: 1.1 }}>
              <span style={{ color: '#fff' }}>Blockchain-Powered</span>
              <br />
              <span style={{ 
                background: 'linear-gradient(to right, #a78bfa, #e879f9, #a855f7)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                Student Identity
              </span>
            </h1>

            <p style={{ fontSize: '1.5rem', color: '#9ca3af', maxWidth: '768px', marginBottom: '3.5rem', lineHeight: 1.6 }}>
              Issue verifiable credentials, validate academic achievements, and build trust with{" "}
              <span style={{ color: '#fff', fontWeight: 600 }}>soulbound tokens</span> secured on the blockchain.
            </p>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <a
                href="/dashboard"
                style={{ 
                  position: 'relative',
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: '0.75rem', 
                  padding: '1.25rem 2.5rem', 
                  fontSize: '1.125rem', 
                  fontWeight: 700, 
                  color: '#fff',
                  background: 'linear-gradient(to right, #7c3aed, #d946ef)',
                  borderRadius: '1rem',
                  textDecoration: 'none',
                  transition: 'transform 0.2s'
                }}
              >
                <span>Launch Dashboard</span>
                <ArrowRight style={{ width: '1.25rem', height: '1.25rem' }} />
              </a>

              <a
                href="/verify"
                style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: '0.75rem', 
                  padding: '1.25rem 2.5rem', 
                  fontSize: '1.125rem', 
                  fontWeight: 600, 
                  color: '#fff',
                  background: 'rgba(255,255,255,0.05)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '1rem',
                  textDecoration: 'none',
                  transition: 'all 0.2s'
                }}
              >
                <CheckCircle style={{ width: '1.25rem', height: '1.25rem' }} />
                Verify Certificate
              </a>
            </div>
          </div>

          {/* Feature Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', marginBottom: '6rem' }}>
            {/* Feature 1 */}
            <div style={{ position: 'relative' }}>
              <div style={{ 
                position: 'absolute', 
                inset: 0, 
                background: 'linear-gradient(to right, #7c3aed, #a855f7)', 
                borderRadius: '1.5rem',
                filter: 'blur(32px)',
                opacity: 0.2
              }}></div>
              <div style={{ 
                position: 'relative', 
                background: 'rgba(255,255,255,0.05)', 
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '1.5rem',
                padding: '2.5rem',
                height: '100%'
              }}>
                <div style={{ 
                  display: 'inline-flex', 
                  padding: '1.25rem', 
                  borderRadius: '1rem', 
                  background: 'linear-gradient(to right, #7c3aed, #a855f7)',
                  marginBottom: '2rem'
                }}>
                  <Shield style={{ width: '2rem', height: '2rem', color: '#fff' }} />
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', marginBottom: '1rem' }}>Immutable & Secure</h3>
                <p style={{ color: '#9ca3af', fontSize: '1.125rem', lineHeight: 1.6 }}>
                  Credentials are permanently stored on-chain with cryptographic verification, ensuring tamper-proof authenticity and trust.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div style={{ position: 'relative' }}>
              <div style={{ 
                position: 'absolute', 
                inset: 0, 
                background: 'linear-gradient(to right, #d946ef, #ec4899)', 
                borderRadius: '1.5rem',
                filter: 'blur(32px)',
                opacity: 0.2
              }}></div>
              <div style={{ 
                position: 'relative', 
                background: 'rgba(255,255,255,0.05)', 
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '1.5rem',
                padding: '2.5rem',
                height: '100%'
              }}>
                <div style={{ 
                  display: 'inline-flex', 
                  padding: '1.25rem', 
                  borderRadius: '1rem', 
                  background: 'linear-gradient(to right, #d946ef, #ec4899)',
                  marginBottom: '2rem'
                }}>
                  <Globe style={{ width: '2rem', height: '2rem', color: '#fff' }} />
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', marginBottom: '1rem' }}>Fully Decentralized</h3>
                <p style={{ color: '#9ca3af', fontSize: '1.125rem', lineHeight: 1.6 }}>
                  No central authority controls your identity. Access your credentials anywhere on the distributed blockchain network.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div style={{ position: 'relative' }}>
              <div style={{ 
                position: 'absolute', 
                inset: 0, 
                background: 'linear-gradient(to right, #a855f7, #6366f1)', 
                borderRadius: '1.5rem',
                filter: 'blur(32px)',
                opacity: 0.2
              }}></div>
              <div style={{ 
                position: 'relative', 
                background: 'rgba(255,255,255,0.05)', 
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '1.5rem',
                padding: '2.5rem',
                height: '100%'
              }}>
                <div style={{ 
                  display: 'inline-flex', 
                  padding: '1.25rem', 
                  borderRadius: '1rem', 
                  background: 'linear-gradient(to right, #a855f7, #6366f1)',
                  marginBottom: '2rem'
                }}>
                  <Zap style={{ width: '2rem', height: '2rem', color: '#fff' }} />
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', marginBottom: '1rem' }}>Instant Validation</h3>
                <p style={{ color: '#9ca3af', fontSize: '1.125rem', lineHeight: 1.6 }}>
                  Real-time certificate verification with cryptographic proof happens in seconds, eliminating weeks of manual checks.
                </p>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
            {/* Stat 1 */}
            <div style={{ position: 'relative' }}>
              <div style={{ 
                position: 'absolute', 
                inset: 0, 
                background: 'linear-gradient(to right, #7c3aed, #a855f7)', 
                borderRadius: '1.5rem',
                filter: 'blur(48px)',
                opacity: 0.2
              }}></div>
              <div style={{ 
                position: 'relative', 
                background: 'rgba(255,255,255,0.05)', 
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '1.5rem',
                padding: '2.5rem'
              }}>
                <div style={{ 
                  fontSize: '4rem', 
                  fontWeight: 900, 
                  background: 'linear-gradient(to right, #a78bfa, #a855f7)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  marginBottom: '1.25rem'
                }}>
                  12,500+
                </div>
                <div style={{ color: '#d1d5db', fontWeight: 600, fontSize: '1.25rem', marginBottom: '1.25rem' }}>Student IDs Issued</div>
                <div style={{ height: '0.5rem', width: '6rem', background: 'linear-gradient(to right, #7c3aed, #a855f7)', borderRadius: '9999px' }}></div>
              </div>
            </div>

            {/* Stat 2 */}
            <div style={{ position: 'relative' }}>
              <div style={{ 
                position: 'absolute', 
                inset: 0, 
                background: 'linear-gradient(to right, #d946ef, #ec4899)', 
                borderRadius: '1.5rem',
                filter: 'blur(48px)',
                opacity: 0.2
              }}></div>
              <div style={{ 
                position: 'relative', 
                background: 'rgba(255,255,255,0.05)', 
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '1.5rem',
                padding: '2.5rem'
              }}>
                <div style={{ 
                  fontSize: '4rem', 
                  fontWeight: 900, 
                  background: 'linear-gradient(to right, #e879f9, #ec4899)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  marginBottom: '1.25rem'
                }}>
                  8,300+
                </div>
                <div style={{ color: '#d1d5db', fontWeight: 600, fontSize: '1.25rem', marginBottom: '1.25rem' }}>Certificates Verified</div>
                <div style={{ height: '0.5rem', width: '6rem', background: 'linear-gradient(to right, #d946ef, #ec4899)', borderRadius: '9999px' }}></div>
              </div>
            </div>

            {/* Stat 3 */}
            <div style={{ position: 'relative' }}>
              <div style={{ 
                position: 'absolute', 
                inset: 0, 
                background: 'linear-gradient(to right, #a855f7, #6366f1)', 
                borderRadius: '1.5rem',
                filter: 'blur(48px)',
                opacity: 0.2
              }}></div>
              <div style={{ 
                position: 'relative', 
                background: 'rgba(255,255,255,0.05)', 
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '1.5rem',
                padding: '2.5rem'
              }}>
                <div style={{ 
                  fontSize: '4rem', 
                  fontWeight: 900, 
                  background: 'linear-gradient(to right, #a855f7, #6366f1)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  marginBottom: '1.25rem'
                }}>
                  100%
                </div>
                <div style={{ color: '#d1d5db', fontWeight: 600, fontSize: '1.25rem', marginBottom: '1.25rem' }}>Decentralized & Secure</div>
                <div style={{ height: '0.5rem', width: '6rem', background: 'linear-gradient(to right, #a855f7, #6366f1)', borderRadius: '9999px' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ position: 'relative', borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: '8rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '4rem 2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ background: 'linear-gradient(to right, #7c3aed, #d946ef)', padding: '0.75rem', borderRadius: '0.75rem' }}>
                <Shield style={{ width: '1.5rem', height: '1.5rem', color: '#fff' }} />
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '1.125rem', fontWeight: 700, color: '#fff' }}>CampusChain</span>
                <span style={{ display: 'block', fontSize: '0.875rem', color: '#9ca3af' }}>Powered by Blockchain</span>
              </div>
            </div>
            <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
              © 2026 CampusChain. Decentralized identity infrastructure.
            </p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        
        a:hover {
          transform: scale(1.05);
        }
      `}</style>
    </div>
  );
}