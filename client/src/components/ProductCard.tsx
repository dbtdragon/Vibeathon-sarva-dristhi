import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Eye, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatINR, convertToINR } from "@shared/currency";

export interface ProductCardProps {
  id: string;
  brand: string;
  name: string;
  processor: string;
  ram: string;
  storage: string;
  price: string;
  image: string;
  onAddToCart: (id: string) => void;
  onViewDetails: (id: string) => void;
  rating?: number;
  isNew?: boolean;
}

export default function ProductCard({
  id,
  brand,
  name,
  processor,
  ram,
  storage,
  price,
  image,
  onAddToCart,
  onViewDetails,
  rating = 4.5,
  isNew = false,
}: ProductCardProps) {
  const priceInINR = formatINR(price);
  const originalPrice = formatINR(parseFloat(price) * 1.2);

  return (
    <Card 
      className="group overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-4 border-2 hover:border-primary/50 backdrop-blur-sm bg-card/95 animate-scale-in"
      data-testid={`card-product-${id}`}
      role="article"
      aria-label={`${brand} ${name} laptop`}
    >
      <div className="relative h-[280px] bg-gradient-to-br from-primary/5 via-purple-500/5 to-muted overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <img
          src={image}
          alt={`${brand} ${name} laptop - ${processor}, ${ram} RAM, ${storage} storage`}
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
          data-testid={`img-product-${id}`}
        />
        {isNew && (
          <Badge className="absolute top-4 right-4 bg-gradient-to-r from-primary to-purple-600 text-primary-foreground shadow-lg animate-pulse border-0" aria-label="New arrival">
            ✨ NEW
          </Badge>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center pb-8">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onViewDetails(id)}
            className="rounded-full shadow-xl hover:scale-110 transition-transform duration-300 bg-white/95 backdrop-blur-md"
            data-testid={`button-quick-view-${id}`}
            aria-label={`Quick view ${brand} ${name}`}
          >
            <Eye className="w-4 h-4 mr-2" aria-hidden="true" />
            Quick View
          </Button>
        </div>
      </div>
      
      <CardContent className="p-6 space-y-3 bg-gradient-to-b from-transparent to-muted/20">
        <div className="flex items-center justify-between">
          <p className="text-xs text-primary/80 uppercase tracking-widest font-bold" data-testid={`text-brand-${id}`}>
            {brand}
          </p>
          <div className="flex items-center gap-1 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded-full" role="img" aria-label={`Customer rating: ${rating} out of 5 stars`}>
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
            <span className="text-sm font-bold text-yellow-700 dark:text-yellow-400">{rating}</span>
          </div>
        </div>
        
        <h3 className="text-lg font-bold leading-tight group-hover:text-primary transition-colors duration-300" data-testid={`text-name-${id}`}>
          {name}
        </h3>
        
        <div className="text-sm text-muted-foreground space-y-1.5" data-testid={`text-specs-${id}`}>
          <p className="truncate flex items-center gap-2" aria-label={`Processor: ${processor}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-primary/60" />
            {processor}
          </p>
          <p className="flex items-center gap-2" aria-label={`Memory and storage: ${ram}, ${storage}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500/60" />
            {ram} • {storage}
          </p>
        </div>
        
        <div className="flex items-baseline gap-2 pt-3">
          <span className="text-3xl font-bold gradient-text" data-testid={`text-price-${id}`} aria-label={`Current price ${priceInINR}`}>
            {priceInINR}
          </span>
          <span className="text-sm text-muted-foreground line-through" aria-label={`Original price ${originalPrice}`}>
            {originalPrice}
          </span>
          <Badge variant="secondary" className="ml-auto text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-0">
            Save 20%
          </Badge>
        </div>
      </CardContent>
      
      <CardFooter className="p-6 pt-0">
        <Button
          className="w-full rounded-full h-12 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary hover:shadow-lg hover:scale-[1.02] transition-all duration-300 font-semibold text-base shadow-md"
          onClick={() => onAddToCart(id)}
          data-testid={`button-add-cart-${id}`}
          aria-label={`Add ${brand} ${name} to shopping cart, price ${priceInINR}`}
        >
          <ShoppingCart className="w-5 h-5 mr-2" aria-hidden="true" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
