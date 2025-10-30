import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Monitor, Laptop, Server } from "lucide-react";
import desktopImage from "@/assets/gaming-desktop.jpg";
import laptopImage from "@/assets/gaming-laptop.jpg";

const Computers = () => {
  const products = [
    {
      id: "comp-1",
      name: "PowerSpec G900 Gaming Desktop - RTX 4080",
      price: 1999.99,
      originalPrice: 2499.99,
      rating: 4.8,
      reviews: 145,
      image: desktopImage,
      badge: "STAFF PICK",
    },
    {
      id: "comp-2",
      name: "Dell XPS 15 Laptop - Intel Core i7, 32GB RAM",
      price: 1799.99,
      rating: 4.7,
      reviews: 289,
      image: laptopImage,
    },
    {
      id: "comp-3",
      name: "ASUS ROG Zephyrus Gaming Laptop - RTX 4070",
      price: 1599.99,
      originalPrice: 1899.99,
      rating: 4.9,
      reviews: 234,
      image: laptopImage,
      badge: "HOT DEAL",
    },
    {
      id: "comp-4",
      name: "Custom Workstation - Ryzen 9, 64GB RAM",
      price: 2299.99,
      rating: 4.6,
      reviews: 78,
      image: desktopImage,
    },
    {
      id: "comp-5",
      name: "HP Pavilion All-in-One Desktop",
      price: 899.99,
      originalPrice: 1099.99,
      rating: 4.5,
      reviews: 167,
      image: desktopImage,
    },
    {
      id: "comp-6",
      name: "Lenovo ThinkPad X1 Carbon Business Laptop",
      price: 1499.99,
      rating: 4.8,
      reviews: 312,
      image: laptopImage,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Computers & Laptops</h1>
          <p className="text-2xl mb-8">Pre-built systems ready for work, gaming, and everything in between</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Categories */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Shop by Type</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card rounded-lg p-8 border border-border hover:shadow-lg transition-shadow cursor-pointer group">
              <Monitor className="h-16 w-16 mx-auto mb-4 text-accent group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold text-center mb-2">Gaming Desktops</h3>
              <p className="text-center text-muted-foreground mb-4">
                Pre-built gaming rigs with powerful graphics
              </p>
              <p className="text-center text-accent font-semibold">Starting at $799</p>
            </div>
            <div className="bg-card rounded-lg p-8 border border-border hover:shadow-lg transition-shadow cursor-pointer group">
              <Laptop className="h-16 w-16 mx-auto mb-4 text-accent group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold text-center mb-2">Laptops</h3>
              <p className="text-center text-muted-foreground mb-4">Portable power for work and play</p>
              <p className="text-center text-accent font-semibold">Starting at $599</p>
            </div>
            <div className="bg-card rounded-lg p-8 border border-border hover:shadow-lg transition-shadow cursor-pointer group">
              <Server className="h-16 w-16 mx-auto mb-4 text-accent group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold text-center mb-2">Workstations</h3>
              <p className="text-center text-muted-foreground mb-4">Professional systems for content creation</p>
              <p className="text-center text-accent font-semibold">Starting at $1,299</p>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Featured Systems</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>

        {/* Custom Build CTA */}
        <section className="bg-gradient-to-r from-accent to-accent/80 rounded-2xl p-12 text-center text-accent-foreground">
          <h2 className="text-4xl font-bold mb-4">Want a Custom Build?</h2>
          <p className="text-xl mb-8">
            Our experts can help you design and build the perfect system for your needs
          </p>
          <button className="bg-white text-accent hover:bg-white/90 px-8 py-4 rounded-lg font-bold text-lg transition-colors">
            Start Custom Build
          </button>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default Computers;
