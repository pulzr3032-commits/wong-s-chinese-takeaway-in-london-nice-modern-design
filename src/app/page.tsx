import { promises as fs } from 'fs';
import path from 'path';

export const revalidate = 0;

interface Config {
  brandName: string;
  primaryColor: string;
  heroHeadline: string;
  subHeadline: string;
  ctaText: string;
  services: { title: string; description: string }[];
  testimonials: { name: string; text: string; role: string }[];
  faqs: { question: string; answer: string }[];
  seo: { title: string; description: string };
  images?: {
    hero?: string | null;
    services?: string[];
  };
}

export default async function Home() {
  const configPath = path.join(process.cwd(), 'src/data/config.json');
  const config: Config = JSON.parse(await fs.readFile(configPath, 'utf-8'));

  return (
    <main style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif", background: '#0a0a0a', color: '#fff', minHeight: '100vh' }}>
      <title>{config.seo.title}</title>
      <meta name="description" content={config.seo.description} />
      
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px ${config.primaryColor}40; }
          50% { box-shadow: 0 0 40px ${config.primaryColor}60; }
        }
        .hero-glow {
          position: absolute;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, ${config.primaryColor}30 0%, transparent 70%);
          border-radius: 50%;
          filter: blur(80px);
          animation: pulse-glow 4s ease-in-out infinite;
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
          <a href="/about" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.95rem' }}>About</a>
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
          }}>{config.ctaText}</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '0 2rem'
      }}>
        {config.images?.hero && (
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `url(${config.images.hero})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.15,
            zIndex: 0
          }} />
        )}
        <div className="hero-glow" style={{ top: '20%', left: '50%', transform: 'translateX(-50%)' }} />
        
        <div style={{ textAlign: 'center', maxWidth: '900px', zIndex: 1 }}>
          <div style={{
            fontSize: '1rem',
            color: config.primaryColor,
            textTransform: 'uppercase',
            letterSpacing: '0.3em',
            marginBottom: '1.5rem',
            fontWeight: 600
          }}>
            Welcome to {config.brandName}
          </div>
          
          <h1 style={{ 
            fontSize: 'clamp(2.5rem, 6vw, 5rem)', 
            fontWeight: 800, 
            lineHeight: 1.1,
            marginBottom: '1.5rem',
            letterSpacing: '-0.03em',
            background: 'linear-gradient(to right, #fff, rgba(255,255,255,0.7))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            {config.heroHeadline}
          </h1>
          
          <p style={{ 
            fontSize: '1.25rem', 
            color: 'rgba(255,255,255,0.6)', 
            maxWidth: '600px', 
            margin: '0 auto 3rem',
            lineHeight: 1.7
          }}>
            {config.subHeadline}
          </p>
          
          <div style={{ 
            display: 'flex', 
            gap: '1rem', 
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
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
              animation: 'float 3s ease-in-out infinite',
            }}>{config.ctaText}</a>
            <a href="/services" style={{
              background: 'transparent',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.2)',
              padding: '1rem 2.5rem',
              borderRadius: '50px',
              fontSize: '1rem',
              fontWeight: 500,
              textDecoration: 'none',
            }}>Our Services</a>
          </div>
        </div>

        <div style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          animation: 'float 2s ease-in-out infinite',
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </section>

      {/* Features/Services Section */}
      <section style={{ padding: '8rem 2rem', background: '#0a0a0a' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span style={{
              color: config.primaryColor,
              fontSize: '0.9rem',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              fontWeight: 600
            }}>
              What We Do
            </span>
            <h2 style={{ 
              fontSize: 'clamp(2rem, 4vw, 3rem)', 
              fontWeight: 700,
              marginTop: '1rem',
              letterSpacing: '-0.02em'
            }}>
              Our Services
            </h2>
          </div>

          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {config.services.map((service, i) => (
              <div key={i} style={{
                padding: '2.5rem',
                borderRadius: '20px',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
                border: '1px solid rgba(255,255,255,0.05)',
                overflow: 'hidden'
              }}>
                {config.images?.services?.[i] && (
                  <div style={{
                    height: '160px',
                    borderRadius: '12px',
                    marginBottom: '1.5rem',
                    backgroundImage: `url(${config.images.services[i]})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }} />
                )}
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
                  letterSpacing: '-0.01em'
                }}>
                  {service.title}
                </h3>
                
                <p style={{
                  color: 'rgba(255,255,255,0.5)',
                  lineHeight: 1.6,
                  fontSize: '0.95rem'
                }}>
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {config.testimonials && config.testimonials.length > 0 && (
        <section style={{ padding: '8rem 2rem', background: '#050505' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <span style={{
                color: config.primaryColor,
                fontSize: '0.9rem',
                textTransform: 'uppercase',
                letterSpacing: '0.2em',
                fontWeight: 600
              }}>
                Testimonials
              </span>
              <h2 style={{ 
                fontSize: 'clamp(2rem, 4vw, 3rem)', 
                fontWeight: 700,
                marginTop: '1rem'
              }}>
                What Our Clients Say
              </h2>
            </div>

            <div style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2rem'
            }}>
              {config.testimonials.map((testimonial, i) => (
                <div key={i} style={{
                  padding: '2.5rem',
                  borderRadius: '20px',
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
                  border: '1px solid rgba(255,255,255,0.05)',
                }}>
                  <div style={{ marginBottom: '1.5rem' }}>
                    {[...Array(5)].map((_, i) => (
                      <span key={i} style={{ color: config.primaryColor, marginRight: '0.25rem' }}>★</span>
                    ))}
                  </div>
                  <p style={{ 
                    fontSize: '1.1rem', 
                    color: 'rgba(255,255,255,0.8)', 
                    lineHeight: 1.7,
                    marginBottom: '1.5rem',
                    fontStyle: 'italic'
                  }}>
                    "{testimonial.text}"
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      background: config.primaryColor,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: '1.1rem'
                    }}>
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p style={{ fontWeight: 600 }}>{testimonial.name}</p>
                      <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      {config.faqs && config.faqs.length > 0 && (
        <section style={{ padding: '8rem 2rem', background: '#0a0a0a' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <span style={{
                color: config.primaryColor,
                fontSize: '0.9rem',
                textTransform: 'uppercase',
                letterSpacing: '0.2em',
                fontWeight: 600
              }}>
                FAQ
              </span>
              <h2 style={{ 
                fontSize: 'clamp(2rem, 4vw, 3rem)', 
                fontWeight: 700,
                marginTop: '1rem'
              }}>
                Frequently Asked Questions
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {config.faqs.map((faq, i) => (
                <div key={i} style={{
                  padding: '2rem',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
                  border: '1px solid rgba(255,255,255,0.05)',
                }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.75rem', color: config.primaryColor }}>
                    {faq.question}
                  </h3>
                  <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section style={{ 
        padding: '8rem 2rem',
        background: `linear-gradient(135deg, ${config.primaryColor}10 0%, #0a0a0a 100%)`,
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            background: config.primaryColor,
            margin: '0 auto 2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            fontWeight: 700,
            color: '#fff',
            animation: 'float 3s ease-in-out infinite',
          }}>
            {config.brandName.charAt(0)}
          </div>
          
          <h2 style={{ 
            fontSize: 'clamp(2rem, 4vw, 3rem)', 
            fontWeight: 700,
            marginBottom: '1.5rem'
          }}>
            Ready to Get Started?
          </h2>
          
          <p style={{ 
            fontSize: '1.1rem', 
            color: 'rgba(255,255,255,0.6)', 
            marginBottom: '2.5rem',
            maxWidth: '500px',
            margin: '0 auto 2.5rem'
          }}>
            Join thousands of satisfied customers who have chosen {config.brandName}.
          </p>
          
          <a href="/contact" style={{
            background: config.primaryColor,
            color: '#fff',
            border: 'none',
            padding: '1.25rem 3rem',
            borderRadius: '50px',
            fontSize: '1.1rem',
            fontWeight: 600,
            textDecoration: 'none',
            display: 'inline-block',
            boxShadow: `0 10px 40px ${config.primaryColor}40`,
          }}>{config.ctaText}</a>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ 
        padding: '4rem 2rem', 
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
          <div>
            <span style={{ 
              fontSize: '1.5rem', 
              fontWeight: 700, 
              color: config.primaryColor
            }}>
              {config.brandName}
            </span>
            <p style={{ 
              color: 'rgba(255,255,255,0.4)', 
              marginTop: '0.5rem',
              fontSize: '0.9rem'
            }}>
              Premium quality, exceptional service.
            </p>
          </div>
          
          <div style={{ 
            display: 'flex', 
            gap: '2rem',
            color: 'rgba(255,255,255,0.4)',
            fontSize: '0.9rem'
          }}>
            <a href="/about" style={{ color: 'inherit', textDecoration: 'none' }}>About</a>
            <a href="/services" style={{ color: 'inherit', textDecoration: 'none' }}>Services</a>
            <a href="/contact" style={{ color: 'inherit', textDecoration: 'none' }}>Contact</a>
          </div>
        </div>
        
        <div style={{ 
          textAlign: 'center', 
          marginTop: '3rem',
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          color: 'rgba(255,255,255,0.3)',
          fontSize: '0.85rem'
        }}>
          © 2026 {config.brandName}. All rights reserved.
        </div>
      </footer>
    </main>
  );
}