import { Link } from "react-router-dom";
import { Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
}

const ProductCard = ({ id, name, price, originalPrice, rating, reviews, image, badge }: ProductCardProps) => {
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 relative overflow-hidden">
      <CardContent className="p-4">
        {/* Badge */}
        {badge && (
          <div className="absolute top-2 left-2 bg-sale text-sale-foreground text-xs font-bold px-2 py-1 rounded z-10">
            {badge}
          </div>
        )}

        {/* Wishlist */}
        <button className="absolute top-2 right-2 p-2 rounded-full bg-white/80 hover:bg-white transition-colors z-10">
          <Heart className="h-4 w-4 text-muted-foreground hover:text-sale hover:fill-sale transition-colors" />
        </button>

        {/* Image */}
        <Link to={`/product/${id}`} className="block mb-4">
          <div className="aspect-square bg-muted rounded-lg overflow-hidden">
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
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
          <span className="text-sm text-muted-foreground ml-1">({reviews})</span>
        </div>

        {/* Product Name */}
        <Link to={`/product/${id}`}>
          <h3 className="text-sm font-medium text-foreground mb-3 line-clamp-2 hover:text-accent transition-colors min-h-[2.5rem]">
            {name}
          </h3>
        </Link>

        {/* Price */}
        <div className="mb-3">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-sale">${price.toFixed(2)}</span>
            {originalPrice && (
              <>
                <span className="text-sm text-muted-foreground line-through">
                  ${originalPrice.toFixed(2)}
                </span>
                <span className="text-xs font-semibold text-sale bg-sale/10 px-2 py-1 rounded">
                  Save {discount}%
                </span>
              </>
            )}
          </div>
        </div>

        {/* Add to Cart Button */}
        <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
