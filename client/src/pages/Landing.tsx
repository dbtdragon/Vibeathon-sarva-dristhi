import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Accessibility, Volume2, Sparkles, ShoppingCart, Mic, Eye, Image } from "lucide-react";
import heroImage from "@assets/generated_images/Blind_person_with_AI_service_companion_48c112e6.png";

export default function Landing() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl w-full text-center space-y-12">
          {/* Main Heading */}
          <div className="space-y-6">
            <h1 className="text-7xl font-bold text-gray-900 tracking-tight" data-testid="text-hero-title">
              Sarva Drishti
            </h1>
            <p className="text-3xl font-semibold text-blue-600" data-testid="text-hero-subtitle">
              AI-Powered Screen Reader for the Visually Impaired
            </p>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed" data-testid="text-hero-description">
              Sarva Drishti empowers visually impaired individuals to navigate the entire web with confidence. Like a trusted service companion, it provides intelligent voice guidance, AI image descriptions, and contextual explanations on any website you visit. One screen reader. Every website. True digital independence.
            </p>
          </div>

          {/* Hero Image */}
          <div className="max-w-4xl mx-auto">
            <img 
              src={heroImage} 
              alt="A visually impaired person walking confidently outdoors with an AI service companion guide, representing AI as a trusted helper and friend" 
              className="rounded-3xl shadow-2xl w-full"
              data-testid="img-hero"
            />
          </div>
          
          {/* Image Caption */}
          <p className="text-lg text-gray-500 italic -mt-6">
            AI: Not against us, but here to help and care for us
          </p>

          {/* Demo Button */}
          <div className="pt-8">
            <Button
              onClick={() => setLocation("/shop")}
              size="lg"
              className="text-xl px-12 py-8 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105"
              data-testid="button-demo"
            >
              Launch Demo
            </Button>
          </div>

          {/* Features Section Header */}
          <div className="pt-20">
            <h2 className="text-5xl font-bold text-gray-900 mb-4" data-testid="text-features-header">
              Exciting Features
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
            <Card className="p-8 rounded-2xl border-2 hover:shadow-lg transition-all duration-300 bg-white" data-testid="card-feature-screen-reader">
              <div className="flex flex-col items-center space-y-4">
                <div className="bg-blue-100 rounded-full p-6">
                  <Volume2 className="w-12 h-12 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Screen Reader</h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  Hover to hear text spoken aloud. Navigate seamlessly with audio feedback.
                </p>
              </div>
            </Card>

            <Card className="p-8 rounded-2xl border-2 hover:shadow-lg transition-all duration-300 bg-white" data-testid="card-feature-ai-image">
              <div className="flex flex-col items-center space-y-4">
                <div className="bg-indigo-100 rounded-full p-6">
                  <Image className="w-12 h-12 text-indigo-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">AI Image Descriptions</h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  Long-press images for AI-powered visual descriptions using Gemini Vision.
                </p>
              </div>
            </Card>

            <Card className="p-8 rounded-2xl border-2 hover:shadow-lg transition-all duration-300 bg-white" data-testid="card-feature-ai-text">
              <div className="flex flex-col items-center space-y-4">
                <div className="bg-green-100 rounded-full p-6">
                  <Sparkles className="w-12 h-12 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">AI Text Explanations</h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  Long-press any text for AI-powered context and detailed explanations.
                </p>
              </div>
            </Card>
          </div>

          {/* Additional Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
            <Card className="p-8 rounded-2xl border-2 hover:shadow-lg transition-all duration-300 bg-white" data-testid="card-feature-keyboard">
              <div className="flex flex-col items-center space-y-4">
                <div className="bg-orange-100 rounded-full p-6">
                  <Mic className="w-12 h-12 text-orange-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Keyboard Reader</h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  Every keystroke announced. Perfect for learning and accessibility.
                </p>
              </div>
            </Card>

            <Card className="p-8 rounded-2xl border-2 hover:shadow-lg transition-all duration-300 bg-white" data-testid="card-feature-contrast">
              <div className="flex flex-col items-center space-y-4">
                <div className="bg-purple-100 rounded-full p-6">
                  <Eye className="w-12 h-12 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">High Contrast</h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  WCAG 2.1 Level AA compliant. Color-blind friendly design.
                </p>
              </div>
            </Card>

            <Card className="p-8 rounded-2xl border-2 hover:shadow-lg transition-all duration-300 bg-white" data-testid="card-feature-shop">
              <div className="flex flex-col items-center space-y-4">
                <div className="bg-pink-100 rounded-full p-6">
                  <ShoppingCart className="w-12 h-12 text-pink-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Works Everywhere</h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  Universal screen reader for any website. Demo includes a full e-commerce experience.
                </p>
              </div>
            </Card>

            <Card className="p-8 rounded-2xl border-2 hover:shadow-lg transition-all duration-300 bg-white" data-testid="card-feature-accessible">
              <div className="flex flex-col items-center space-y-4">
                <div className="bg-teal-100 rounded-full p-6">
                  <Accessibility className="w-12 h-12 text-teal-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Fully Accessible</h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  Built from the ground up with accessibility as the core principle.
                </p>
              </div>
            </Card>
          </div>

          {/* Hackathon Info */}
          <div className="pt-16 space-y-4">
            <p className="text-lg text-gray-500 italic">
              Built for Accessibility Hackathon 2025
            </p>
            <p className="text-base text-gray-400">
              An AI screen reader for the entire web. Demo showcases an accessible e-commerce experience.
            </p>
            <p className="text-base text-gray-400">
              Powered by Google Gemini AI, Web Speech API, and modern web technologies
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
