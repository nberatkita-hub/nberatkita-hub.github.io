import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-header text-header-foreground mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">
              <span className="text-accent">TECH</span>
              <span>CENTER</span>
            </h3>
            <p className="text-sm text-header-foreground/70">
              Your trusted source for technology products and expert service since 1979.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-header-foreground/70 hover:text-accent transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-header-foreground/70 hover:text-accent transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-header-foreground/70 hover:text-accent transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-header-foreground/70 hover:text-accent transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/products" className="text-header-foreground/70 hover:text-accent transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/top-deals" className="text-header-foreground/70 hover:text-accent transition-colors">
                  Top Deals
                </Link>
              </li>
              <li>
                <Link to="/pc-parts" className="text-header-foreground/70 hover:text-accent transition-colors">
                  PC Parts
                </Link>
              </li>
              <li>
                <Link to="/computers" className="text-header-foreground/70 hover:text-accent transition-colors">
                  Computers
                </Link>
              </li>
              <li>
                <Link to="/apple" className="text-header-foreground/70 hover:text-accent transition-colors">
                  Apple Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/support" className="text-header-foreground/70 hover:text-accent transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <a href="#" className="text-header-foreground/70 hover:text-accent transition-colors">
                  Order Status
                </a>
              </li>
              <li>
                <a href="#" className="text-header-foreground/70 hover:text-accent transition-colors">
                  Returns
                </a>
              </li>
              <li>
                <Link to="/services" className="text-header-foreground/70 hover:text-accent transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <a href="#" className="text-header-foreground/70 hover:text-accent transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-header-foreground/70 hover:text-accent transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-header-foreground/70 hover:text-accent transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-header-foreground/70 hover:text-accent transition-colors">
                  Store Locations
                </a>
              </li>
              <li>
                <a href="#" className="text-header-foreground/70 hover:text-accent transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-header-foreground/70 hover:text-accent transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-header-foreground/20 mt-8 pt-8 text-center text-sm text-header-foreground/70">
          <p>&copy; 2024 TechCenter. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
