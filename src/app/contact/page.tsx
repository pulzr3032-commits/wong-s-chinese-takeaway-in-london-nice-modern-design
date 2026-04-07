import { promises as fs } from 'fs';
import path from 'path';

export const revalidate = 0;

interface Config {
  brandName: string;
  primaryColor: string;
  contact: {
    email: string;
    phone: string;
    address: string;
  };
  ctaText: string;
}

export default async function Contact() {
  const configPath = path.join(process.cwd(), 'src/data/config.json');
  const config: Config = JSON.parse(await fs.readFile(configPath, 'utf-8'));

  return (
    <main style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif", background: '#0a0a0a', color: '#fff', minHeight: '100vh' }}>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-in { animation: fadeIn 0.6s ease forwards; }
        input, textarea {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: #fff;
          padding: 1rem;
          border-radius: 12px;
          font-size: 1rem;
          width: 100%;
          outline: none;
          transition: border-color 0.3s;
        }
        input:focus, textarea:focus {
          border-color: ${config.primaryColor};
        }
        input::placeholder, textarea::placeholder {
          color: rgba(255,255,255,0.4);
        }
      `}</style>

      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '1.5rem 2rem',
        background: 'rgba(10,10,10,0.95)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <a href="/" style={{ 
          fontSize: '1.5rem', 
          fontWeight: 800, 
          background: `linear-gradient(135deg, ${config.primaryColor}, #fff)`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          textDecoration: 'none',
          letterSpacing: '-0.02em'
        }}>
          {config.brandName}
        </a>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <a href="/" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.95rem' }}>Home</a>
          <a href="/about" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.95rem' }}>About</a>
          <a href="/services" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.95rem' }}>Services</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ 
        minHeight: '40vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '8rem 2rem 4rem',
      }}>
        <div style={{ textAlign: 'center', maxWidth: '800px' }}>
          <span style={{
            color: config.primaryColor,
            fontSize: '0.9rem',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            fontWeight: 600
          }}>
            Get in Touch
          </span>
          <h1 style={{ 
            fontSize: 'clamp(2.5rem, 5vw, 4rem)', 
            fontWeight: 800, 
            marginTop: '1rem',
            marginBottom: '1.5rem',
            letterSpacing: '-0.03em',
          }}>
            Contact Us
          </h1>
          <p style={{ 
            fontSize: '1.15rem', 
            color: 'rgba(255,255,255,0.6)', 
            maxWidth: '500px', 
            margin: '0 auto' 
          }}>
            We'd love to hear from you. Get in touch with us today.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section style={{ padding: '4rem 2rem', background: '#0a0a0a' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '4rem'
          }}>
            {/* Contact Info */}
            <div>
              <h2 style={{ 
                fontSize: '1.75rem', 
                fontWeight: 700,
                marginBottom: '2rem'
              }}>
                Get in Touch
              </h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '12px',
                    background: `${config.primaryColor}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.25rem',
                  }}>
                    ✉️
                  </div>
                  <div>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Email</p>
                    <p style={{ fontSize: '1rem' }}>{config.contact.email}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '12px',
                    background: `${config.primaryColor}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.25rem',
                  }}>
                    📞
                  </div>
                  <div>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Phone</p>
                    <p style={{ fontSize: '1rem' }}>{config.contact.phone}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '12px',
                    background: `${config.primaryColor}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.25rem',
                  }}>
                    📍
                  </div>
                  <div>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Address</p>
                    <p style={{ fontSize: '1rem' }}>{config.contact.address}</p>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div style={{ marginTop: '3rem', padding: '2rem', borderRadius: '16px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>Business Hours</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem' }}>
                  <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p>Saturday: 10:00 AM - 4:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 style={{ 
                fontSize: '1.75rem', 
                fontWeight: 700,
                marginBottom: '2rem'
              }}>
                Send us a Message
              </h2>
              
              <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>First Name</label>
                    <input type="text" placeholder="John" />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>Last Name</label>
                    <input type="text" placeholder="Doe" />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>Email</label>
                  <input type="email" placeholder="john@example.com" />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>Subject</label>
                  <input type="text" placeholder="How can we help?" />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>Message</label>
                  <textarea rows={6} placeholder="Your message here..."></textarea>
                </div>

                <button type="submit" style={{
                  background: config.primaryColor,
                  color: '#fff',
                  border: 'none',
                  padding: '1rem 2rem',
                  borderRadius: '50px',
                  fontSize: '1rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  marginTop: '1rem'
                }}>
                  {config.ctaText}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ 
        padding: '3rem 2rem', 
        borderTop: '1px solid rgba(255,255,255,0.05)',
        background: '#050505'
      }}>
        <div style={{ 
          maxWidth: '1200px', 
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '2rem'
        }}>
          <span style={{ fontSize: '1.25rem', fontWeight: 700, color: config.primaryColor }}>
            {config.brandName}
          </span>
          <div style={{ display: 'flex', gap: '2rem', color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>
            <a href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</a>
            <a href="/about" style={{ color: 'inherit', textDecoration: 'none' }}>About</a>
            <a href="/services" style={{ color: 'inherit', textDecoration: 'none' }}>Services</a>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '2rem', color: 'rgba(255,255,255,0.3)', fontSize: '0.85rem' }}>
          © 2026 {config.brandName}. All rights reserved.
        </div>
      </footer>
    </main>
  );
}