import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Truck, Award, CreditCard } from "lucide-react";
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
        className="relative h-[70vh] min-h-[500px] w-full overflow-hidden rounded-lg border animate-fade-in"
        role="region"
        aria-label="Welcome banner"
      >
        <img 
          src={heroImage} 
          alt="Modern workspace featuring a premium laptop on a clean desk setup" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
        
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
          <h1 
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight"
            data-testid="text-hero-title"
          >
            Discover Your
            <br />
            Perfect Laptop
          </h1>
          <p 
            className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl"
            data-testid="text-hero-subtitle"
          >
            Premium performance meets unbeatable prices. Shop the latest tech with confidence.
          </p>
          
          <div className="flex gap-4 flex-wrap justify-center">
            <Button 
              size="lg" 
              onClick={handleShopNow}
              className="rounded-md px-8 h-12"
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
              className="rounded-md px-8 h-12 border-white text-white bg-white/10 hover:bg-white/20"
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
          <DialogHeader className="border-b pb-4">
            <DialogTitle className="text-3xl font-bold" data-testid="text-learn-more-title">
              Why Choose TechLaptop Store?
            </DialogTitle>
            <DialogDescription id="learn-more-description" className="text-base text-muted-foreground">
              India's most trusted destination for premium laptops
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex gap-4 p-4 rounded-lg border" data-testid="feature-authentic">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                    <Shield className="w-6 h-6 text-primary" aria-hidden="true" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">100% Authentic Products</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Every laptop comes with official manufacturer warranty and genuine accessories.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-lg border" data-testid="feature-delivery">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                    <Truck className="w-6 h-6 text-primary" aria-hidden="true" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Free Delivery Pan-India</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Free shipping to all states. Express delivery in major cities within 24-48 hours.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-lg border" data-testid="feature-warranty">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                    <Award className="w-6 h-6 text-primary" aria-hidden="true" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Extended Warranty Options</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Choose from 1, 2, or 3 year extended warranty plans with on-site support.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-lg border" data-testid="feature-payment">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-primary" aria-hidden="true" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Flexible Payment Options</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    EMI starting from ₹3,000/month. Accept UPI, cards, and buy now pay later.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="font-semibold text-xl mb-4 text-center" data-testid="text-product-range">Our Product Range</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 rounded-lg border">
                  <p className="text-3xl font-bold mb-1">40+</p>
                  <p className="text-sm text-muted-foreground">Laptop Models</p>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <p className="text-3xl font-bold mb-1">12</p>
                  <p className="text-sm text-muted-foreground">Top Brands</p>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <p className="text-3xl font-bold mb-1">₹33K+</p>
                  <p className="text-sm text-muted-foreground">Starting Price</p>
                </div>
                <div className="text-center p-4 rounded-lg border">
                  <p className="text-3xl font-bold mb-1">4.6★</p>
                  <p className="text-sm text-muted-foreground">Average Rating</p>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="font-semibold text-lg mb-3">Categories We Serve</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 rounded-md bg-muted text-sm font-medium">Gaming Laptops</span>
                <span className="px-4 py-2 rounded-md bg-muted text-sm font-medium">Business Laptops</span>
                <span className="px-4 py-2 rounded-md bg-muted text-sm font-medium">Ultrabooks</span>
                <span className="px-4 py-2 rounded-md bg-muted text-sm font-medium">Budget Laptops</span>
                <span className="px-4 py-2 rounded-md bg-muted text-sm font-medium">Creator Laptops</span>
                <span className="px-4 py-2 rounded-md bg-muted text-sm font-medium">Student Laptops</span>
              </div>
            </div>

            <div className="bg-muted rounded-lg p-6 text-center border">
              <p className="text-lg mb-4">
                <span className="font-semibold">Special Offer:</span> Get up to 15% instant discount on select laptops + No Cost EMI on orders above ₹50,000
              </p>
              <Button 
                onClick={() => {
                  setShowLearnMore(false);
                  handleShopNow();
                }}
                className="rounded-md px-6 h-11"
                data-testid="button-start-shopping"
              >
                Start Shopping Now
                <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
