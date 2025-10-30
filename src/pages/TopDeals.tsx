import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Clock } from "lucide-react";
import gpuImage from "@/assets/gpu-rtx.jpg";
import cpuImage from "@/assets/cpu-amd.jpg";
import ramImage from "@/assets/ram-rgb.jpg";
import ssdImage from "@/assets/ssd-nvme.jpg";
import monitorImage from "@/assets/gaming-monitor.jpg";
import mouseImage from "@/assets/gaming-mouse.jpg";

const TopDeals = () => {
  const productImages = [gpuImage, cpuImage, ramImage, ssdImage, monitorImage, mouseImage];
  
  const dealProducts = Array.from({ length: 9 }, (_, i) => ({
    id: `deal-${i + 1}`,
    name: `Amazing Deal Product ${i + 1} - Limited Time Offer`,
    price: 199.99 + i * 30,
    originalPrice: 299.99 + i * 40,
    rating: 4.5 + Math.random() * 0.5,
    reviews: Math.floor(Math.random() * 500) + 100,
    image: productImages[i % productImages.length],
    badge: i % 2 === 0 ? "FLASH SALE" : "MEMBER DEAL",
  }));

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-sale to-orange-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Today's Top Deals</h1>
          <p className="text-2xl mb-6">Save up to 70% on select items</p>
          <div className="flex items-center justify-center gap-2 text-xl">
            <Clock className="h-6 w-6" />
            <span>Deals end in: 23h 45m 12s</span>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Flash Deals */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">⚡ Flash Deals</h2>
              <p className="text-muted-foreground">Hurry! Limited quantities available</p>
            </div>
            <div className="bg-sale text-sale-foreground px-6 py-3 rounded-lg font-bold text-lg">
              Up to 70% OFF
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dealProducts.slice(0, 6).map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>

        {/* Member Exclusive Deals */}
        <section className="bg-accent/10 rounded-2xl p-8 mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">🌟 Member Exclusive Deals</h2>
              <p className="text-muted-foreground">Special prices for our valued members</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dealProducts.slice(6).map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>

        {/* Deal Categories */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Deals by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {["Gaming", "Laptops", "Components", "Accessories"].map((category) => (
              <div
                key={category}
                className="bg-card rounded-lg p-8 text-center border border-border hover:shadow-lg transition-shadow cursor-pointer group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">🎯</div>
                <h3 className="text-xl font-bold mb-2">{category}</h3>
                <p className="text-sale font-semibold">View Deals →</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default TopDeals;
