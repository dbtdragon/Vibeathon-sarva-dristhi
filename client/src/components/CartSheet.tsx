import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { X, ShoppingBag, Minus, Plus, Trash2 } from "lucide-react";
import { formatINR } from "@shared/currency";
import { Badge } from "@/components/ui/badge";

export interface CartItem {
  id: string;
  name: string;
  brand: string;
  price: string;
  image: string;
  quantity: number;
}

interface CartSheetProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

export default function CartSheet({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartSheetProps) {
  const subtotal = items.reduce((sum, item) => sum + parseFloat(item.price) * item.quantity, 0);
  const shipping = subtotal > 50000 / 83 ? 0 : 40; // Free shipping above ₹50,000
  const total = subtotal + shipping;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col p-0 bg-gradient-to-b from-background to-muted/20">
        <SheetHeader className="px-6 py-5 border-b bg-gradient-to-r from-primary/5 to-purple-500/5">
          <div className="flex items-center justify-between">
            <div>
              <SheetTitle className="text-2xl font-bold gradient-text flex items-center gap-3">
                <ShoppingBag className="w-6 h-6" aria-hidden="true" />
                Shopping Cart
              </SheetTitle>
              <SheetDescription className="text-base mt-1">
                {items.length} {items.length === 1 ? 'item' : 'items'} in your cart
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <ShoppingBag className="w-20 h-20 text-muted-foreground/30 mb-4" aria-hidden="true" />
            <h3 className="text-xl font-semibold mb-2">Your cart is empty</h3>
            <p className="text-muted-foreground mb-6">
              Add some laptops to get started!
            </p>
            <Button onClick={onClose} className="rounded-full">
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 rounded-xl border-2 bg-card hover:border-primary/30 transition-all duration-300 group"
                  data-testid={`cart-item-${item.id}`}
                >
                  <img
                    src={item.image}
                    alt={`${item.brand} ${item.name}`}
                    className="w-24 h-24 object-cover rounded-lg bg-muted"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <p className="text-xs text-primary/80 font-bold uppercase tracking-wider">
                          {item.brand}
                        </p>
                        <h4 className="font-semibold text-sm leading-tight mt-1">
                          {item.name}
                        </h4>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 rounded-full text-destructive hover:bg-destructive/10"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name} from cart`}
                        data-testid={`button-remove-${item.id}`}
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </Button>
                    </div>
                    <p className="text-lg font-bold gradient-text mb-3">
                      {formatINR(item.price)}
                    </p>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 rounded-full"
                        onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                        data-testid={`button-decrease-${item.id}`}
                      >
                        <Minus className="w-3 h-3" aria-hidden="true" />
                      </Button>
                      <span className="w-12 text-center font-semibold" data-testid={`quantity-${item.id}`}>
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 rounded-full"
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        disabled={item.quantity >= 10}
                        aria-label="Increase quantity"
                        data-testid={`button-increase-${item.id}`}
                      >
                        <Plus className="w-3 h-3" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t bg-gradient-to-b from-muted/20 to-background p-6 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">{formatINR(subtotal.toString())}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  {shipping === 0 ? (
                    <Badge variant="secondary" className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-0">
                      FREE
                    </Badge>
                  ) : (
                    <span className="font-medium">{formatINR(shipping.toString())}</span>
                  )}
                </div>
                <div className="flex justify-between text-lg font-bold pt-2 border-t">
                  <span>Total</span>
                  <span className="gradient-text text-2xl">{formatINR(total.toString())}</span>
                </div>
              </div>

              {shipping > 0 && (
                <p className="text-xs text-muted-foreground text-center">
                  Add ₹{formatINR(((50000 / 83) - subtotal).toString())} more for FREE shipping! 🎉
                </p>
              )}

              <Button
                className="w-full h-12 rounded-full text-base font-semibold bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
                onClick={onCheckout}
                data-testid="button-proceed-checkout"
              >
                Proceed to Checkout
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
