import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Accessibility, Volume2, Sparkles, ShoppingCart, Mic, Eye, Image, ArrowRight, Zap } from "lucide-react";
import heroImage from "@assets/hackathon2_1762634094830.jpg";

export default function Landing() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute top-40 right-20 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute -bottom-20 left-1/2 w-80 h-80 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 sm:py-32">
          {/* Header Content */}
          <div className="max-w-5xl mx-auto mb-20 space-y-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
              <Zap className="w-4 h-4 text-yellow-300" />
              <span className="text-sm font-semibold text-white tracking-wide">Powered by AI</span>
            </div>

            <h1 className="text-8xl sm:text-9xl font-black text-white tracking-tight leading-[0.9] font-display drop-shadow-2xl" data-testid="text-hero-title">
              Sarva Drishti
            </h1>
            
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-pink-400 to-blue-400 blur-2xl opacity-50"></div>
              <p className="relative text-4xl sm:text-5xl text-white font-bold leading-tight bg-gradient-to-r from-yellow-200 via-pink-200 to-blue-200 bg-clip-text text-transparent" data-testid="text-hero-subtitle">
                AI-Powered Universal<br />Screen Reader
              </p>
            </div>
            
            <p className="text-xl text-blue-100 leading-relaxed max-w-3xl mx-auto font-medium" data-testid="text-hero-description">
              Navigate the entire web with confidence. Intelligent voice guidance, AI-powered explanations, and seamless accessibility for every website you visit.
            </p>

            <div className="flex items-center justify-center gap-4 pt-8">
              <Button
                onClick={() => setLocation("/shop")}
                className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-gray-900 px-8 py-4 text-lg font-bold rounded-xl shadow-2xl hover:shadow-yellow-500/50 transition-all duration-300 transform hover:-translate-y-1"
                data-testid="button-demo-main"
              >
                🚀 Launch Demo
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 text-lg font-semibold rounded-xl border-2 border-white text-white hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
                data-testid="button-learn-more"
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative mt-20">
            <div className="absolute -inset-4 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 rounded-3xl blur-2xl opacity-75"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white/20">
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 via-purple-900/30 to-transparent z-10"></div>
              
              <img 
                src={heroImage} 
                alt="AI and human reaching out in partnership" 
                className="w-full h-auto"
                data-testid="img-hero"
              />
              
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <Button
                  onClick={() => setLocation("/shop")}
                  className="bg-white hover:bg-gradient-to-r hover:from-yellow-400 hover:to-orange-500 text-gray-900 px-10 py-5 text-xl font-black rounded-2xl shadow-2xl hover:shadow-white/50 transition-all duration-300 backdrop-blur-sm transform hover:scale-110"
                  data-testid="button-demo"
                >
                  ✨ Launch Demo
                  <ArrowRight className="ml-3 w-6 h-6" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="relative bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-28 sm:py-36">
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-64 h-64 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto mb-24 text-center">
            <div className="inline-block px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-full mb-8 shadow-lg">
              🎯 Features That Empower
            </div>
            <h2 className="text-6xl sm:text-7xl font-black text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text mb-8 font-display" data-testid="text-features-header">
              Powerful Features
            </h2>
            <p className="text-2xl text-gray-700 leading-relaxed font-semibold">
              Built with cutting-edge AI to make the web accessible for everyone 🌟
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Screen Reader */}
            <Card className="p-10 bg-white border-2 border-blue-300 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 rounded-2xl transform hover:-translate-y-2" data-testid="card-feature-screen-reader">
              <div className="space-y-6 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg transform rotate-3">
                  <Volume2 className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-black text-blue-900 font-display">🔊 Smart Voice Guidance</h3>
                <p className="text-gray-700 leading-relaxed text-lg font-medium">
                  Hover over any element to hear it read aloud with natural speech synthesis.
                </p>
              </div>
            </Card>

            {/* AI Image Descriptions */}
            <Card className="p-10 bg-white border-2 border-indigo-300 hover:border-indigo-500 hover:shadow-2xl hover:shadow-indigo-500/30 transition-all duration-300 rounded-2xl transform hover:-translate-y-2" data-testid="card-feature-ai-image">
              <div className="space-y-6 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg transform -rotate-3">
                  <Image className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-black text-indigo-900 font-display">🖼️ AI Image Analysis</h3>
                <p className="text-gray-700 leading-relaxed text-lg font-medium">
                  Long-press images for detailed AI-powered visual descriptions using Gemini Vision.
                </p>
              </div>
            </Card>

            {/* AI Text Explanations */}
            <Card className="p-10 bg-white border-2 border-purple-300 hover:border-purple-500 hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 rounded-2xl transform hover:-translate-y-2" data-testid="card-feature-ai-text">
              <div className="space-y-6 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg transform rotate-3">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-black text-purple-900 font-display">✨ Contextual Explanations</h3>
                <p className="text-gray-700 leading-relaxed text-lg font-medium">
                  Long-press text for AI-generated context and detailed explanations.
                </p>
              </div>
            </Card>

            {/* Keyboard Reader */}
            <Card className="p-10 bg-white border-2 border-pink-300 hover:border-pink-500 hover:shadow-2xl hover:shadow-pink-500/30 transition-all duration-300 rounded-2xl transform hover:-translate-y-2" data-testid="card-feature-keyboard">
              <div className="space-y-6 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-pink-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg transform -rotate-3">
                  <Mic className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-black text-pink-900 font-display">🎤 Keyboard Announcements</h3>
                <p className="text-gray-700 leading-relaxed text-lg font-medium">
                  Every keystroke spoken aloud for enhanced learning and navigation.
                </p>
              </div>
            </Card>

            {/* High Contrast */}
            <Card className="p-10 bg-white border-2 border-cyan-300 hover:border-cyan-500 hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300 rounded-2xl transform hover:-translate-y-2" data-testid="card-feature-contrast">
              <div className="space-y-6 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg transform rotate-3">
                  <Eye className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-black text-cyan-900 font-display">👁️ Inclusive Design</h3>
                <p className="text-gray-700 leading-relaxed text-lg font-medium">
                  WCAG 2.1 Level AA compliant with color-blind friendly palettes.
                </p>
              </div>
            </Card>

            {/* Works Everywhere */}
            <Card className="p-10 bg-white border-2 border-blue-300 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 rounded-2xl transform hover:-translate-y-2" data-testid="card-feature-shop">
              <div className="space-y-6 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg transform -rotate-3">
                  <ShoppingCart className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-black text-blue-900 font-display">🌍 Universal Compatibility</h3>
                <p className="text-gray-700 leading-relaxed text-lg font-medium">
                  Works on any website. Demo includes full e-commerce experience.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Technology Section */}
      <div className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 py-28 sm:py-36 overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
              <Zap className="w-5 h-5 text-yellow-300" />
              <span className="text-base font-bold text-white tracking-wide">Powered by Modern AI</span>
            </div>
            
            <h2 className="text-6xl sm:text-7xl font-black text-white leading-tight font-display drop-shadow-2xl">
              Built with Cutting-Edge Technology 🚀
            </h2>
            
            <p className="text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto font-semibold">
              Combining Google Gemini AI, Web Speech API, and modern web technologies to create a truly universal screen reader that works everywhere.
            </p>

            <div className="pt-10">
              <Button
                onClick={() => setLocation("/shop")}
                className="bg-white hover:bg-gradient-to-r hover:from-yellow-400 hover:to-orange-500 text-gray-900 px-10 py-5 text-xl font-black rounded-2xl shadow-2xl hover:shadow-white/50 transition-all duration-300 transform hover:scale-110"
                data-testid="button-demo-bottom"
              >
                🎯 Try the Demo Now
                <ArrowRight className="ml-3 w-6 h-6" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-br from-gray-900 to-blue-900 border-t-4 border-yellow-400 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center space-y-6 text-center">
            <div className="inline-block px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 font-black rounded-full shadow-lg">
              🏆 Built for Accessibility Hackathon 2025
            </div>
            <p className="text-2xl font-bold text-white">
              Sarva Drishti (सर्व दृष्टि)
            </p>
            <p className="text-xl text-blue-200 font-semibold">
              Universal Vision for All ✨
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
