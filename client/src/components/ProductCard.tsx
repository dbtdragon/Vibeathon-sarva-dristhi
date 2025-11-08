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
      className="group overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-3 border-2"
      data-testid={`card-product-${id}`}
      role="article"
      aria-label={`${brand} ${name} laptop`}
    >
      <div className="relative h-[280px] bg-gradient-to-br from-muted to-muted/50 overflow-hidden">
        <img
          src={image}
          alt={`${brand} ${name} laptop - ${processor}, ${ram} RAM, ${storage} storage`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          data-testid={`img-product-${id}`}
        />
        {isNew && (
          <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground" aria-label="New arrival">
            NEW
          </Badge>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onViewDetails(id)}
            className="rounded-full"
            data-testid={`button-quick-view-${id}`}
            aria-label={`Quick view ${brand} ${name}`}
          >
            <Eye className="w-4 h-4 mr-2" aria-hidden="true" />
            Quick View
          </Button>
        </div>
      </div>
      
      <CardContent className="p-6 space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold" data-testid={`text-brand-${id}`}>
            {brand}
          </p>
          <div className="flex items-center gap-1" role="img" aria-label={`Customer rating: ${rating} out of 5 stars`}>
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
            <span className="text-sm font-medium">{rating}</span>
          </div>
        </div>
        
        <h3 className="text-lg font-bold leading-tight" data-testid={`text-name-${id}`}>
          {name}
        </h3>
        
        <div className="text-sm text-muted-foreground space-y-1" data-testid={`text-specs-${id}`}>
          <p className="truncate" aria-label={`Processor: ${processor}`}>{processor}</p>
          <p aria-label={`Memory and storage: ${ram}, ${storage}`}>{ram} • {storage}</p>
        </div>
        
        <div className="flex items-baseline gap-2 pt-2">
          <span className="text-3xl font-bold text-primary" data-testid={`text-price-${id}`} aria-label={`Current price ${priceInINR}`}>
            {priceInINR}
          </span>
          <span className="text-sm text-muted-foreground line-through" aria-label={`Original price ${originalPrice}`}>
            {originalPrice}
          </span>
        </div>
      </CardContent>
      
      <CardFooter className="p-6 pt-0">
        <Button
          className="w-full rounded-full h-11"
          onClick={() => onAddToCart(id)}
          data-testid={`button-add-cart-${id}`}
          aria-label={`Add ${brand} ${name} to shopping cart, price ${priceInINR}`}
        >
          <ShoppingCart className="w-4 h-4 mr-2" aria-hidden="true" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
