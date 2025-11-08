import ProductGrid from '../ProductGrid';
import gamingImage from '@assets/generated_images/Gaming_laptop_product_shot_e2299e0f.png';
import ultrabookImage from '@assets/generated_images/Ultrabook_product_shot_72e6aed2.png';
import businessImage from '@assets/generated_images/Business_laptop_product_shot_3893d3d3.png';

export default function ProductGridExample() {
  const products = [
    {
      id: "1",
      brand: "ASUS",
      name: "ROG Strix Gaming",
      processor: "Intel Core i7-12700H",
      ram: "16GB DDR5",
      storage: "512GB SSD",
      price: "1299.99",
      image: gamingImage,
    },
    {
      id: "2",
      brand: "Dell",
      name: "XPS 13 Plus",
      processor: "Intel Core i5-1240P",
      ram: "16GB LPDDR5",
      storage: "512GB SSD",
      price: "1099.99",
      image: ultrabookImage,
    },
    {
      id: "3",
      brand: "Lenovo",
      name: "ThinkPad X1 Carbon",
      processor: "Intel Core i7-1260P",
      ram: "16GB",
      storage: "1TB SSD",
      price: "1499.99",
      image: businessImage,
    },
  ];

  return (
    <ProductGrid
      products={products}
      onAddToCart={(id) => console.log('Add to cart:', id)}
      onViewDetails={(id) => console.log('View details:', id)}
    />
  );
}
