import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Accessibility, Volume2, Sparkles, ShoppingCart, Mic, Eye, Image, ArrowRight } from "lucide-react";
import heroImage from "@assets/hackathon2_1762634094830.jpg";

export default function Landing() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <div className="relative max-w-7xl mx-auto px-6 py-20 sm:py-28">
          {/* Header Content */}
          <div className="max-w-4xl mb-20 space-y-8">
            <div className="inline-block">
              <span className="text-xs font-medium text-blue-600 tracking-widest uppercase" data-testid="text-hero-badge">
                Accessibility Hackathon 2025
              </span>
            </div>
            
            <h1 className="text-7xl sm:text-8xl font-bold text-gray-900 tracking-tight leading-[0.95] font-display" data-testid="text-hero-title">
              Sarva Drishti
            </h1>
            
            <p className="text-3xl sm:text-4xl text-gray-800 font-light leading-tight" data-testid="text-hero-subtitle">
              AI-Powered Universal<br />Screen Reader
            </p>
            
            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl" data-testid="text-hero-description">
              Navigate the entire web with confidence. Intelligent voice guidance, AI-powered explanations, and seamless accessibility for every website you visit.
            </p>

            <div className="flex items-center gap-4 pt-6">
              <Button
                onClick={() => setLocation("/shop")}
                size="lg"
                className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-6 text-base font-medium rounded-lg shadow-sm hover:shadow-lg transition-all duration-200"
                data-testid="button-demo-main"
              >
                Launch Demo
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-6 text-base font-medium rounded-lg border-2 hover:bg-gray-50 transition-colors duration-200"
                data-testid="button-learn-more"
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative mt-16">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent z-10"></div>
              
              <img 
                src={heroImage} 
                alt="AI and human reaching out in partnership" 
                className="w-full h-auto"
                data-testid="img-hero"
              />
              
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <Button
                  onClick={() => setLocation("/shop")}
                  size="lg"
                  className="bg-white hover:bg-gray-50 text-gray-900 px-12 py-7 text-lg font-semibold rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 backdrop-blur-sm"
                  data-testid="button-demo"
                >
                  Launch Demo
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="bg-white py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-20">
            <h2 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 font-display" data-testid="text-features-header">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Built with cutting-edge AI to make the web accessible for everyone
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Screen Reader */}
            <Card className="p-10 bg-white border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300 rounded-xl" data-testid="card-feature-screen-reader">
              <div className="space-y-5">
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Volume2 className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 font-display">Smart Voice Guidance</h3>
                <p className="text-gray-600 leading-relaxed text-base">
                  Hover over any element to hear it read aloud with natural speech synthesis.
                </p>
              </div>
            </Card>

            {/* AI Image Descriptions */}
            <Card className="p-10 bg-white border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300 rounded-xl" data-testid="card-feature-ai-image">
              <div className="space-y-5">
                <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center">
                  <Image className="w-7 h-7 text-indigo-600" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 font-display">AI Image Analysis</h3>
                <p className="text-gray-600 leading-relaxed text-base">
                  Long-press images for detailed AI-powered visual descriptions using Gemini Vision.
                </p>
              </div>
            </Card>

            {/* AI Text Explanations */}
            <Card className="p-10 bg-white border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300 rounded-xl" data-testid="card-feature-ai-text">
              <div className="space-y-5">
                <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-7 h-7 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 font-display">Contextual Explanations</h3>
                <p className="text-gray-600 leading-relaxed text-base">
                  Long-press text for AI-generated context and detailed explanations.
                </p>
              </div>
            </Card>

            {/* Keyboard Reader */}
            <Card className="p-10 bg-white border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300 rounded-xl" data-testid="card-feature-keyboard">
              <div className="space-y-5">
                <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center">
                  <Mic className="w-7 h-7 text-orange-600" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 font-display">Keyboard Announcements</h3>
                <p className="text-gray-600 leading-relaxed text-base">
                  Every keystroke spoken aloud for enhanced learning and navigation.
                </p>
              </div>
            </Card>

            {/* High Contrast */}
            <Card className="p-10 bg-white border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300 rounded-xl" data-testid="card-feature-contrast">
              <div className="space-y-5">
                <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Eye className="w-7 h-7 text-purple-600" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 font-display">Inclusive Design</h3>
                <p className="text-gray-600 leading-relaxed text-base">
                  WCAG 2.1 Level AA compliant with color-blind friendly palettes.
                </p>
              </div>
            </Card>

            {/* Works Everywhere */}
            <Card className="p-10 bg-white border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300 rounded-xl" data-testid="card-feature-shop">
              <div className="space-y-5">
                <div className="w-14 h-14 bg-pink-100 rounded-xl flex items-center justify-center">
                  <ShoppingCart className="w-7 h-7 text-pink-600" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 font-display">Universal Compatibility</h3>
                <p className="text-gray-600 leading-relaxed text-base">
                  Works on any website. Demo includes full e-commerce experience.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Technology Section */}
      <div className="bg-gradient-to-br from-gray-50 to-slate-50 py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-10">
            <div className="inline-block px-5 py-2 bg-blue-100 rounded-full">
              <span className="text-sm font-medium text-blue-700 tracking-wide">Powered by Modern AI</span>
            </div>
            
            <h2 className="text-5xl sm:text-6xl font-bold text-gray-900 leading-tight font-display">
              Built with Cutting-Edge Technology
            </h2>
            
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Combining Google Gemini AI, Web Speech API, and modern web technologies to create a truly universal screen reader that works everywhere.
            </p>

            <div className="pt-8">
              <Button
                onClick={() => setLocation("/shop")}
                size="lg"
                className="bg-gray-900 hover:bg-gray-800 text-white px-12 py-7 text-lg font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
                data-testid="button-demo-bottom"
              >
                Try the Demo
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-white border-t border-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center space-y-4 text-center">
            <p className="text-sm font-medium text-gray-500 tracking-wide">
              Built for Accessibility Hackathon 2025
            </p>
            <p className="text-sm text-gray-400">
              Sarva Drishti (सर्व दृष्टि) — Universal Vision for All
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
