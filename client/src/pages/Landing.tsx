import { useLocation } from "wouter";
import { Accessibility, Volume2, Sparkles, ShoppingCart, Mic, Eye, Image } from "lucide-react";
import heroImage from "@assets/hackathon2_1762634094830.jpg";

export default function Landing() {
  const [, setLocation] = useLocation();

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      {/* Hero Section */}
      <div style={{ 
        position: 'relative', 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '80px 16px'
      }}>
        <div style={{ maxWidth: '1200px', width: '100%', textAlign: 'center' }}>
          {/* Main Heading */}
          <div style={{ marginBottom: '48px' }}>
            <h1 
              style={{ 
                fontSize: '4rem', 
                fontWeight: 'bold', 
                color: 'var(--text-primary)',
                marginBottom: '24px',
                letterSpacing: '-0.02em'
              }} 
              data-testid="text-hero-title"
            >
              Sarva Drishti
            </h1>
            <p 
              style={{ 
                fontSize: '1.875rem', 
                fontWeight: '600', 
                color: 'var(--brand-primary)',
                marginBottom: '16px'
              }} 
              data-testid="text-hero-subtitle"
            >
              AI-Powered Screen Reader for the Visually Impaired
            </p>
            <p 
              style={{ 
                fontSize: '1.125rem', 
                color: 'var(--text-secondary)',
                maxWidth: '800px',
                margin: '0 auto',
                lineHeight: '1.75'
              }} 
              data-testid="text-hero-description"
            >
              Sarva Drishti empowers visually impaired individuals to navigate the entire web with confidence. Like a trusted service companion, it provides intelligent voice guidance, AI image descriptions, and contextual explanations on any website you visit. One screen reader. Every website. True digital independence.
            </p>
          </div>

          {/* Hero Image with Overlay Button */}
          <div style={{ position: 'relative', maxWidth: '900px', margin: '0 auto 48px' }}>
            <img 
              src={heroImage} 
              alt="AI and human reaching out in partnership, representing collaboration between technology and humanity" 
              style={{ 
                borderRadius: '16px', 
                width: '100%',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.12)',
              }}
              data-testid="img-hero"
            />
            {/* Demo Button Overlay */}
            <div style={{ 
              position: 'absolute', 
              inset: '0', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center' 
            }}>
              <button
                onClick={() => setLocation("/shop")}
                className="my-btn glass-effect"
                style={{ 
                  fontSize: '1.125rem',
                  padding: '16px 40px',
                }}
                data-testid="button-demo"
              >
                Launch Demo
              </button>
            </div>
          </div>

          {/* Features Section Header */}
          <div style={{ marginTop: '80px', marginBottom: '48px' }}>
            <h2 
              style={{ 
                fontSize: '3rem', 
                fontWeight: 'bold', 
                color: 'var(--text-primary)',
                marginBottom: '16px'
              }} 
              data-testid="text-features-header"
            >
              Exciting Features
            </h2>
            <div style={{ 
              width: '128px', 
              height: '4px', 
              background: 'var(--brand-primary)',
              margin: '0 auto',
              borderRadius: '2px'
            }}></div>
          </div>

          {/* Features Grid */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
            marginBottom: '24px'
          }}>
            <FeatureCard
              icon={<Volume2 size={48} color="var(--brand-primary)" />}
              title="Screen Reader"
              description="Hover to hear text spoken aloud. Navigate seamlessly with audio feedback."
              testId="card-feature-screen-reader"
            />

            <FeatureCard
              icon={<Image size={48} color="var(--brand-primary)" />}
              title="AI Image Descriptions"
              description="Long-press images for AI-powered visual descriptions using Gemini Vision."
              testId="card-feature-ai-image"
            />

            <FeatureCard
              icon={<Sparkles size={48} color="var(--brand-primary)" />}
              title="AI Text Explanations"
              description="Long-press any text for AI-powered context and detailed explanations."
              testId="card-feature-ai-text"
            />

            <FeatureCard
              icon={<Mic size={48} color="var(--brand-primary)" />}
              title="Keyboard Reader"
              description="Every keystroke announced. Perfect for learning and accessibility."
              testId="card-feature-keyboard"
            />

            <FeatureCard
              icon={<Eye size={48} color="var(--brand-primary)" />}
              title="High Contrast"
              description="WCAG 2.1 Level AA compliant. Color-blind friendly design."
              testId="card-feature-contrast"
            />

            <FeatureCard
              icon={<ShoppingCart size={48} color="var(--brand-primary)" />}
              title="Works Everywhere"
              description="Universal screen reader for any website. Demo includes a full e-commerce experience."
              testId="card-feature-shop"
            />

            <FeatureCard
              icon={<Accessibility size={48} color="var(--brand-primary)" />}
              title="Fully Accessible"
              description="Built from the ground up with accessibility as the core principle."
              testId="card-feature-accessible"
            />
          </div>

          {/* Hackathon Info */}
          <div style={{ marginTop: '64px' }}>
            <p style={{ fontSize: '1.125rem', color: 'var(--text-muted)', fontStyle: 'italic', marginBottom: '16px' }}>
              Built for Accessibility Hackathon 2025
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
              An AI screen reader for the entire web. Demo showcases an accessible e-commerce experience.
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Powered by Google Gemini AI, Web Speech API, and modern web technologies
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ 
  icon, 
  title, 
  description, 
  testId 
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
  testId: string;
}) {
  return (
    <div 
      style={{
        backgroundColor: 'var(--bg-secondary)',
        padding: '32px',
        borderRadius: '12px',
        border: '1px solid var(--border-light)',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
        transition: 'all 0.3s ease',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px'
      }}
      data-testid={testId}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.08)';
        e.currentTarget.style.transform = 'translateY(-4px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.05)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div style={{
        backgroundColor: 'var(--bg-tertiary)',
        borderRadius: '50%',
        padding: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {icon}
      </div>
      <h3 style={{ 
        fontSize: '1.5rem', 
        fontWeight: 'bold', 
        color: 'var(--text-primary)',
        margin: 0
      }}>
        {title}
      </h3>
      <p style={{ 
        color: 'var(--text-secondary)',
        textAlign: 'center',
        lineHeight: '1.6',
        margin: 0,
        fontSize: '0.9rem'
      }}>
        {description}
      </p>
    </div>
  );
}
