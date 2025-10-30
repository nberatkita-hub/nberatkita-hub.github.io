import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Cpu, Monitor, Keyboard, HardDrive, Laptop, Smartphone } from "lucide-react";
import { useState } from "react";
import gpuImage from "@/assets/gpu-rtx.jpg";
import cpuImage from "@/assets/cpu-amd.jpg";
import ramImage from "@/assets/ram-rgb.jpg";
import ssdImage from "@/assets/ssd-nvme.jpg";
import monitorImage from "@/assets/gaming-monitor.jpg";
import mouseImage from "@/assets/gaming-mouse.jpg";

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      title: "Gaming Laptops on Sale",
      subtitle: "Up to $500 off select models",
      price: "$1,099.99",
      originalPrice: "$1,699.99",
      cta: "Shop Now",
      bgColor: "from-blue-600 to-purple-700",
    },
    {
      title: "Build Your Dream PC",
      subtitle: "Premium components at unbeatable prices",
      price: "$749.99",
      originalPrice: "$999.99",
      cta: "View Deals",
      bgColor: "from-green-600 to-teal-700",
    },
    {
      title: "Apple Products",
      subtitle: "Latest MacBooks, iPads, and more",
      price: "From $999",
      originalPrice: "",
      cta: "Explore Apple",
      bgColor: "from-gray-700 to-gray-900",
    },
  ];

  const categories = [
    { name: "PC Parts", icon: Cpu, link: "/pc-parts" },
    { name: "Laptops", icon: Laptop, link: "/computers" },
    { name: "Monitors", icon: Monitor, link: "/products" },
    { name: "Keyboards", icon: Keyboard, link: "/products" },
    { name: "Storage", icon: HardDrive, link: "/products" },
    { name: "Mobile", icon: Smartphone, link: "/apple" },
  ];

  const featuredProducts = [
    {
      id: "1",
      name: "ASUS ROG Strix GeForce RTX 4070 Ti Graphics Card",
      price: 799.99,
      originalPrice: 899.99,
      rating: 4.5,
      reviews: 128,
      image: gpuImage,
      badge: "HOT DEAL",
    },
    {
      id: "2",
      name: "AMD Ryzen 9 7950X 16-Core Processor",
      price: 549.99,
      originalPrice: 699.99,
      rating: 5,
      reviews: 89,
      image: cpuImage,
      badge: "SAVE $150",
    },
    {
      id: "3",
      name: "Samsung 980 PRO 2TB NVMe M.2 SSD",
      price: 189.99,
      originalPrice: 249.99,
      rating: 4.8,
      reviews: 342,
      image: ssdImage,
    },
    {
      id: "4",
      name: "Corsair Vengeance RGB 32GB DDR5 RAM",
      price: 139.99,
      originalPrice: 179.99,
      rating: 4.6,
      reviews: 203,
      image: ramImage,
    },
    {
      id: "5",
      name: "LG 27 4K UHD Gaming Monitor",
      price: 449.99,
      originalPrice: 599.99,
      rating: 4.7,
      reviews: 156,
      image: monitorImage,
      badge: "MEMBER DEAL",
    },
    {
      id: "6",
      name: "Logitech G Pro X Superlight Gaming Mouse",
      price: 129.99,
      rating: 4.9,
      reviews: 421,
      image: mouseImage,
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Carousel */}
      <section className="relative h-[500px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-transform duration-500 ease-in-out ${
              index === currentSlide ? "translate-x-0" : index < currentSlide ? "-translate-x-full" : "translate-x-full"
            }`}
          >
            <div className={`h-full bg-gradient-to-r ${slide.bgColor} flex items-center justify-center text-white`}>
              <div className="container mx-auto px-4">
                <div className="max-w-2xl">
                  <h1 className="text-5xl font-bold mb-4">{slide.title}</h1>
                  <p className="text-2xl mb-6">{slide.subtitle}</p>
                  <div className="flex items-baseline gap-4 mb-8">
                    <span className="text-4xl font-bold">{slide.price}</span>
                    {slide.originalPrice && (
                      <span className="text-2xl line-through opacity-70">{slide.originalPrice}</span>
                    )}
                  </div>
                  <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8">
                    {slide.cta}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-colors"
        >
          <ChevronLeft className="h-8 w-8 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-colors"
        >
          <ChevronRight className="h-8 w-8 text-white" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? "bg-white w-8" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <Link key={category.name} to={category.link}>
              <div className="bg-card rounded-lg p-6 text-center hover:shadow-lg transition-shadow border border-border cursor-pointer group">
                <category.icon className="h-12 w-12 mx-auto mb-3 text-accent group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-foreground">{category.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Top Deals For You</h2>
          <Link to="/top-deals">
            <Button variant="outline">View All Deals</Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="bg-gradient-to-r from-accent to-accent/80 text-accent-foreground py-16 my-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Become a Member Today</h2>
          <p className="text-xl mb-8">Get exclusive deals, free shipping, and more!</p>
          <Button size="lg" variant="secondary" className="bg-white text-accent hover:bg-white/90">
            Join Now - It's Free
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
