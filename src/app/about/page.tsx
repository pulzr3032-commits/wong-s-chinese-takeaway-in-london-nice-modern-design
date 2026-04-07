import { promises as fs } from 'fs';
import path from 'path';

export const revalidate = 0;

interface Config {
  brandName: string;
  primaryColor: string;
  about: {
    title: string;
    story: string;
    mission: string;
  };
  services: { title: string; description: string }[];
}

export default async function About() {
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
          <a href="/services" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.95rem' }}>Services</a>
          <a href="/contact" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.95rem' }}>Contact</a>
          <a href="/contact" style={{
            background: config.primaryColor,
            color: '#fff',
            border: 'none',
            padding: '0.75rem 1.75rem',
            borderRadius: '50px',
            fontWeight: 600,
            textDecoration: 'none',
            fontSize: '0.9rem',
          }}>Get in Touch</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ 
        minHeight: '50vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '8rem 2rem 4rem',
        position: 'relative',
      }}>
        <div style={{ textAlign: 'center', maxWidth: '800px' }}>
          <span style={{
            color: config.primaryColor,
            fontSize: '0.9rem',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            fontWeight: 600
          }}>
            About Us
          </span>
          <h1 style={{ 
            fontSize: 'clamp(2.5rem, 5vw, 4rem)', 
            fontWeight: 800, 
            marginTop: '1rem',
            marginBottom: '1.5rem',
            letterSpacing: '-0.03em',
          }}>
            {config.about.title}
          </h1>
        </div>
      </section>

      {/* Story Section */}
      <section style={{ padding: '4rem 2rem', background: '#0a0a0a' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ 
            padding: '3rem',
            borderRadius: '24px',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
            border: '1px solid rgba(255,255,255,0.05)',
          }}>
            <h2 style={{ 
              fontSize: '1.75rem', 
              fontWeight: 700,
              marginBottom: '1.5rem',
              color: config.primaryColor
            }}>
              Our Story
            </h2>
            <p style={{ 
              fontSize: '1.1rem', 
              color: 'rgba(255,255,255,0.8)', 
              lineHeight: 1.8 
            }}>
              {config.about.story}
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section style={{ padding: '4rem 2rem', background: '#050505' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ 
            padding: '3rem',
            borderRadius: '24px',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
            border: '1px solid rgba(255,255,255,0.05)',
          }}>
            <h2 style={{ 
              fontSize: '1.75rem', 
              fontWeight: 700,
              marginBottom: '1.5rem',
              color: config.primaryColor
            }}>
              Our Mission
            </h2>
            <p style={{ 
              fontSize: '1.1rem', 
              color: 'rgba(255,255,255,0.8)', 
              lineHeight: 1.8 
            }}>
              {config.about.mission}
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section style={{ padding: '6rem 2rem', background: '#0a0a0a' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ 
            textAlign: 'center',
            fontSize: 'clamp(2rem, 4vw, 3rem)', 
            fontWeight: 700,
            marginBottom: '3rem'
          }}>
            Why Choose {config.brandName}?
          </h2>
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem'
          }}>
            {config.services.slice(0, 3).map((service, i) => (
              <div key={i} style={{
                padding: '2.5rem',
                borderRadius: '20px',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
                border: '1px solid rgba(255,255,255,0.05)',
              }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '16px',
                  background: `${config.primaryColor}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.5rem',
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  color: config.primaryColor,
                }}>
                  {i + 1}
                </div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: 600,
                  marginBottom: '1rem',
                }}>
                  {service.title}
                </h3>
                <p style={{
                  color: 'rgba(255,255,255,0.6)',
                  lineHeight: 1.6,
                }}>
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ 
        padding: '6rem 2rem',
        background: `linear-gradient(135deg, ${config.primaryColor}10 0%, #0a0a0a 100%)`,
      }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ 
            fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', 
            fontWeight: 700,
            marginBottom: '1.5rem'
          }}>
            Ready to Work With Us?
          </h2>
          <p style={{ 
            fontSize: '1.1rem', 
            color: 'rgba(255,255,255,0.6)', 
            marginBottom: '2rem'
          }}>
            Let's discuss how we can help your business grow.
          </p>
          <a href="/contact" style={{
            background: config.primaryColor,
            color: '#fff',
            border: 'none',
            padding: '1rem 2.5rem',
            borderRadius: '50px',
            fontSize: '1rem',
            fontWeight: 600,
            textDecoration: 'none',
            display: 'inline-block',
          }}>Contact Us</a>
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
            <a href="/services" style={{ color: 'inherit', textDecoration: 'none' }}>Services</a>
            <a href="/contact" style={{ color: 'inherit', textDecoration: 'none' }}>Contact</a>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '2rem', color: 'rgba(255,255,255,0.3)', fontSize: '0.85rem' }}>
          © 2026 {config.brandName}. All rights reserved.
        </div>
      </footer>
    </main>
  );
}