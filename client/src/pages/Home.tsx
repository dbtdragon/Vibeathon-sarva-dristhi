import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FilterBar from "@/components/FilterBar";
import ProductGrid from "@/components/ProductGrid";
import AuthModal from "@/components/AuthModal";
import SellerModal from "@/components/SellerModal";
import ScreenReaderAnnouncement from "@/components/ScreenReaderAnnouncement";
import { useToast } from "@/hooks/use-toast";
import { formatINR } from "@shared/currency";
import gamingImage from '@assets/generated_images/Gaming_laptop_product_shot_e2299e0f.png';
import ultrabookImage from '@assets/generated_images/Ultrabook_product_shot_72e6aed2.png';
import businessImage from '@assets/generated_images/Business_laptop_product_shot_3893d3d3.png';

// TODO: Remove mock data - replace with API calls
const mockProducts = [
  {
    id: "1",
    brand: "ASUS",
    name: "ROG Strix G16",
    category: "gaming",
    processor: "Intel Core i7-13650HX",
    ram: "16GB DDR5",
    storage: "512GB NVMe SSD",
    price: "1299.99",
    image: gamingImage,
    rating: 4.8,
    isNew: true,
  },
  {
    id: "2",
    brand: "Dell",
    name: "XPS 13 Plus",
    category: "ultrabook",
    processor: "Intel Core i5-1240P",
    ram: "16GB LPDDR5",
    storage: "512GB SSD",
    price: "1099.99",
    image: ultrabookImage,
    rating: 4.6,
    isNew: false,
  },
  {
    id: "3",
    brand: "Lenovo",
    name: "ThinkPad X1 Carbon Gen 11",
    category: "business",
    processor: "Intel Core i7-1260P",
    ram: "16GB",
    storage: "1TB SSD",
    price: "1499.99",
    image: businessImage,
    rating: 4.7,
    isNew: true,
  },
  {
    id: "4",
    brand: "MSI",
    name: "Katana 15",
    category: "gaming",
    processor: "Intel Core i7-12650H",
    ram: "16GB DDR5",
    storage: "512GB SSD",
    price: "1199.99",
    image: gamingImage,
    rating: 4.5,
    isNew: false,
  },
  {
    id: "5",
    brand: "HP",
    name: "Pavilion 15",
    category: "budget",
    processor: "AMD Ryzen 5 5500U",
    ram: "8GB DDR4",
    storage: "256GB SSD",
    price: "549.99",
    image: ultrabookImage,
    rating: 4.2,
    isNew: false,
  },
  {
    id: "6",
    brand: "Apple",
    name: "MacBook Air M2",
    category: "ultrabook",
    processor: "Apple M2 Chip",
    ram: "8GB Unified",
    storage: "256GB SSD",
    price: "1199.99",
    image: ultrabookImage,
    rating: 4.9,
    isNew: true,
  },
  {
    id: "7",
    brand: "Dell",
    name: "Latitude 7430",
    category: "business",
    processor: "Intel Core i5-1245U",
    ram: "16GB",
    storage: "512GB SSD",
    price: "1299.99",
    image: businessImage,
    rating: 4.4,
    isNew: false,
  },
  {
    id: "8",
    brand: "Acer",
    name: "Aspire 5",
    category: "budget",
    processor: "Intel Core i3-1215U",
    ram: "8GB DDR4",
    storage: "512GB SSD",
    price: "449.99",
    image: businessImage,
    rating: 4.0,
    isNew: false,
  },
];

