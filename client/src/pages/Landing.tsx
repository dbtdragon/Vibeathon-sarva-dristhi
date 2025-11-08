import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Accessibility, Volume2, Sparkles, ShoppingCart, Mic, Eye, Image } from "lucide-react";
import heroImage from "@assets/hackathon2_1762634094830.jpg";

export default function Landing() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center justify-center px-6 py-24">
        <div className="max-w-7xl w-full text-center space-y-16">
          {/* Main Heading */}
          <div className="space-y-8">
            <h1 className="text-8xl font-extrabold bg-gradient-to-r from-emerald-500 via-blue-600 to-purple-600 bg-clip-text text-transparent tracking-tight" data-testid="text-hero-title">
              Sarva Drishti
            </h1>
            <p className="text-4xl font-medium text-slate-800" data-testid="text-hero-subtitle">
              AI-Powered Screen Reader for the Visually Impaired
            </p>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed" data-testid="text-hero-description">
              Sarva Drishti empowers visually impaired individuals to navigate the entire web with confidence. Like a trusted service companion, it provides intelligent voice guidance, AI image descriptions, and contextual explanations on any website you visit. One screen reader. Every website. True digital independence.
            </p>
          </div>

          {/* Hero Image with Overlay Button */}
          <div className="relative max-w-5xl mx-auto">
            <img 
              src={heroImage} 
              alt="AI and human reaching out in partnership, representing collaboration between technology and humanity" 
              className="rounded-2xl shadow-xl w-full"
              data-testid="img-hero"
            />
            {/* Demo Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <Button
                onClick={() => setLocation("/shop")}
                size="lg"
                className="text-base px-8 py-6 rounded-full bg-blue-500/60 hover:bg-blue-600/70 text-white font-medium shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 backdrop-blur-xl border border-white/30 -translate-y-16"
                data-testid="button-demo"
              >
                Launch Demo
              </Button>
            </div>
          </div>

          {/* Features Section Header */}
          <div className="pt-24">
            <h2 className="text-5xl font-bold text-slate-900 mb-6" data-testid="text-features-header">
              Exciting Features
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-emerald-500 to-blue-600 mx-auto rounded-full"></div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-16 max-w-6xl mx-auto">
            <Card className="p-10 rounded-xl border border-slate-200 hover:border-emerald-400 hover:shadow-xl transition-all duration-200 bg-white/80 backdrop-blur-sm" data-testid="card-feature-screen-reader">
              <div className="flex flex-col items-center space-y-5">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-5 shadow-lg">
                  <Volume2 className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Screen Reader</h3>
                <p className="text-slate-600 text-center leading-relaxed">
                  Hover to hear text spoken aloud. Navigate seamlessly with audio feedback.
                </p>
              </div>
            </Card>

            <Card className="p-10 rounded-xl border border-slate-200 hover:border-emerald-400 hover:shadow-xl transition-all duration-200 bg-white/80 backdrop-blur-sm" data-testid="card-feature-ai-image">
              <div className="flex flex-col items-center space-y-5">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-5 shadow-lg">
                  <Image className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">AI Image Descriptions</h3>
                <p className="text-slate-600 text-center leading-relaxed">
                  Long-press images for AI-powered visual descriptions using Gemini Vision.
                </p>
              </div>
            </Card>

            <Card className="p-10 rounded-xl border border-slate-200 hover:border-emerald-400 hover:shadow-xl transition-all duration-200 bg-white/80 backdrop-blur-sm" data-testid="card-feature-ai-text">
              <div className="flex flex-col items-center space-y-5">
                <div className="bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl p-5 shadow-lg">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">AI Text Explanations</h3>
                <p className="text-slate-600 text-center leading-relaxed">
                  Long-press any text for AI-powered context and detailed explanations.
                </p>
              </div>
            </Card>
          </div>

          {/* Additional Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-6 max-w-6xl mx-auto">
            <Card className="p-10 rounded-xl border border-slate-200 hover:border-emerald-400 hover:shadow-xl transition-all duration-200 bg-white/80 backdrop-blur-sm" data-testid="card-feature-keyboard">
              <div className="flex flex-col items-center space-y-5">
                <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-5 shadow-lg">
                  <Mic className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Keyboard Reader</h3>
                <p className="text-slate-600 text-center leading-relaxed">
                  Every keystroke announced. Perfect for learning and accessibility.
                </p>
              </div>
            </Card>

            <Card className="p-10 rounded-xl border border-slate-200 hover:border-emerald-400 hover:shadow-xl transition-all duration-200 bg-white/80 backdrop-blur-sm" data-testid="card-feature-contrast">
              <div className="flex flex-col items-center space-y-5">
                <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-5 shadow-lg">
                  <Eye className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">High Contrast</h3>
                <p className="text-slate-600 text-center leading-relaxed">
                  WCAG 2.1 Level AA compliant. Color-blind friendly design.
                </p>
              </div>
            </Card>

            <Card className="p-10 rounded-xl border border-slate-200 hover:border-emerald-400 hover:shadow-xl transition-all duration-200 bg-white/80 backdrop-blur-sm" data-testid="card-feature-shop">
              <div className="flex flex-col items-center space-y-5">
                <div className="bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl p-5 shadow-lg">
                  <ShoppingCart className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Works Everywhere</h3>
                <p className="text-slate-600 text-center leading-relaxed">
                  Universal screen reader for any website. Demo includes a full e-commerce experience.
                </p>
              </div>
            </Card>

            <Card className="p-10 rounded-xl border border-slate-200 hover:border-emerald-400 hover:shadow-xl transition-all duration-200 bg-white/80 backdrop-blur-sm" data-testid="card-feature-accessible">
              <div className="flex flex-col items-center space-y-5">
                <div className="bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl p-5 shadow-lg">
                  <Accessibility className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Fully Accessible</h3>
                <p className="text-slate-600 text-center leading-relaxed">
                  Built from the ground up with accessibility as the core principle.
                </p>
              </div>
            </Card>
          </div>

          {/* Hackathon Info */}
          <div className="pt-20 space-y-3">
            <p className="text-lg text-slate-600 font-medium">
              Built for Accessibility Hackathon 2025
            </p>
            <p className="text-base text-slate-500">
              An AI screen reader for the entire web. Demo showcases an accessible e-commerce experience.
            </p>
            <p className="text-base text-slate-500">
              Powered by Google Gemini AI, Web Speech API, and modern web technologies
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
