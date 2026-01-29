import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, User, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import { useAdmin } from "@/hooks/useAdmin";
import { useCart } from "@/hooks/useCart";
import { useFavorites } from "@/hooks/useFavorites";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import CategoryNavigation from "./CategoryNavigation";

const PremiumHeader = () => {
  const { user, signOut } = useAuth();
  const { isAdmin } = useAdmin();
  const { totalItems } = useCart();
  const { totalFavorites } = useFavorites();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const location = useLocation();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/catalog?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      {/* Top Header Bar */}
      <div className="border-b border-border/40">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
          {/* Left: Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md">
            <form onSubmit={handleSearch} className="w-full relative">
              <Input
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-4 pr-10 h-10 bg-secondary/50 border-border/60 focus:bg-background transition-colors"
              />
              <Button
                type="submit"
                size="sm"
                variant="ghost"
                className="absolute right-1 top-1 h-8 w-8 p-0 hover:bg-primary/10"
              >
                <Search className="h-4 w-4 text-muted-foreground" />
              </Button>
            </form>
          </div>

          {/* Center: Logo */}
          <div className="flex-1 flex justify-center md:flex-initial">
            <Link to="/" className="flex items-center gap-2">
              <img 
                src="/lovable-uploads/04db6da8-a3b6-4410-b4d2-b1ae2f3993f9.png" 
                alt="Bliss Beauty & Cosmetics" 
                className="h-10 w-10 sm:h-12 sm:w-12"
                loading="eager"
              />
              <span className="hidden sm:block text-xl font-semibold text-primary tracking-tight">
                Bliss Beauty
              </span>
            </Link>
          </div>

          {/* Right: User Actions */}
          <div className="flex items-center gap-2 flex-1 justify-end md:flex-initial">
            {/* Mobile Search Icon/Expand */}
            {!mobileSearchOpen ? (
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden p-2 hover:bg-accent"
                onClick={() => setMobileSearchOpen(true)}
              >
                <Search className="h-5 w-5" />
              </Button>
            ) : (
              <div className="md:hidden absolute top-16 left-0 right-0 bg-background border-b p-4 z-50">
                <form onSubmit={handleSearch} className="flex gap-2">
                  <Input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1"
                    autoFocus
                  />
                  <Button type="submit" size="sm">
                    Search
                  </Button>
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setMobileSearchOpen(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            )}

            {/* User Icon */}
            {!user ? (
              <Button asChild variant="ghost" size="sm" className="p-2 hover:bg-accent">
                <Link to="/auth">
                  <User className="h-5 w-5" />
                </Link>
              </Button>
            ) : (
              <div className="flex items-center gap-1">
                <span className="hidden lg:block text-sm text-muted-foreground truncate max-w-24">
                  {user.email?.split('@')[0]}
                </span>
                {isAdmin && (
                  <Button asChild variant="ghost" size="sm" className="p-2 hover:bg-accent">
                    <Link to="/admin">
                      <User className="h-5 w-5" />
                    </Link>
                  </Button>
                )}
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={signOut}
                  className="p-2 hover:bg-accent"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}

            {/* Favorites Icon */}
            <Button asChild variant="ghost" size="sm" className="relative p-2 hover:bg-accent">
              <Link to="/favorites">
                <Heart className="h-5 w-5" />
                {totalFavorites > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-destructive text-destructive-foreground text-xs flex items-center justify-center font-medium">
                    {totalFavorites > 9 ? '9+' : totalFavorites}
                  </span>
                )}
              </Link>
            </Button>

            {/* Cart Icon */}
            <Button asChild variant="ghost" size="sm" className="relative p-2 hover:bg-accent">
              <Link to="/cart">
                <ShoppingBag className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-medium">
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </Link>
            </Button>

            {/* Mobile Menu Toggle */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="lg:hidden p-2 hover:bg-accent">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] p-0">
                <div className="flex flex-col h-full">
                  <div className="p-6 border-b">
                    <h2 className="text-lg font-semibold">Categories</h2>
                  </div>
                  <div className="flex-1 overflow-y-auto p-4">
                    <CategoryNavigation isMobile onLinkClick={() => setMobileMenuOpen(false)} />
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Desktop Category Navigation */}
      <div className="hidden lg:block">
        <CategoryNavigation />
      </div>
    </header>
  );
};

export default PremiumHeader;