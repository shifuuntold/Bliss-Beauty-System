import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Phone, MessageCircle, Mail, MapPin, Instagram, Facebook, Twitter } from "lucide-react";
import WhatsAppButton from "@/components/catalog/WhatsAppButton";
import CallButton from "@/components/catalog/CallButton";

const PremiumFooter = () => {
  return (
    <footer className="bg-gradient-to-b from-secondary to-muted border-t">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Main Footer Content */}
        <div className="py-12 grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src="/lovable-uploads/04db6da8-a3b6-4410-b4d2-b1ae2f3993f9.png" 
                alt="Bliss Beauty & Cosmetics" 
                className="h-12 w-12"
              />
              <div>
                <h3 className="font-bold text-lg text-primary">Bliss Beauty</h3>
                <p className="text-sm text-muted-foreground">& Cosmetics</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your premier destination for quality beauty products in Kenya. 
              Serving customers with authentic cosmetics, hair care, and beauty essentials.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-primary">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/catalog" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Browse Catalog
              </Link>
              <Link to="/order" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Place Order
              </Link>
              <Link to="/auth" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Sign In
              </Link>
              <Link to="/cart" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Shopping Cart
              </Link>
            </div>
          </div>

          {/* Store Locations */}
          <div className="space-y-4">
            <h4 className="font-semibold text-primary">Our Locations</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium text-foreground">Tala Shop</p>
                  <p className="text-muted-foreground">Main processing center</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium text-foreground">Machakos Shop</p>
                  <p className="text-muted-foreground">Free delivery available</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-4">
            <h4 className="font-semibold text-primary">Stay Connected</h4>
            
            {/* Contact Buttons */}
            <div className="space-y-2">
              <CallButton className="w-full justify-start text-sm" size="sm" />
              <WhatsAppButton className="w-full justify-start text-sm" />
            </div>

            {/* Newsletter Signup */}
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Get updates on new products</p>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 h-9 text-sm"
                />
                <Button size="sm" className="bg-primary hover:bg-primary-muted">
                  Subscribe
                </Button>
              </div>
            </div>

            {/* Payment Info */}
            <div className="pt-2 space-y-2">
              <p className="text-xs font-medium text-primary">Payment Options</p>
              <div className="flex items-center gap-2">
                <div className="px-2 py-1 bg-green-100 rounded text-xs font-medium text-green-800">
                  M-Pesa
                </div>
                <div className="px-2 py-1 bg-blue-100 rounded text-xs font-medium text-blue-800">
                  Cash
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center sm:text-left">
            © {new Date().getFullYear()} Bliss Beauty & Cosmetics. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>Retail & Wholesale</span>
            <span className="hidden sm:block">•</span>
            <span>Kenya</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default PremiumFooter;