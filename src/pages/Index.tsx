import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Cpu, Monitor, Keyboard, HardDrive, Laptop, Smartphone } from "lucide-react";
import { useState } from "react";
import { products } from "@/lib/products";
import laptopImage from "@/assets/gaming-laptop.jpg";
import desktopImage from "@/assets/gaming-desktop.jpg";
import macbookImage from "@/assets/macbook-pro.jpg";

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      title: "Gaming Laptops on Sale",
      subtitle: "ASUS ROG Strix G16 - Up to $300 off",
      price: "$1,899.99",
      originalPrice: "$2,199.99",
      cta: "Shop Now",
      bgColor: "from-blue-600 to-purple-700",
      image: laptopImage,
      link: "/product/11",
    },
    {
      title: "Custom Gaming Desktop",
      subtitle: "RTX 4090 Build - Ultimate Performance",
      price: "$3,299.99",
      originalPrice: "$3,799.99",
      cta: "View Build",
      bgColor: "from-red-600 to-orange-700",
      image: desktopImage,
      link: "/product/12",
    },
    {
      title: "MacBook Pro M3 Max",
      subtitle: "The most powerful MacBook ever",
      price: "$3,499.99",
      originalPrice: "",
      cta: "Explore Apple",
      bgColor: "from-gray-700 to-gray-900",
      image: macbookImage,
      link: "/product/9",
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

  const featuredProducts = products.slice(0, 6);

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
            <div className={`h-full bg-gradient-to-r ${slide.bgColor} flex items-center justify-center text-white relative overflow-hidden`}>
              {/* Background Image */}
              <div className="absolute inset-0 opacity-20">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  {/* Text Content */}
                  <div className="max-w-2xl">
                    <h1 className="text-5xl font-bold mb-4">{slide.title}</h1>
                    <p className="text-2xl mb-6">{slide.subtitle}</p>
                    <div className="flex items-baseline gap-4 mb-8">
                      <span className="text-4xl font-bold">{slide.price}</span>
                      {slide.originalPrice && (
                        <span className="text-2xl line-through opacity-70">{slide.originalPrice}</span>
                      )}
                    </div>
                    <Link to={slide.link}>
                      <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8" data-testid={`button-hero-cta-${index}`}>
                        {slide.cta}
                      </Button>
                    </Link>
                  </div>
                  
                  {/* Product Image */}
                  <div className="hidden lg:flex justify-center items-center">
                    <div className="relative w-full max-w-md">
                      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-2xl">
                        <img
                          src={slide.image}
                          alt={slide.title}
                          className="w-full h-auto object-contain rounded-lg"
                          data-testid={`img-hero-product-${index}`}
                        />
                      </div>
                    </div>
                  </div>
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
