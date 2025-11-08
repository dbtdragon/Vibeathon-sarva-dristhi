import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ShoppingCart, Laptop } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface HeaderProps {
  onLoginClick: () => void;
  onRegisterClick: () => void;
  onSellerClick: () => void;
  onSearch: (query: string) => void;
  cartItemCount?: number;
}

export default function Header({ 
  onLoginClick, 
  onRegisterClick, 
  onSellerClick,
  onSearch,
  cartItemCount = 0 
}: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    onSearch(searchQuery);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary shadow-lg">
      <div className="max-w-[1400px] mx-auto px-4 py-4">
        <div className="flex items-center gap-6 flex-wrap">
          <div className="flex items-center gap-2">
            <Laptop className="w-8 h-8 text-primary-foreground" />
            <span className="text-2xl font-bold text-primary-foreground" data-testid="text-logo">
              TechLaptop
            </span>
          </div>

          <div className="flex-1 min-w-[250px] relative">
            <Input
              type="search"
              placeholder="Search for laptops..."
              className="w-full pr-24 bg-white text-foreground"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              data-testid="input-search"
            />
            <Button
              size="sm"
              className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full"
              onClick={handleSearch}
              data-testid="button-search"
            >
              <Search className="w-4 h-4 mr-1" />
              Search
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              onClick={onLoginClick}
              data-testid="button-login"
            >
              Login
            </Button>
            <Button
              variant="outline"
              className="bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary"
              onClick={onRegisterClick}
              data-testid="button-register"
            >
              Register
            </Button>
            <Button
              className="bg-orange-600 text-white hover:bg-orange-700 border-orange-600"
              onClick={onSellerClick}
              data-testid="button-become-seller"
            >
              Become a Seller
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="relative text-primary-foreground hover:bg-primary-foreground/20"
              data-testid="button-cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <Badge 
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-orange-600 text-white text-xs"
                  data-testid="badge-cart-count"
                >
                  {cartItemCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
