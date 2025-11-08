import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FilterBar from "@/components/FilterBar";
import ProductGrid from "@/components/ProductGrid";
import AuthModal from "@/components/AuthModal";
import SellerModal from "@/components/SellerModal";
import CartSheet from "@/components/CartSheet";
import ScreenReaderAnnouncement from "@/components/ScreenReaderAnnouncement";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { formatINR } from "@shared/currency";
import gamingImage1 from '@assets/generated_images/Black_gaming_laptop_RGB_6c59f6bd.png';
import gamingImage2 from '@assets/generated_images/Silver_gaming_laptop_green_16fd5a75.png';
import gamingImage3 from '@assets/generated_images/Red_gaming_laptop_RGB_5e9bd668.png';
import gamingImage4 from '@assets/generated_images/Gaming_laptop_product_shot_e2299e0f.png';
import gamingImage5 from '@assets/generated_images/Purple_gaming_laptop_futuristic_340a802a.png';
import gamingImage6 from '@assets/generated_images/White_gaming_laptop_orange_be3aff6c.png';
import businessImage1 from '@assets/generated_images/Professional_black_business_laptop_68d4d310.png';
import businessImage2 from '@assets/generated_images/Silver_business_laptop_minimal_033dfea5.png';
import businessImage3 from '@assets/generated_images/Business_laptop_product_shot_3893d3d3.png';
import businessImage4 from '@assets/generated_images/Gray_business_laptop_corporate_d53d096c.png';
import businessImage5 from '@assets/generated_images/Gold_business_laptop_premium_71b0018f.png';
import ultrabookImage1 from '@assets/generated_images/Gray_ultrabook_MacBook_style_31197135.png';
import ultrabookImage2 from '@assets/generated_images/Rose_gold_ultrabook_elegant_bc6e29d1.png';
import ultrabookImage3 from '@assets/generated_images/Blue_laptop_XPS_style_847da071.png';
import ultrabookImage4 from '@assets/generated_images/Ultrabook_product_shot_72e6aed2.png';
import ultrabookImage5 from '@assets/generated_images/Silver_MacBook_ultrabook_minimal_995f8d82.png';
import ultrabookImage6 from '@assets/generated_images/Platinum_ultrabook_diamond_cut_874194aa.png';
import ultrabookImage7 from '@assets/generated_images/Navy_blue_premium_convertible_21d917d4.png';
import budgetImage1 from '@assets/generated_images/Silver_budget_laptop_simple_7dbe1e72.png';
import budgetImage2 from '@assets/generated_images/White_convertible_2in1_laptop_442871f0.png';
import budgetImage3 from '@assets/generated_images/Charcoal_budget_laptop_student_3bc2d5ca.png';
import budgetImage4 from '@assets/generated_images/Light_blue_budget_laptop_bef8f8d1.png';
import budgetImage5 from '@assets/generated_images/Pearl_white_budget_Chromebook_fadf6452.png';

