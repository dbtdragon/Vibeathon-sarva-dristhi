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
              onClick={handleShopNow}
              className="rounded-full px-8 text-lg h-14 bg-white text-primary hover:bg-white/90"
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
              className="rounded-full px-8 text-lg h-14 bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20"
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
          className="max-w-3xl max-h-[90vh] overflow-y-auto"
          aria-describedby="learn-more-description"
        >
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold mb-2" data-testid="text-learn-more-title">
              Why Choose TechLaptop Store?
            </DialogTitle>
            <DialogDescription id="learn-more-description" className="text-base text-muted-foreground">
              India's most trusted destination for premium laptops
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex gap-4" data-testid="feature-authentic">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-primary" aria-hidden="true" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">100% Authentic Products</h3>
                  <p className="text-sm text-muted-foreground">
                    Every laptop comes with official manufacturer warranty and genuine accessories. No refurbished or duplicate items.
                  </p>
                </div>
              </div>

              <div className="flex gap-4" data-testid="feature-delivery">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Truck className="w-6 h-6 text-primary" aria-hidden="true" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Free Delivery Pan-India</h3>
                  <p className="text-sm text-muted-foreground">
                    Free shipping to all 28 states and 8 UTs. Express delivery available in major cities within 24-48 hours.
                  </p>
                </div>
              </div>

              <div className="flex gap-4" data-testid="feature-warranty">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Award className="w-6 h-6 text-primary" aria-hidden="true" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Extended Warranty Options</h3>
                  <p className="text-sm text-muted-foreground">
                    Choose from 1, 2, or 3 year extended warranty plans. On-site support available across India.
                  </p>
                </div>
              </div>

              <div className="flex gap-4" data-testid="feature-payment">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-primary" aria-hidden="true" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Flexible Payment Options</h3>
                  <p className="text-sm text-muted-foreground">
                    EMI starting from ₹3,000/month. Accept UPI, cards, net banking, and buy now pay later options.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="font-semibold text-xl mb-4" data-testid="text-product-range">Our Product Range</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 rounded-lg bg-muted/50">
                  <p className="text-3xl font-bold text-primary mb-1">40+</p>
                  <p className="text-sm text-muted-foreground">Laptop Models</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-muted/50">
                  <p className="text-3xl font-bold text-primary mb-1">12</p>
                  <p className="text-sm text-muted-foreground">Top Brands</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-muted/50">
                  <p className="text-3xl font-bold text-primary mb-1">₹33K+</p>
                  <p className="text-sm text-muted-foreground">Starting Price</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-muted/50">
                  <p className="text-3xl font-bold text-primary mb-1">4.6★</p>
                  <p className="text-sm text-muted-foreground">Average Rating</p>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="font-semibold text-xl mb-3">Categories We Serve</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">Gaming Laptops</span>
                <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">Business Laptops</span>
                <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">Ultrabooks</span>
                <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">Budget Laptops</span>
                <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">Creator Laptops</span>
                <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">Student Laptops</span>
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-lg p-6 text-center">
              <p className="text-lg mb-4">
                <span className="font-bold">Special Offer:</span> Get up to 15% instant discount on select laptops + No Cost EMI on orders above ₹50,000
              </p>
              <Button 
                onClick={() => {
                  setShowLearnMore(false);
                  handleShopNow();
                }}
                className="rounded-full"
                data-testid="button-start-shopping"
              >
                Start Shopping Now
                <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
