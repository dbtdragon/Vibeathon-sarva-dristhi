import { Button } from "@/components/ui/button";
import { ShoppingCart, Laptop, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import SearchBar from "./SearchBar";

interface HeaderProps {
  onLoginClick: () => void;
  onRegisterClick: () => void;
  onSellerClick: () => void;
  onCartClick: () => void;
  onSearch: (query: string) => void;
  cartItemCount?: number;
  searchSuggestions?: string[];
}

export default function Header({ 
  onLoginClick, 
  onRegisterClick, 
  onSellerClick,
  onCartClick,
  onSearch,
  cartItemCount = 0,
  searchSuggestions = []
}: HeaderProps) {
  return (
    <header 
      className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-b shadow-sm"
      role="banner"
      aria-label="Main site header"
    >
      <div className="max-w-[1400px] mx-auto px-6 py-4">
        <div className="flex items-center gap-8 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-2 rounded-md" aria-hidden="true">
              <Laptop className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold" data-testid="text-logo">
              TechLaptop
            </h1>
          </div>

          <SearchBar 
            onSearch={onSearch}
            suggestions={searchSuggestions}
          />

          <nav className="flex items-center gap-3" role="navigation" aria-label="User actions">
            <Button
              variant="ghost"
              size="icon"
              onClick={onLoginClick}
              data-testid="button-login"
              className="rounded-md"
              aria-label="Login to your account"
            >
              <User className="w-5 h-5" aria-hidden="true" />
            </Button>
            <Button
              onClick={onRegisterClick}
              data-testid="button-register"
              className="rounded-md px-5"
              aria-label="Sign up for new account"
            >
              Sign Up
            </Button>
            <Button
              variant="outline"
              onClick={onSellerClick}
              data-testid="button-become-seller"
              className="rounded-md px-5"
              aria-label="Become a seller on TechLaptop"
            >
              Sell
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={onCartClick}
              className="relative rounded-md"
              data-testid="button-cart"
              aria-label={cartItemCount > 0 ? `Shopping cart with ${cartItemCount} items` : 'Shopping cart, empty'}
            >
              <ShoppingCart className="w-5 h-5" aria-hidden="true" />
              {cartItemCount > 0 && (
                <Badge 
                  className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 bg-primary text-primary-foreground text-xs rounded-full"
                  data-testid="badge-cart-count"
                  aria-hidden="true"
                >
                  {cartItemCount}
                </Badge>
              )}
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
