import { Link } from "react-router-dom";
import { Search, ShoppingCart, User, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/contexts/CartContext";

const Header = () => {
  const { getCartItemsCount } = useCart();
  const cartCount = getCartItemsCount();

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Banner */}
      <div className="bg-accent text-accent-foreground py-2 text-center text-sm font-semibold">
        Member Days Going on Now - Exclusive Deals Inside!
      </div>

      {/* Main Header */}
      <div className="bg-header text-header-foreground border-b border-border/20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="text-2xl font-bold">
                <span className="text-accent">TECH</span>
                <span className="text-header-foreground">CENTER</span>
              </div>
            </Link>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <Input
                  type="search"
                  placeholder="What can we help you find?"
                  className="w-full pl-4 pr-12 py-2 rounded-md bg-white text-foreground"
                  data-testid="input-search"
                />
                <Button
                  size="icon"
                  className="absolute right-0 top-0 h-full bg-accent hover:bg-accent/90 rounded-l-none"
                  data-testid="button-search"
                >
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="text-header-foreground hover:bg-nav-hover" data-testid="button-stores">
                <MapPin className="h-4 w-4 mr-2" />
                Stores
              </Button>
              <Button variant="ghost" size="sm" className="text-header-foreground hover:bg-nav-hover" data-testid="button-signin">
                <User className="h-4 w-4 mr-2" />
                Sign In
              </Button>
              <Link to="/cart">
                <Button variant="ghost" size="sm" className="text-header-foreground hover:bg-nav-hover relative" data-testid="button-cart">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Cart
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center" data-testid="text-cart-count">
                      {cartCount}
                    </span>
                  )}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-header/95 text-header-foreground border-b border-border/20">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-1 py-2">
            <Link to="/products">
              <Button variant="ghost" size="sm" className="text-header-foreground hover:bg-nav-hover">
                Products
              </Button>
            </Link>
            <Link to="/top-deals">
              <Button variant="ghost" size="sm" className="text-header-foreground hover:bg-nav-hover">
                Top Deals
              </Button>
            </Link>
            <Link to="/pc-parts">
              <Button variant="ghost" size="sm" className="text-header-foreground hover:bg-nav-hover">
                PC Parts
              </Button>
            </Link>
            <Link to="/computers">
              <Button variant="ghost" size="sm" className="text-header-foreground hover:bg-nav-hover">
                Computers
              </Button>
            </Link>
            <Link to="/apple">
              <Button variant="ghost" size="sm" className="text-header-foreground hover:bg-nav-hover">
                Apple
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="ghost" size="sm" className="text-header-foreground hover:bg-nav-hover">
                Services
              </Button>
            </Link>
            <Link to="/support">
              <Button variant="ghost" size="sm" className="text-header-foreground hover:bg-nav-hover">
                Support
              </Button>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
