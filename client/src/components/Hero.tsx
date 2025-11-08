import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from '@assets/generated_images/Hero_laptop_workspace_image_d6a13904.png';

export default function Hero() {
  return (
    <section 
      className="relative h-[70vh] min-h-[600px] w-full overflow-hidden rounded-3xl"
      role="region"
      aria-label="Welcome banner"
    >
      <img 
        src={heroImage} 
        alt="Modern workspace featuring a premium laptop on a clean desk setup" 
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-transparent" aria-hidden="true" />
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6" role="status" aria-label="Trending products available">
          <Sparkles className="w-4 h-4 text-yellow-400" aria-hidden="true" />
          <span className="text-sm text-white font-medium">Trending Now</span>
        </div>
        
        <h1 
          className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight"
          data-testid="text-hero-title"
        >
          Discover Your
          <br />
          <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Perfect Laptop
          </span>
        </h1>
        <p 
          className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl"
          data-testid="text-hero-subtitle"
        >
          Premium performance meets unbeatable prices. Shop the latest tech with confidence.
        </p>
        
        <div className="flex gap-4 flex-wrap justify-center">
          <Button 
            size="lg" 
            className="rounded-full px-8 text-lg h-14 bg-white text-primary hover:bg-white/90"
            data-testid="button-shop-now"
            aria-label="Shop laptops now"
          >
            Shop Now
            <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="rounded-full px-8 text-lg h-14 bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20"
            data-testid="button-learn-more"
            aria-label="Learn more about our products"
          >
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
}
