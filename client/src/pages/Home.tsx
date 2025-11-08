import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FilterBar from "@/components/FilterBar";
import ProductGrid from "@/components/ProductGrid";
import AuthModal from "@/components/AuthModal";
import SellerModal from "@/components/SellerModal";
import { useToast } from "@/hooks/use-toast";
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
  },
];

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [sellerModalOpen, setSellerModalOpen] = useState(false);
  const [cartItems, setCartItems] = useState<string[]>([]);
  const { toast } = useToast();

  const openAuthModal = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleAuth = (data: any) => {
    console.log('Auth data:', data);
    toast({
      title: authMode === 'login' ? 'Login Successful' : 'Registration Successful',
      description: `Welcome ${data.name || data.email}!`,
    });
    setAuthModalOpen(false);
  };

  const handleSellerSubmit = (data: any) => {
    console.log('Seller data:', data);
    toast({
      title: 'Application Submitted',
      description: 'We will review your seller application and contact you soon!',
    });
    setSellerModalOpen(false);
  };

  const handleAddToCart = (id: string) => {
    setCartItems([...cartItems, id]);
    toast({
      title: 'Added to Cart',
      description: 'Product has been added to your cart',
    });
  };

  const handleViewDetails = (id: string) => {
    console.log('View details for product:', id);
    toast({
      title: 'Product Details',
      description: 'Product details view coming soon!',
    });
  };

  const filteredProducts = mockProducts.filter((product) => {
    const matchesFilter = activeFilter === 'all' || product.category === activeFilter;
    const matchesSearch = searchQuery === '' || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header
        onLoginClick={() => openAuthModal('login')}
        onRegisterClick={() => openAuthModal('register')}
        onSellerClick={() => setSellerModalOpen(true)}
        onSearch={setSearchQuery}
        cartItemCount={cartItems.length}
      />

      <main className="pt-24 px-4 pb-12">
        <div className="max-w-[1400px] mx-auto space-y-12">
          <Hero />
          
          <FilterBar
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />

          <ProductGrid
            products={filteredProducts}
            onAddToCart={handleAddToCart}
            onViewDetails={handleViewDetails}
          />
        </div>
      </main>

      <footer className="bg-primary text-primary-foreground py-8 mt-12">
        <div className="max-w-[1400px] mx-auto text-center">
          <p className="text-lg" data-testid="text-footer">
            © 2024 TechLaptop. All rights reserved.
          </p>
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
