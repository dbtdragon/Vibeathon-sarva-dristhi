import ProductCard from '../ProductCard';
import gamingImage from '@assets/generated_images/Gaming_laptop_product_shot_e2299e0f.png';

export default function ProductCardExample() {
  return (
    <div className="max-w-sm">
      <ProductCard
        id="1"
        brand="ASUS"
        name="ROG Strix Gaming Laptop"
        processor="Intel Core i7-12700H"
        ram="16GB DDR5"
        storage="512GB NVMe SSD"
        price="1299.99"
        image={gamingImage}
        rating={4.8}
        isNew={true}
        onAddToCart={(id) => console.log('Add to cart:', id)}
        onViewDetails={(id) => console.log('View details:', id)}
      />
    </div>
  );
}
