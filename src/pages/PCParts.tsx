import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Cpu, HardDrive, MemoryStick, Fan, Zap, Box } from "lucide-react";
import { Link } from "react-router-dom";
import gpuImage from "@/assets/gpu-rtx.jpg";
import cpuImage from "@/assets/cpu-amd.jpg";
import ramImage from "@/assets/ram-rgb.jpg";
import ssdImage from "@/assets/ssd-nvme.jpg";
import coolingImage from "@/assets/pc-cooling.jpg";
import desktopImage from "@/assets/gaming-desktop.jpg";

const PCParts = () => {
  const categories = [
    { name: "Processors", icon: Cpu, count: 145 },
    { name: "Graphics Cards", icon: Zap, count: 89 },
    { name: "Memory (RAM)", icon: MemoryStick, count: 234 },
    { name: "Storage", icon: HardDrive, count: 312 },
    { name: "Cooling", icon: Fan, count: 156 },
    { name: "Cases", icon: Box, count: 98 },
  ];

  const products = [
    {
      id: "pc-1",
      name: "Intel Core i9-14900K Processor",
      price: 589.99,
      originalPrice: 649.99,
      rating: 4.8,
      reviews: 234,
      image: cpuImage,
      badge: "BEST SELLER",
    },
    {
      id: "pc-2",
      name: "NVIDIA GeForce RTX 4090 24GB",
      price: 1599.99,
      originalPrice: 1799.99,
      rating: 4.9,
      reviews: 567,
      image: gpuImage,
      badge: "TOP RATED",
    },
    {
      id: "pc-3",
      name: "G.Skill Trident Z5 RGB 64GB DDR5",
      price: 299.99,
      rating: 4.7,
      reviews: 189,
      image: ramImage,
    },
    {
      id: "pc-4",
      name: "Samsung 990 PRO 4TB NVMe SSD",
      price: 449.99,
      originalPrice: 549.99,
      rating: 4.8,
      reviews: 421,
      image: ssdImage,
    },
    {
      id: "pc-5",
      name: "NZXT Kraken X73 RGB CPU Cooler",
      price: 179.99,
      rating: 4.6,
      reviews: 298,
      image: coolingImage,
    },
    {
      id: "pc-6",
      name: "Corsair 5000D Airflow PC Case",
      price: 169.99,
      originalPrice: 199.99,
      rating: 4.7,
      reviews: 156,
      image: desktopImage,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">PC Parts & Components</h1>
          <p className="text-2xl mb-8">Build your dream PC with premium components</p>
          <div className="flex gap-4">
            <Link
              to="/products"
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 rounded-lg font-semibold inline-block transition-colors"
            >
              Browse All Parts
            </Link>
            <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-lg font-semibold inline-block transition-colors border border-white/30">
              PC Builder Tool
            </button>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Categories Grid */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Shop by Component</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category) => (
              <div
                key={category.name}
                className="bg-card rounded-lg p-6 text-center hover:shadow-lg transition-shadow border border-border cursor-pointer group"
              >
                <category.icon className="h-12 w-12 mx-auto mb-3 text-accent group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-foreground mb-1">{category.name}</h3>
                <p className="text-sm text-muted-foreground">{category.count} items</p>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Featured Components</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>

        {/* Build Guides */}
        <section className="bg-muted rounded-2xl p-8">
          <h2 className="text-3xl font-bold mb-6">Need Help Building?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3">Budget Build</h3>
              <p className="text-muted-foreground mb-4">Perfect for 1080p gaming and everyday tasks</p>
              <p className="text-2xl font-bold text-accent mb-4">~$800</p>
              <button className="text-accent hover:underline font-semibold">View Guide →</button>
            </div>
            <div className="bg-card p-6 rounded-lg border-2 border-accent">
              <div className="text-xs font-bold text-accent mb-2">MOST POPULAR</div>
              <h3 className="text-xl font-bold mb-3">Performance Build</h3>
              <p className="text-muted-foreground mb-4">High-end gaming at 1440p and content creation</p>
              <p className="text-2xl font-bold text-accent mb-4">~$1,500</p>
              <button className="text-accent hover:underline font-semibold">View Guide →</button>
            </div>
            <div className="bg-card p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3">Enthusiast Build</h3>
              <p className="text-muted-foreground mb-4">Ultimate 4K gaming and professional workloads</p>
              <p className="text-2xl font-bold text-accent mb-4">~$3,000</p>
              <button className="text-accent hover:underline font-semibold">View Guide →</button>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default PCParts;