// TODO: Remove mock search suggestions
const searchSuggestions = [
  'Gaming Laptops',
  'ASUS ROG',
  'Dell XPS',
  'MacBook Pro',
  'ThinkPad',
  'RTX 4060',
  'Intel i7',
  'AMD Ryzen 7',
  'Business Laptops',
  'Ultrabook',
  '16GB RAM',
  '512GB SSD',
];

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [sellerModalOpen, setSellerModalOpen] = useState(false);
  const [cartItems, setCartItems] = useState<string[]>([]);
  const [announcement, setAnnouncement] = useState("");
  const { toast } = useToast();

  const openAuthModal = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleAuth = (data: any) => {
    console.log('Auth data:', data);
    toast({
      title: authMode === 'login' ? 'Welcome Back!' : 'Account Created!',
      description: `${data.name || data.email} - You're all set.`,
    });
    setAuthModalOpen(false);
  };

  const handleSellerSubmit = (data: any) => {
    console.log('Seller application data:', data);
    toast({
      title: 'Application Submitted Successfully!',
      description: 'We will review your seller application within 24-48 hours and contact you via email.',
    });
    setSellerModalOpen(false);
  };

  const handleAddToCart = (id: string) => {
    setCartItems([...cartItems, id]);
    const product = mockProducts.find(p => p.id === id);
    if (product) {
      toast({
        title: 'Added to Cart',
        description: `${product.brand} ${product.name} - ${formatINR(product.price)}`,
      });
    }
  };

  const handleViewDetails = (id: string) => {
    console.log('View details for product:', id);
    const product = mockProducts.find(p => p.id === id);
    toast({
      title: product?.name,
      description: 'Full product details coming soon!',
    });
  };

  const filteredProducts = mockProducts.filter((product) => {
    const matchesFilter = activeFilter === 'all' || product.category === activeFilter;
    const matchesSearch = searchQuery === '' || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.processor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  useEffect(() => {
    const filterLabel = activeFilter === 'all' ? 'All Laptops' : 
      activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1);
    setAnnouncement(`Showing ${filteredProducts.length} ${filterLabel} products${searchQuery ? ` matching "${searchQuery}"` : ''}`);
  }, [filteredProducts.length, activeFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-background">
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md"
      >
        Skip to main content
      </a>
      
      <ScreenReaderAnnouncement message={announcement} />
      
      <Header
        onLoginClick={() => openAuthModal('login')}
        onRegisterClick={() => openAuthModal('register')}
        onSellerClick={() => setSellerModalOpen(true)}
        onSearch={setSearchQuery}
        cartItemCount={cartItems.length}
        searchSuggestions={searchSuggestions}
      />

      <main id="main-content" className="pt-28 px-6 pb-16" role="main">
        <div className="max-w-[1400px] mx-auto space-y-16">
          <Hero />
          
          <section className="space-y-8" aria-labelledby="products-heading">
            <div className="text-center space-y-3">
              <h2 id="products-heading" className="text-4xl font-bold">Browse Our Collection</h2>
              <p className="text-muted-foreground text-lg">Find the perfect laptop for your needs</p>
            </div>
            
            <FilterBar
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
            />
          </section>

          <section aria-label="Product listing" aria-live="polite" aria-atomic="false">
            <ProductGrid
              products={filteredProducts}
              onAddToCart={handleAddToCart}
              onViewDetails={handleViewDetails}
            />
            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <p className="text-2xl font-semibold text-muted-foreground" role="alert">
                  No products found matching your criteria
                </p>
                <p className="text-muted-foreground mt-2">
                  Try adjusting your filters or search query
                </p>
              </div>
            )}
          </section>
        </div>
      </main>

      <footer className="bg-muted/30 border-t py-12 mt-20" role="contentinfo" aria-label="Site footer">
        <div className="max-w-[1400px] mx-auto text-center space-y-4 px-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="bg-primary p-2 rounded-xl" aria-hidden="true">
              <svg className="w-6 h-6 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
              </svg>
            </div>
            <span className="text-xl font-bold">TechLaptop</span>
          </div>
          <p className="text-muted-foreground" data-testid="text-footer">
            © 2024 TechLaptop. Premium laptops at unbeatable prices.
          </p>
          <p className="text-sm text-muted-foreground">All prices shown in Indian Rupees (₹)</p>
        </div>
      </footer>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        mode={authMode}
        onSubmit={handleAuth}
      />

      <SellerModal
        isOpen={sellerModalOpen}
        onClose={() => setSellerModalOpen(false)}
        onSubmit={handleSellerSubmit}
      />
    </div>
  );
}
