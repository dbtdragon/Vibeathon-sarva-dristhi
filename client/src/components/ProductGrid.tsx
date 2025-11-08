import ProductCard, { type ProductCardProps } from "./ProductCard";

interface ProductGridProps {
  products: Omit<ProductCardProps, 'onAddToCart' | 'onViewDetails'>[];
  onAddToCart: (id: string) => void;
  onViewDetails: (id: string) => void;
}

export default function ProductGrid({ products, onAddToCart, onViewDetails }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-2xl text-muted-foreground" data-testid="text-no-products">
          No laptops found matching your criteria
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          {...product}
          onAddToCart={onAddToCart}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
}
