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
            <div className="bg-primary p-2 rounded-xl" aria-hidden="true">
              <Laptop className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent" data-testid="text-logo">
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
              className="rounded-full"
              aria-label="Login to your account"
            >
              <User className="w-5 h-5" aria-hidden="true" />
            </Button>
            <Button
              onClick={onRegisterClick}
              data-testid="button-register"
              className="rounded-full px-6"
              aria-label="Sign up for new account"
            >
              Sign Up
            </Button>
            <Button
              variant="outline"
              onClick={onSellerClick}
              data-testid="button-become-seller"
              className="rounded-full px-6 border-2"
              aria-label="Become a seller on TechLaptop"
            >
              Sell
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={onCartClick}
              className="relative rounded-full border-2 hover:border-primary/50 transition-all duration-300"
              data-testid="button-cart"
              aria-label={cartItemCount > 0 ? `Shopping cart with ${cartItemCount} items` : 'Shopping cart, empty'}
            >
              <ShoppingCart className="w-5 h-5" aria-hidden="true" />
              {cartItemCount > 0 && (
                <Badge 
                  className="absolute -top-2 -right-2 h-6 w-6 flex items-center justify-center p-0 bg-gradient-to-r from-primary to-purple-600 text-primary-foreground text-xs rounded-full animate-pulse shadow-lg"
                  data-testid="badge-cart-count"
                  aria-hidden="true"
                  style={{ animationDuration: '2s' }}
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
