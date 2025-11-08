import { Button } from "@/components/ui/button";
import { ShoppingCart, Laptop, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import SearchBar from "./SearchBar";

interface HeaderProps {
  onLoginClick: () => void;
  onRegisterClick: () => void;
  onSellerClick: () => void;
  onSearch: (query: string) => void;
  cartItemCount?: number;
  searchSuggestions?: string[];
}

export default function Header({ 
  onLoginClick, 
  onRegisterClick, 
  onSellerClick,
  onSearch,
  cartItemCount = 0,
  searchSuggestions = []
}: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-b shadow-sm">
      <div className="max-w-[1400px] mx-auto px-6 py-4">
        <div className="flex items-center gap-8 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-2 rounded-xl">
              <Laptop className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent" data-testid="text-logo">
              TechLaptop
            </span>
          </div>

          <SearchBar 
            onSearch={onSearch}
            suggestions={searchSuggestions}
          />

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={onLoginClick}
              data-testid="button-login"
              className="rounded-full"
            >
              <User className="w-5 h-5" />
            </Button>
            <Button
              onClick={onRegisterClick}
              data-testid="button-register"
              className="rounded-full px-6"
            >
              Sign Up
            </Button>
            <Button
              variant="outline"
              onClick={onSellerClick}
              data-testid="button-become-seller"
              className="rounded-full px-6 border-2"
            >
              Sell
            </Button>
            <Button
              size="icon"
              variant="outline"
              className="relative rounded-full border-2"
              data-testid="button-cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <Badge 
                  className="absolute -top-2 -right-2 h-6 w-6 flex items-center justify-center p-0 bg-primary text-primary-foreground text-xs rounded-full"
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