// TODO: Remove mock data - replace with API calls
const mockProducts = [
  // Gaming Laptops (1-10)
  {
    id: "1",
    brand: "ASUS",
    name: "ROG Strix G16",
    category: "gaming",
    processor: "Intel Core i7-13650HX",
    ram: "16GB DDR5",
    storage: "512GB NVMe SSD",
    price: "1299.99",
    image: gamingImage1,
    rating: 4.8,
    isNew: true,
  },
  {
    id: "2",
    brand: "MSI",
    name: "Katana 15",
    category: "gaming",
    processor: "Intel Core i7-12650H",
    ram: "16GB DDR5",
    storage: "512GB SSD",
    price: "1199.99",
    image: gamingImage2,
    rating: 4.5,
    isNew: false,
  },
  {
    id: "3",
    brand: "ASUS",
    name: "ROG Zephyrus G14",
    category: "gaming",
    processor: "AMD Ryzen 9 7940HS",
    ram: "32GB DDR5",
    storage: "1TB NVMe SSD",
    price: "1899.99",
    image: gamingImage3,
    rating: 4.9,
    isNew: true,
  },
  {
    id: "4",
    brand: "Alienware",
    name: "m15 R7",
    category: "gaming",
    processor: "Intel Core i9-12900HK",
    ram: "32GB DDR5",
    storage: "1TB SSD",
    price: "2199.99",
    image: gamingImage4,
    rating: 4.7,
    isNew: true,
  },
  {
    id: "5",
    brand: "Razer",
    name: "Blade 15",
    category: "gaming",
    processor: "Intel Core i7-13800H",
    ram: "16GB DDR5",
    storage: "1TB SSD",
    price: "2499.99",
    image: gamingImage5,
    rating: 4.8,
    isNew: true,
  },
  {
    id: "6",
    brand: "Lenovo",
    name: "Legion 5 Pro",
    category: "gaming",
    processor: "AMD Ryzen 7 6800H",
    ram: "16GB DDR5",
    storage: "512GB SSD",
    price: "1399.99",
    image: gamingImage6,
    rating: 4.6,
    isNew: false,
  },
  {
    id: "7",
    brand: "HP",
    name: "Omen 17",
    category: "gaming",
    processor: "Intel Core i7-13700HX",
    ram: "32GB DDR5",
    storage: "1TB NVMe SSD",
    price: "1799.99",
    image: gamingImage1,
    rating: 4.5,
    isNew: false,
  },
  {
    id: "8",
    brand: "Acer",
    name: "Predator Helios 300",
    category: "gaming",
    processor: "Intel Core i7-12700H",
    ram: "16GB DDR5",
    storage: "512GB SSD",
    price: "1299.99",
    image: gamingImage2,
    rating: 4.4,
    isNew: false,
  },
  {
    id: "9",
    brand: "ASUS",
    name: "TUF Gaming A15",
    category: "gaming",
    processor: "AMD Ryzen 7 7735HS",
    ram: "16GB DDR5",
    storage: "512GB SSD",
    price: "1099.99",
    image: gamingImage3,
    rating: 4.3,
    isNew: false,
  },
  {
    id: "10",
    brand: "MSI",
    name: "Stealth 15M",
    category: "gaming",
    processor: "Intel Core i7-13620H",
    ram: "16GB DDR5",
    storage: "1TB SSD",
    price: "1599.99",
    image: gamingImage4,
    rating: 4.6,
    isNew: true,
  },

  // Business Laptops (11-20)
  {
    id: "11",
    brand: "Lenovo",
    name: "ThinkPad X1 Carbon Gen 11",
    category: "business",
    processor: "Intel Core i7-1260P",
    ram: "16GB LPDDR5",
    storage: "1TB SSD",
    price: "1499.99",
    image: businessImage1,
    rating: 4.7,
    isNew: true,
  },
  {
    id: "12",
    brand: "Dell",
    name: "Latitude 7430",
    category: "business",
    processor: "Intel Core i5-1245U",
    ram: "16GB DDR4",
    storage: "512GB SSD",
    price: "1299.99",
    image: businessImage2,
    rating: 4.4,
    isNew: false,
  },
  {
    id: "13",
    brand: "HP",
    name: "EliteBook 840 G9",
    category: "business",
    processor: "Intel Core i7-1265U",
    ram: "16GB DDR5",
    storage: "512GB SSD",
    price: "1399.99",
    image: businessImage3,
    rating: 4.6,
    isNew: true,
  },
  {
    id: "14",
    brand: "Lenovo",
    name: "ThinkPad T14s Gen 3",
    category: "business",
    processor: "AMD Ryzen 7 PRO 6850U",
    ram: "32GB DDR5",
    storage: "1TB SSD",
    price: "1699.99",
    image: businessImage4,
    rating: 4.8,
    isNew: true,
  },
  {
    id: "15",
    brand: "Dell",
    name: "Latitude 5430",
    category: "business",
    processor: "Intel Core i5-1235U",
    ram: "8GB DDR4",
    storage: "256GB SSD",
    price: "999.99",
    image: businessImage5,
    rating: 4.3,
    isNew: false,
  },
  {
    id: "16",
    brand: "HP",
    name: "ProBook 450 G9",
    category: "business",
    processor: "Intel Core i5-1235U",
    ram: "16GB DDR4",
    storage: "512GB SSD",
    price: "899.99",
    image: businessImage1,
    rating: 4.2,
    isNew: false,
  },
  {
    id: "17",
    brand: "Lenovo",
    name: "ThinkBook 14 Gen 4",
    category: "business",
    processor: "Intel Core i7-1255U",
    ram: "16GB DDR4",
    storage: "512GB SSD",
    price: "1099.99",
    image: businessImage2,
    rating: 4.5,
    isNew: false,
  },
  {
    id: "18",
    brand: "Microsoft",
    name: "Surface Laptop 5",
    category: "business",
    processor: "Intel Core i7-1255U",
    ram: "16GB LPDDR5",
    storage: "512GB SSD",
    price: "1599.99",
    image: businessImage3,
    rating: 4.6,
    isNew: true,
  },
  {
    id: "19",
    brand: "Dell",
    name: "Precision 3571",
    category: "business",
    processor: "Intel Core i7-12700H",
    ram: "32GB DDR5",
    storage: "1TB SSD",
    price: "2199.99",
    image: businessImage4,
    rating: 4.7,
    isNew: true,
  },
  {
    id: "20",
    brand: "HP",
    name: "ZBook Firefly 14 G9",
    category: "business",
    processor: "Intel Core i7-1265U",
    ram: "16GB DDR5",
    storage: "512GB SSD",
    price: "1799.99",
    image: businessImage5,
    rating: 4.5,
    isNew: false,
  },

  // Ultrabooks (21-30)
  {
    id: "21",
    brand: "Apple",
    name: "MacBook Air M2",
    category: "ultrabook",
    processor: "Apple M2 Chip (8-Core)",
    ram: "8GB Unified Memory",
    storage: "256GB SSD",
    price: "1199.99",
    image: ultrabookImage1,
    rating: 4.9,
    isNew: true,
  },
  {
    id: "22",
    brand: "Apple",
    name: "MacBook Pro 14 M3",
    category: "ultrabook",
    processor: "Apple M3 Pro (11-Core)",
    ram: "18GB Unified Memory",
    storage: "512GB SSD",
    price: "1999.99",
    image: ultrabookImage5,
    rating: 4.9,
    isNew: true,
  },
  {
    id: "23",
    brand: "Dell",
    name: "XPS 13 Plus",
    category: "ultrabook",
    processor: "Intel Core i7-1360P",
    ram: "16GB LPDDR5",
    storage: "512GB SSD",
    price: "1399.99",
    image: ultrabookImage3,
    rating: 4.6,
    isNew: true,
  },
  {
    id: "24",
    brand: "Dell",
    name: "XPS 15 9530",
    category: "ultrabook",
    processor: "Intel Core i7-13700H",
    ram: "32GB DDR5",
    storage: "1TB SSD",
    price: "2199.99",
    image: ultrabookImage6,
    rating: 4.8,
    isNew: true,
  },
  {
    id: "25",
    brand: "LG",
    name: "Gram 17",
    category: "ultrabook",
    processor: "Intel Core i7-1360P",
    ram: "16GB LPDDR5",
    storage: "1TB SSD",
    price: "1699.99",
    image: ultrabookImage2,
    rating: 4.5,
    isNew: false,
  },
  {
    id: "26",
    brand: "ASUS",
    name: "ZenBook 14 OLED",
    category: "ultrabook",
    processor: "Intel Core i7-1355U",
    ram: "16GB LPDDR5",
    storage: "512GB SSD",
    price: "1099.99",
    image: ultrabookImage4,
    rating: 4.7,
    isNew: true,
  },
  {
    id: "27",
    brand: "HP",
    name: "Spectre x360 14",
    category: "ultrabook",
    processor: "Intel Core i7-1355U",
    ram: "16GB LPDDR4x",
    storage: "1TB SSD",
    price: "1599.99",
    image: ultrabookImage7,
    rating: 4.6,
    isNew: false,
  },
  {
    id: "28",
    brand: "Lenovo",
    name: "Yoga 9i Gen 8",
    category: "ultrabook",
    processor: "Intel Core i7-1360P",
    ram: "16GB LPDDR5",
    storage: "512GB SSD",
    price: "1499.99",
    image: ultrabookImage1,
    rating: 4.7,
    isNew: true,
  },
  {
    id: "29",
    brand: "Microsoft",
    name: "Surface Laptop Studio",
    category: "ultrabook",
    processor: "Intel Core i7-11370H",
    ram: "32GB LPDDR4x",
    storage: "1TB SSD",
    price: "2399.99",
    image: ultrabookImage2,
    rating: 4.5,
    isNew: false,
  },
  {
    id: "30",
    brand: "Samsung",
    name: "Galaxy Book3 Pro 360",
    category: "ultrabook",
    processor: "Intel Core i7-1360P",
    ram: "16GB LPDDR5",
    storage: "512GB SSD",
    price: "1449.99",
    image: ultrabookImage3,
    rating: 4.4,
    isNew: false,
  },

  // Budget Laptops (31-40)
  {
    id: "31",
    brand: "HP",
    name: "Pavilion 15",
    category: "budget",
    processor: "AMD Ryzen 5 5500U",
    ram: "8GB DDR4",
    storage: "256GB SSD",
    price: "549.99",
    image: budgetImage1,
    rating: 4.2,
    isNew: false,
  },
  {
    id: "32",
    brand: "Acer",
    name: "Aspire 5",
    category: "budget",
    processor: "Intel Core i3-1215U",
    ram: "8GB DDR4",
    storage: "512GB SSD",
    price: "449.99",
    image: budgetImage3,
    rating: 4.0,
    isNew: false,
  },
  {
    id: "33",
    brand: "Lenovo",
    name: "IdeaPad 3",
    category: "budget",
    processor: "AMD Ryzen 5 5500U",
    ram: "8GB DDR4",
    storage: "256GB SSD",
    price: "499.99",
    image: budgetImage4,
    rating: 4.1,
    isNew: false,
  },
  {
    id: "34",
    brand: "ASUS",
    name: "VivoBook 15",
    category: "budget",
    processor: "Intel Core i5-1135G7",
    ram: "8GB DDR4",
    storage: "512GB SSD",
    price: "599.99",
    image: budgetImage5,
    rating: 4.3,
    isNew: false,
  },
  {
    id: "35",
    brand: "Dell",
    name: "Inspiron 15 3520",
    category: "budget",
    processor: "Intel Core i5-1235U",
    ram: "8GB DDR4",
    storage: "512GB SSD",
    price: "649.99",
    image: budgetImage1,
    rating: 4.2,
    isNew: false,
  },
  {
    id: "36",
    brand: "Acer",
    name: "Swift 3",
    category: "budget",
    processor: "AMD Ryzen 7 5700U",
    ram: "16GB DDR4",
    storage: "512GB SSD",
    price: "749.99",
    image: budgetImage3,
    rating: 4.4,
    isNew: true,
  },
  {
    id: "37",
    brand: "HP",
    name: "14s-dq2000",
    category: "budget",
    processor: "Intel Core i3-1115G4",
    ram: "8GB DDR4",
    storage: "256GB SSD",
    price: "399.99",
    image: budgetImage4,
    rating: 3.9,
    isNew: false,
  },
  {
    id: "38",
    brand: "Lenovo",
    name: "IdeaPad Slim 5",
    category: "budget",
    processor: "AMD Ryzen 5 5500U",
    ram: "16GB DDR4",
    storage: "512GB SSD",
    price: "699.99",
    image: budgetImage5,
    rating: 4.5,
    isNew: true,
  },
  {
    id: "39",
    brand: "ASUS",
    name: "Chromebook Flip C434",
    category: "budget",
    processor: "Intel Core m3-8100Y",
    ram: "8GB LPDDR3",
    storage: "128GB eMMC",
    price: "499.99",
    image: budgetImage2,
    rating: 4.2,
    isNew: false,
  },
  {
    id: "40",
    brand: "Microsoft",
    name: "Surface Go 3",
    category: "budget",
    processor: "Intel Core i3-10100Y",
    ram: "8GB LPDDR3",
    storage: "128GB SSD",
    price: "549.99",
    image: budgetImage2,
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
  const [, setLocation] = useLocation();
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [sellerModalOpen, setSellerModalOpen] = useState(false);
  const [cartSheetOpen, setCartSheetOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const { items: cartItems, addItem, updateQuantity, removeItem, totalItems } = useCart();
  const { toast } = useToast();

  const handleSellerSubmit = (data: any) => {
    console.log('Seller application data:', data);
    toast({
      title: 'Application Submitted Successfully!',
      description: 'We will review your seller application within 24-48 hours and contact you via email.',
    });
    setSellerModalOpen(false);
  };

  const handleAddToCart = (id: string) => {
    const product = mockProducts.find(p => p.id === id);
    if (product) {
      addItem({
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        image: product.image,
      });
      toast({
        title: 'Added to Cart',
        description: `${product.brand} ${product.name} - ${formatINR(product.price)}`,
      });
    }
  };

  const handleRemoveItem = (id: string) => {
    const item = cartItems.find(i => i.id === id);
    removeItem(id);
    if (item) {
      toast({
        title: 'Removed from Cart',
        description: `${item.brand} ${item.name}`,
      });
    }
  };

  const handleCheckout = () => {
    setCartSheetOpen(false);
    setLocation('/checkout');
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
        onLoginClick={() => {
          setAuthMode("login");
          setAuthModalOpen(true);
        }}
        onRegisterClick={() => {
          setAuthMode("register");
          setAuthModalOpen(true);
        }}
        onProfileClick={() => setLocation('/profile')}
        onSellerClick={() => setSellerModalOpen(true)}
        onCartClick={() => setCartSheetOpen(true)}
        onSearch={setSearchQuery}
        cartItemCount={totalItems}
        searchSuggestions={searchSuggestions}
      />

      <CartSheet
        isOpen={cartSheetOpen}
        onClose={() => setCartSheetOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      <main id="main-content" className="pt-28 px-6 pb-16" role="main">
        <div className="max-w-[1400px] mx-auto space-y-16">
          <Hero />
          
          <section id="products-section" className="space-y-8" aria-labelledby="products-heading">
            <div className="text-center space-y-3">
              <h2 id="products-heading" className="text-4xl md:text-5xl font-bold">
                Browse Our Collection
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Find the perfect laptop for your needs from our curated selection
              </p>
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
            © 2025 TechLaptop. Premium laptops at unbeatable prices.
          </p>
          <p className="text-sm text-muted-foreground">All prices shown in Indian Rupees (₹)</p>
        </div>
      </footer>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authMode}
      />

      <SellerModal
        isOpen={sellerModalOpen}
        onClose={() => setSellerModalOpen(false)}
        onSubmit={handleSellerSubmit}
      />
    </div>
  );
}
