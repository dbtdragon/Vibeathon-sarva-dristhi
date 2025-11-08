import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Shield, Truck, Award, CreditCard, X } from "lucide-react";
import heroImage from '@assets/generated_images/Hero_laptop_workspace_image_d6a13904.png';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function Hero() {
  const [showLearnMore, setShowLearnMore] = useState(false);

  const handleShopNow = () => {
    const productsSection = document.getElementById('products-section');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleLearnMore = () => {
    setShowLearnMore(true);
  };

  return (
    <>
      <section 
        className="relative h-[70vh] min-h-[600px] w-full overflow-hidden rounded-3xl shadow-2xl animate-fade-in"
        role="region"
        aria-label="Welcome banner"
      >
        <img 
          src={heroImage} 
          alt="Modern workspace featuring a premium laptop on a clean desk setup" 
          className="absolute inset-0 w-full h-full object-cover scale-105 transition-transform ease-out hover:scale-100"
          style={{ transitionDuration: '10000ms' }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-transparent" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-purple-500/20 animate-pulse" aria-hidden="true" style={{ animationDuration: '3s' }} />
        
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-effect mb-8 shimmer border border-white/30 shadow-lg" role="status" aria-label="Trending products available">
            <Sparkles className="w-5 h-5 text-yellow-400 animate-pulse" aria-hidden="true" />
            <span className="text-sm text-white font-semibold tracking-wide">Trending Now</span>
          </div>
          
          <h1 
            className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight drop-shadow-2xl"
            data-testid="text-hero-title"
          >
            Discover Your
            <br />
            <span className="bg-gradient-to-r from-blue-300 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-pulse" style={{ animationDuration: '2s' }}>
              Perfect Laptop
            </span>
          </h1>
          <p 
            className="text-xl md:text-2xl text-white/95 mb-12 max-w-2xl drop-shadow-lg font-light"
            data-testid="text-hero-subtitle"
          >
            Premium performance meets unbeatable prices. Shop the latest tech with confidence.
          </p>
          
          <div className="flex gap-5 flex-wrap justify-center">
            <Button 
              size="lg" 
              onClick={handleShopNow}
              className="rounded-full px-10 text-lg h-16 bg-white text-primary hover:bg-white/90 hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-white/50 font-semibold glow-on-hover"
              data-testid="button-shop-now"
              aria-label="Shop laptops now, scroll to products"
            >
              Shop Now
              <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={handleLearnMore}
              className="rounded-full px-10 text-lg h-16 glass-effect border-white/40 text-white hover:bg-white/30 hover:scale-105 transition-all duration-300 shadow-xl font-semibold"
              data-testid="button-learn-more"
              aria-label="Learn more about our products and services"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      <Dialog open={showLearnMore} onOpenChange={setShowLearnMore}>
        <DialogContent 
          className="max-w-4xl max-h-[90vh] overflow-y-auto border-2 shadow-2xl animate-scale-in bg-gradient-to-b from-background to-muted/20"
          aria-describedby="learn-more-description"
        >
          <DialogHeader className="border-b pb-4 bg-gradient-to-r from-primary/5 to-purple-500/5 -m-6 mb-0 p-6 rounded-t-lg">
            <DialogTitle className="text-4xl font-bold mb-2 gradient-text" data-testid="text-learn-more-title">
              Why Choose TechLaptop Store?
            </DialogTitle>
            <DialogDescription id="learn-more-description" className="text-lg text-muted-foreground font-medium">
              India's most trusted destination for premium laptops ✨
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-8 py-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex gap-4 group hover:scale-105 transition-transform duration-300 p-4 rounded-xl hover:bg-primary/5" data-testid="feature-authentic">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                    <Shield className="w-7 h-7 text-primary" aria-hidden="true" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">100% Authentic Products</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Every laptop comes with official manufacturer warranty and genuine accessories. No refurbished or duplicate items.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 group hover:scale-105 transition-transform duration-300 p-4 rounded-xl hover:bg-primary/5" data-testid="feature-delivery">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-500/10 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                    <Truck className="w-7 h-7 text-purple-600" aria-hidden="true" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2 group-hover:text-purple-600 transition-colors">Free Delivery Pan-India</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Free shipping to all 28 states and 8 UTs. Express delivery available in major cities within 24-48 hours.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 group hover:scale-105 transition-transform duration-300 p-4 rounded-xl hover:bg-primary/5" data-testid="feature-warranty">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-yellow-500/20 to-yellow-500/10 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                    <Award className="w-7 h-7 text-yellow-600" aria-hidden="true" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2 group-hover:text-yellow-600 transition-colors">Extended Warranty Options</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Choose from 1, 2, or 3 year extended warranty plans. On-site support available across India.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 group hover:scale-105 transition-transform duration-300 p-4 rounded-xl hover:bg-primary/5" data-testid="feature-payment">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500/20 to-green-500/10 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                    <CreditCard className="w-7 h-7 text-green-600" aria-hidden="true" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2 group-hover:text-green-600 transition-colors">Flexible Payment Options</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    EMI starting from ₹3,000/month. Accept UPI, cards, net banking, and buy now pay later options.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="font-bold text-2xl mb-6 text-center gradient-text" data-testid="text-product-range">Our Product Range</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-6 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 hover:scale-105 transition-transform duration-300 shadow-md hover:shadow-lg">
                  <p className="text-4xl font-bold gradient-text mb-2">40+</p>
                  <p className="text-sm font-medium text-muted-foreground">Laptop Models</p>
                </div>
                <div className="text-center p-6 rounded-xl bg-gradient-to-br from-purple-500/10 to-purple-500/5 hover:scale-105 transition-transform duration-300 shadow-md hover:shadow-lg">
                  <p className="text-4xl font-bold text-purple-600 mb-2">12</p>
                  <p className="text-sm font-medium text-muted-foreground">Top Brands</p>
                </div>
                <div className="text-center p-6 rounded-xl bg-gradient-to-br from-green-500/10 to-green-500/5 hover:scale-105 transition-transform duration-300 shadow-md hover:shadow-lg">
                  <p className="text-4xl font-bold text-green-600 mb-2">₹33K+</p>
                  <p className="text-sm font-medium text-muted-foreground">Starting Price</p>
                </div>
                <div className="text-center p-6 rounded-xl bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 hover:scale-105 transition-transform duration-300 shadow-md hover:shadow-lg">
                  <p className="text-4xl font-bold text-yellow-600 mb-2">4.6★</p>
                  <p className="text-sm font-medium text-muted-foreground">Average Rating</p>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="font-bold text-xl mb-4">Categories We Serve</h3>
              <div className="flex flex-wrap gap-3">
                <span className="px-5 py-2.5 rounded-full bg-gradient-to-r from-primary/20 to-primary/10 text-primary text-sm font-semibold border border-primary/20 hover:scale-105 transition-transform duration-300 shadow-sm">Gaming Laptops</span>
                <span className="px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-500/20 to-purple-500/10 text-purple-600 text-sm font-semibold border border-purple-500/20 hover:scale-105 transition-transform duration-300 shadow-sm">Business Laptops</span>
                <span className="px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-500/20 to-blue-500/10 text-blue-600 text-sm font-semibold border border-blue-500/20 hover:scale-105 transition-transform duration-300 shadow-sm">Ultrabooks</span>
                <span className="px-5 py-2.5 rounded-full bg-gradient-to-r from-green-500/20 to-green-500/10 text-green-600 text-sm font-semibold border border-green-500/20 hover:scale-105 transition-transform duration-300 shadow-sm">Budget Laptops</span>
                <span className="px-5 py-2.5 rounded-full bg-gradient-to-r from-orange-500/20 to-orange-500/10 text-orange-600 text-sm font-semibold border border-orange-500/20 hover:scale-105 transition-transform duration-300 shadow-sm">Creator Laptops</span>
                <span className="px-5 py-2.5 rounded-full bg-gradient-to-r from-pink-500/20 to-pink-500/10 text-pink-600 text-sm font-semibold border border-pink-500/20 hover:scale-105 transition-transform duration-300 shadow-sm">Student Laptops</span>
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary/15 via-purple-500/15 to-primary/15 rounded-2xl p-8 text-center shadow-lg border-2 border-primary/20 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-purple-500/5 animate-pulse" style={{ animationDuration: '3s' }} />
              <div className="relative">
                <p className="text-xl mb-6 font-medium">
                  <span className="font-bold text-2xl gradient-text">Special Offer:</span> Get up to 15% instant discount on select laptops + No Cost EMI on orders above ₹50,000 🎉
                </p>
                <Button 
                  onClick={() => {
                    setShowLearnMore(false);
                    handleShopNow();
                  }}
                  className="rounded-full px-8 h-12 text-base font-semibold bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                  data-testid="button-start-shopping"
                >
                  Start Shopping Now
                  <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
