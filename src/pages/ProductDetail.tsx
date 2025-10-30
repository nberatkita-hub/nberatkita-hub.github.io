import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Star, Heart, Share2, Truck, Shield, RotateCcw } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import gpuImage from "@/assets/gpu-rtx.jpg";

const ProductDetail = () => {
  const { id } = useParams();

  // Sample product data
  const product = {
    id,
    name: "ASUS ROG Strix GeForce RTX 4070 Ti Gaming Graphics Card",
    price: 799.99,
    originalPrice: 899.99,
    rating: 4.8,
    reviews: 342,
    image: gpuImage,
    inStock: true,
    description:
      "The ASUS ROG Strix GeForce RTX 4070 Ti is built to dominate 1440p gaming with cutting-edge performance powered by the NVIDIA Ada Lovelace architecture. Features 12GB of GDDR6X memory, advanced cooling, and stunning RGB lighting.",
    features: [
      "NVIDIA Ada Lovelace Architecture",
      "12GB GDDR6X Memory",
      "2.61 GHz Boost Clock",
      "Axial-tech Fan Design",
      "0dB Technology",
      "2.9-Slot Design",
      "RGB Lighting",
      "Metal Backplate",
    ],
    specs: {
      "Graphics Engine": "NVIDIA GeForce RTX 4070 Ti",
      "Bus Standard": "PCI Express 4.0",
      "Memory": "12GB GDDR6X",
      "Memory Interface": "192-bit",
      "Boost Clock": "2610 MHz",
      "Outputs": "3x DisplayPort 1.4a, 2x HDMI 2.1a",
      "Power Connectors": "1x 16-pin",
      "Recommended PSU": "750W",
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-accent">
            Home
          </Link>
          <span>/</span>
          <Link to="/pc-parts" className="hover:text-accent">
            PC Parts
          </Link>
          <span>/</span>
          <span className="text-foreground">Graphics Cards</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          {/* Image Gallery */}
          <div>
            <div className="aspect-square bg-muted rounded-lg mb-4 overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square bg-muted rounded-lg cursor-pointer border-2 border-transparent hover:border-accent transition-colors overflow-hidden">
                  <img src={product.image} alt={`View ${i}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted"
                    }`}
                  />
                ))}
              </div>
              <span className="text-muted-foreground">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline gap-4 mb-2">
                <span className="text-4xl font-bold text-sale">${product.price.toFixed(2)}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-2xl text-muted-foreground line-through">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                    <span className="bg-sale text-sale-foreground px-3 py-1 rounded-full font-bold">
                      Save ${(product.originalPrice - product.price).toFixed(2)}
                    </span>
                  </>
                )}
              </div>
              <p className={`font-semibold ${product.inStock ? "text-accent" : "text-destructive"}`}>
                {product.inStock ? "In Stock" : "Out of Stock"}
              </p>
            </div>

            {/* Actions */}
            <div className="space-y-3 mb-8">
              <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                Add to Cart
              </Button>
              <div className="flex gap-3">
                <Button size="lg" variant="outline" className="flex-1">
                  <Heart className="h-5 w-5 mr-2" />
                  Wishlist
                </Button>
                <Button size="lg" variant="outline" className="flex-1">
                  <Share2 className="h-5 w-5 mr-2" />
                  Share
                </Button>
              </div>
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-4 mb-8 p-6 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <Truck className="h-6 w-6 text-accent flex-shrink-0" />
                <div>
                  <p className="font-semibold">Free Shipping</p>
                  <p className="text-sm text-muted-foreground">On orders over $50</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="h-6 w-6 text-accent flex-shrink-0" />
                <div>
                  <p className="font-semibold">Warranty</p>
                  <p className="text-sm text-muted-foreground">3-year manufacturer</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="h-6 w-6 text-accent flex-shrink-0" />
                <div>
                  <p className="font-semibold">30-Day Returns</p>
                  <p className="text-sm text-muted-foreground">Easy returns</p>
                </div>
              </div>
            </div>

            {/* Key Features */}
            <div>
              <h3 className="text-xl font-bold mb-4">Key Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="text-accent mt-0.5">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="description" className="mb-12">
          <TabsList className="grid w-full max-w-2xl grid-cols-3">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="specs">Specifications</TabsTrigger>
            <TabsTrigger value="reviews">Reviews ({product.reviews})</TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="mt-8">
            <div className="prose max-w-none">
              <p className="text-lg">{product.description}</p>
            </div>
          </TabsContent>
          <TabsContent value="specs" className="mt-8">
            <div className="grid md:grid-cols-2 gap-4">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="flex justify-between p-4 bg-muted rounded-lg">
                  <span className="font-semibold">{key}</span>
                  <span className="text-muted-foreground">{value}</span>
                </div>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="reviews" className="mt-8">
            <p className="text-muted-foreground">Customer reviews will be displayed here.</p>
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;
