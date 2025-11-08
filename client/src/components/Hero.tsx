import heroImage from '@assets/generated_images/Hero_laptop_workspace_image_d6a13904.png';

export default function Hero() {
  return (
    <div className="relative h-[60vh] min-h-[500px] w-full overflow-hidden rounded-xl">
      <img 
        src={heroImage} 
        alt="Premium laptop workspace" 
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/30" />
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
        <h1 
          className="text-5xl md:text-6xl font-bold text-white mb-4"
          data-testid="text-hero-title"
        >
          Find Your Perfect Laptop
        </h1>
        <p 
          className="text-xl md:text-2xl text-white/90 mb-8"
          data-testid="text-hero-subtitle"
        >
          Premium laptops at the best prices
        </p>
      </div>
    </div>
  );
}
