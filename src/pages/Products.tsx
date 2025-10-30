import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import gpuImage from "@/assets/gpu-rtx.jpg";
import cpuImage from "@/assets/cpu-amd.jpg";
import ramImage from "@/assets/ram-rgb.jpg";
import ssdImage from "@/assets/ssd-nvme.jpg";
import monitorImage from "@/assets/gaming-monitor.jpg";
import mouseImage from "@/assets/gaming-mouse.jpg";

const Products = () => {
  const productImages = [gpuImage, cpuImage, ramImage, ssdImage, monitorImage, mouseImage];
  
  const products = Array.from({ length: 12 }, (_, i) => ({
    id: `prod-${i + 1}`,
    name: `Premium Tech Product ${i + 1} - High Performance Edition`,
    price: 299.99 + i * 50,
    originalPrice: i % 3 === 0 ? 399.99 + i * 50 : undefined,
    rating: 4 + Math.random(),
    reviews: Math.floor(Math.random() * 300) + 50,
    image: productImages[i % productImages.length],
    badge: i % 4 === 0 ? "BEST SELLER" : undefined,
  }));

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">All Products</h1>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <aside className="w-64 flex-shrink-0">
            <div className="bg-card rounded-lg p-6 border border-border sticky top-24">
              <h2 className="text-xl font-bold mb-6">Filters</h2>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Price Range</h3>
                <Slider defaultValue={[0, 2000]} max={2000} step={50} className="mb-3" />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>$0</span>
                  <span>$2000+</span>
                </div>
              </div>

              {/* Brand */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Brand</h3>
                <div className="space-y-2">
                  {["ASUS", "AMD", "Intel", "Corsair", "Samsung"].map((brand) => (
                    <div key={brand} className="flex items-center">
                      <Checkbox id={brand} />
                      <label htmlFor={brand} className="ml-2 text-sm cursor-pointer">
                        {brand}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rating */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Rating</h3>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map((stars) => (
                    <div key={stars} className="flex items-center">
                      <Checkbox id={`${stars}-stars`} />
                      <label htmlFor={`${stars}-stars`} className="ml-2 text-sm cursor-pointer">
                        {stars}+ Stars
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <Button className="w-full">Apply Filters</Button>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Sort & View Options */}
            <div className="flex justify-between items-center mb-6">
              <p className="text-muted-foreground">Showing {products.length} results</p>
              <div className="flex gap-4">
                <Select defaultValue="featured">
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Customer Rating</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center gap-2 mt-8">
              <Button variant="outline">Previous</Button>
              <Button variant="outline">1</Button>
              <Button className="bg-accent hover:bg-accent/90">2</Button>
              <Button variant="outline">3</Button>
              <Button variant="outline">Next</Button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Products;
