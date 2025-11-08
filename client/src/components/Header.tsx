import { Button } from "@/components/ui/button";
import { ShoppingCart, Laptop, User, UserCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import SearchBar from "./SearchBar";
import ThemeSelector from "./ThemeSelector";
import ScreenReaderToggle from "./ScreenReaderToggle";
import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { User as UserType } from "@shared/schema";

interface HeaderProps {
  onLoginClick: () => void;
  onRegisterClick: () => void;
  onProfileClick: () => void;
  onSellerClick: () => void;
  onCartClick: () => void;
  onSearch: (query: string) => void;
  cartItemCount?: number;
  searchSuggestions?: string[];
}

export default function Header({ 
  onLoginClick,
  onRegisterClick,
  onProfileClick,
  onSellerClick,
  onCartClick,
  onSearch,
  cartItemCount = 0,
  searchSuggestions = []
}: HeaderProps) {
  const { user: rawUser, isAuthenticated } = useAuth();
  const user = rawUser as UserType | undefined;
  return (
    <header 
      className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-b shadow-sm"
      role="banner"
      aria-label="Main site header"
    >
      <div className="max-w-[1400px] mx-auto px-6 py-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-8 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-md" aria-hidden="true">
                <Laptop className="w-5 h-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold" data-testid="text-logo">
                Vibeazon
              </h1>
            </div>

            <SearchBar 
              onSearch={onSearch}
              suggestions={searchSuggestions}
            />

            <nav className="flex items-center gap-3" role="navigation" aria-label="User actions">
              {isAuthenticated ? (
                <>
                  <Button
                    variant="ghost"
                    onClick={onProfileClick}
                    data-testid="button-profile"
                    className="rounded-md flex items-center gap-2 px-3"
                    aria-label="View your profile"
                  >
                    <Avatar className="w-7 h-7">
                      <AvatarImage 
                        src={user?.profileImageUrl || undefined} 
                        alt={user?.firstName || "User"}
                        className="object-cover"
                      />
                      <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                        {user?.firstName?.[0] || user?.email?.[0] || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium hidden md:inline">
                      {user?.firstName || "Profile"}
                    </span>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => window.open('/seller-application', '_blank')}
                    data-testid="button-become-seller"
                    className="rounded-xl px-5"
                    aria-label="Become a seller on Vibeazon"
                  >
                    Sell
                  </Button>
                </>
              ) : (
                <>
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
                    onClick={() => window.open('/seller-application', '_blank')}
                    data-testid="button-become-seller"
                    className="rounded-xl px-5"
                    aria-label="Become a seller on Vibeazon"
                  >
                    Sell
                  </Button>
                </>
              )}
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
          
          {/* Screen Reader Toggle and Theme Selector - on separate line */}
          <div className="flex justify-center gap-3">
            <ScreenReaderToggle />
            <ThemeSelector />
          </div>
        </div>
      </div>
    </header>
  );
}
