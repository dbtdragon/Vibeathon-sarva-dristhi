import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Info } from "lucide-react";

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
}: ProductCardProps) {
  return (
    <Card 
      className="overflow-hidden transition-all hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
      data-testid={`card-product-${id}`}
    >
      <div className="relative h-[250px] bg-muted">
        <img
          src={image}
          alt={`${brand} ${name}`}
          className="w-full h-full object-cover"
          data-testid={`img-product-${id}`}
        />
      </div>
      <CardContent className="p-6">
        <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2" data-testid={`text-brand-${id}`}>
          {brand}
        </p>
        <h3 className="text-xl font-semibold mb-2" data-testid={`text-name-${id}`}>
          {name}
        </h3>
        <div className="text-sm text-muted-foreground space-y-1" data-testid={`text-specs-${id}`}>
          <p>{processor}</p>
          <p>{ram} RAM • {storage}</p>
        </div>
        <p className="text-3xl font-bold text-primary mt-4" data-testid={`text-price-${id}`}>
          ${price}
        </p>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex gap-3">
        <Button
          className="flex-1"
          onClick={() => onAddToCart(id)}
          data-testid={`button-add-cart-${id}`}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => onViewDetails(id)}
          data-testid={`button-details-${id}`}
        >
          <Info className="w-4 h-4 mr-2" />
          Details
        </Button>
      </CardFooter>
    </Card>
  );
}
