import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Laptop, Smartphone, Tablet, Watch, Headphones } from "lucide-react";
import macbookImage from "@/assets/macbook-pro.jpg";
import iphoneImage from "@/assets/iphone.jpg";

const Apple = () => {
  const products = [
    {
      id: "apple-1",
      name: "MacBook Pro 16-inch M3 Max",
      price: 3499.99,
      rating: 5.0,
      reviews: 89,
      image: macbookImage,
      badge: "NEW",
    },
    {
      id: "apple-2",
      name: "iPhone 15 Pro Max 256GB",
      price: 1199.99,
      originalPrice: 1299.99,
      rating: 4.9,
      reviews: 456,
      image: iphoneImage,
    },
    {
      id: "apple-3",
      name: "iPad Pro 12.9-inch M2 Chip",
      price: 1099.99,
      rating: 4.8,
      reviews: 234,
      image: iphoneImage,
    },
    {
      id: "apple-4",
      name: "Apple Watch Ultra 2",
      price: 799.99,
      originalPrice: 849.99,
      rating: 4.9,
      reviews: 167,
      image: iphoneImage,
      badge: "TRENDING",
    },
    {
      id: "apple-5",
      name: "AirPods Pro (2nd generation)",
      price: 249.99,
      rating: 4.8,
      reviews: 678,
      image: iphoneImage,
    },
    {
      id: "apple-6",
      name: "Mac Studio M2 Ultra",
      price: 3999.99,
      rating: 5.0,
      reviews: 45,
      image: macbookImage,
    },
  ];

  const categories = [
    { name: "MacBooks", icon: Laptop },
    { name: "iPhones", icon: Smartphone },
    { name: "iPads", icon: Tablet },
    { name: "Apple Watch", icon: Watch },
    { name: "AirPods", icon: Headphones },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-black text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="text-6xl mb-4"></div>
          <h1 className="text-5xl font-bold mb-4">Apple Store</h1>
          <p className="text-2xl mb-8">The latest Apple products at competitive prices</p>
          <div className="flex justify-center gap-4">
            <button className="bg-white text-black hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors">
              Shop iPhone
            </button>
            <button className="bg-transparent hover:bg-white/10 border-2 border-white text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              Shop Mac
            </button>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Categories */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Shop Apple Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {categories.map((category) => (
              <div
                key={category.name}
                className="bg-card rounded-lg p-6 text-center hover:shadow-lg transition-shadow border border-border cursor-pointer group"
              >
                <category.icon className="h-12 w-12 mx-auto mb-3 text-accent group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-foreground">{category.name}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Featured Apple Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>

        {/* Trade-In Banner */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl p-12 text-center text-white mb-16">
          <h2 className="text-4xl font-bold mb-4">Trade In Your Device</h2>
          <p className="text-xl mb-8">Get credit toward your next Apple purchase when you trade in your old device</p>
          <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition-colors">
            Get Trade-In Value
          </button>
        </section>

        {/* Services */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Apple Services</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card p-8 rounded-lg border border-border">
              <h3 className="text-2xl font-bold mb-3">AppleCare+</h3>
              <p className="text-muted-foreground mb-4">
                Extended warranty and technical support for your Apple devices
              </p>
              <button className="text-accent hover:underline font-semibold">Learn More →</button>
            </div>
            <div className="bg-card p-8 rounded-lg border border-border">
              <h3 className="text-2xl font-bold mb-3">Setup & Support</h3>
              <p className="text-muted-foreground mb-4">
                Professional setup and one-on-one training for your new Apple products
              </p>
              <button className="text-accent hover:underline font-semibold">Learn More →</button>
            </div>
            <div className="bg-card p-8 rounded-lg border border-border">
              <h3 className="text-2xl font-bold mb-3">Business Solutions</h3>
              <p className="text-muted-foreground mb-4">
                Special pricing and support for businesses and educational institutions
              </p>
              <button className="text-accent hover:underline font-semibold">Learn More →</button>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default Apple;
