import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/contexts/CartContext";
import { ScreenReader } from "@/components/ScreenReader";
import { LongPressDetector } from "@/components/LongPressDetector";
import Landing from "@/pages/Landing";
import Home from "@/pages/Home";
import Checkout from "@/pages/Checkout";
import Profile from "@/pages/Profile";
import SellerApplication from "@/pages/SellerApplication";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/shop" component={Home} />
      <Route path="/checkout" component={Checkout} />
      <Route path="/profile" component={Profile} />
      <Route path="/seller-application" component={SellerApplication} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CartProvider>
          <ScreenReader>
            <LongPressDetector>
              <Toaster />
              <Router />
            </LongPressDetector>
          </ScreenReader>
        </CartProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
