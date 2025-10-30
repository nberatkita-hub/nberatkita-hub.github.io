import { Link } from "react-router-dom";
import { Heart, Star, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCart } from "@/contexts/CartContext";
import { Product } from "@/lib/products";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
  category?: string;
  inStock?: boolean;
  description?: string;
  features?: string[];
  specs?: Record<string, string>;
}

const ProductCard = ({ id, name, price, originalPrice, rating, reviews, image, badge, category, inStock, description, features, specs }: ProductCardProps) => {
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    const product: Product = {
      id,
      name,
      price,
      originalPrice,
      rating,
      reviews,
      image,
      badge,
      category: category || "Uncategorized",
      inStock: inStock ?? true,
      description: description || "",
      features: features || [],
      specs: specs || {},
    };
    addToCart(product);
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 relative overflow-hidden" data-testid={`card-product-${id}`}>
      <CardContent className="p-4">
        {/* Badge */}
        {badge && (
          <div className="absolute top-2 left-2 bg-sale text-sale-foreground text-xs font-bold px-2 py-1 rounded z-10" data-testid={`badge-${id}`}>
            {badge}
          </div>
        )}

        {/* Wishlist */}
        <button className="absolute top-2 right-2 p-2 rounded-full bg-white/80 hover:bg-white transition-colors z-10" data-testid={`button-wishlist-${id}`}>
          <Heart className="h-4 w-4 text-muted-foreground hover:text-sale hover:fill-sale transition-colors" />
        </button>

        {/* Image */}
        <Link to={`/product/${id}`} className="block mb-4">
          <div className="aspect-square bg-muted rounded-lg overflow-hidden">
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              data-testid={`img-product-${id}`}
            />
          </div>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-muted"
              }`}
            />
          ))}
          <span className="text-sm text-muted-foreground ml-1" data-testid={`text-reviews-${id}`}>({reviews})</span>
        </div>

        {/* Product Name */}
        <Link to={`/product/${id}`}>
          <h3 className="text-sm font-medium text-foreground mb-3 line-clamp-2 hover:text-accent transition-colors min-h-[2.5rem]" data-testid={`text-product-name-${id}`}>
            {name}
          </h3>
        </Link>

        {/* Price */}
        <div className="mb-3">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-sale" data-testid={`text-price-${id}`}>${price.toFixed(2)}</span>
            {originalPrice && (
              <>
                <span className="text-sm text-muted-foreground line-through" data-testid={`text-original-price-${id}`}>
                  ${originalPrice.toFixed(2)}
                </span>
                <span className="text-xs font-semibold text-sale bg-sale/10 px-2 py-1 rounded" data-testid={`text-discount-${id}`}>
                  Save {discount}%
                </span>
              </>
            )}
          </div>
        </div>

        {/* Add to Cart Button */}
        <Button 
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" 
          onClick={handleAddToCart}
          data-testid={`button-add-to-cart-${id}`}
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
