import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import { useAdmin } from "@/hooks/useAdmin";
import { useProducts } from "@/hooks/useProducts";
import { useCart } from "@/hooks/useCart";
import { useState, useMemo } from "react";
import { Menu, X, Search, User, Heart, ShoppingBag, ChevronDown } from "lucide-react";
import { useShop } from "@/contexts/ShopContext";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navigation = () => {
  const { user, signOut } = useAuth();
  const { isAdmin } = useAdmin();
  const { products } = useProducts();
  const { items } = useCart();
  const { shop, priceType, setShop, setPriceType } = useShop();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Extract unique categories from products
  const categories = useMemo(() => 
    Array.from(new Set(products.map(p => p.category))).sort(),
    [products]
  );

  const cartItemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/catalog?search=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* Top Navigation Bar - KIKO Milano style */}
      <nav style={{ backgroundColor: "#2C2F30" }} className="text-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Left Side - Search + Shops */}
            <div className="flex items-center gap-4 flex-1">
              {/* Search Bar */}
              <form onSubmit={handleSearch} className="hidden md:block">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-64 pl-10 bg-white/10 border-white/20 text-white placeholder:text-gray-300 focus:bg-white/20"
                  />
                </div>
              </form>

              {/* Shop Selection */}
              <div className="flex items-center gap-3">
                <Select value={shop} onValueChange={(v) => setShop(v as any)}>
                  <SelectTrigger className="w-40 bg-white/10 border-white/20 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="shop1">Bliss Tala</SelectItem>
                    <SelectItem value="shop2">Bliss Machakos</SelectItem>
                  </SelectContent>
                </Select>
                
                <div className="flex rounded-md border border-white/20 p-1 bg-white/10">
                  <Button
                    variant={priceType === "retail" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setPriceType("retail")}
                    className="text-white hover:bg-white/20 data-[state=active]:bg-white data-[state=active]:text-black"
                  >
                    Retail
                  </Button>
                  <Button
                    variant={priceType === "wholesale" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setPriceType("wholesale")}
                    className="text-white hover:bg-white/20 data-[state=active]:bg-white data-[state=active]:text-black"
                  >
                    Wholesale
                  </Button>
                </div>
              </div>
            </div>

            {/* Center - Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center gap-2">
                <img 
                  src="/lovable-uploads/04db6da8-a3b6-4410-b4d2-b1ae2f3993f9.png" 
                  alt="Bliss Beauty & Cosmetics" 
                  className="h-8 w-8"
                />
                <span className="hidden sm:inline text-white font-semibold text-lg tracking-tight">
                  BLISS COSMETICS
                </span>
                <span className="sm:hidden text-white font-semibold">BLISS</span>
              </Link>
            </div>

            {/* Right Side - User Icons */}
            <div className="flex items-center gap-4 flex-1 justify-end">
              {/* Desktop Icons */}
              <div className="hidden md:flex items-center gap-4">
                {/* User Account */}
                {user ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 p-2">
                        <User className="h-5 w-5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem className="font-medium">
                        {user.email}
                      </DropdownMenuItem>
                      {isAdmin && (
                        <DropdownMenuItem asChild>
                          <Link to="/admin">Admin Panel</Link>
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem onClick={signOut}>
                        Sign Out
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Button asChild variant="ghost" size="sm" className="text-white hover:bg-white/10 p-2">
                    <Link to="/auth">
                      <User className="h-5 w-5" />
                    </Link>
                  </Button>
                )}

                {/* Wishlist/Favorites */}
                <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 p-2">
                  <Heart className="h-5 w-5" />
                </Button>

                {/* Shopping Cart */}
                <div className="relative">
                  <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 p-2" onClick={() => window.location.href = '/cart'}>
                    <ShoppingBag className="h-5 w-5" />
                    {cartItemCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {cartItemCount}
                      </span>
                    )}
                  </Button>
                </div>
              </div>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden text-white hover:bg-white/10 p-2"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Categories Navigation Bar */}
      <div style={{ backgroundColor: "#E0E0E0" }} className="border-b border-gray-300">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center h-12 overflow-x-auto scrollbar-hide">
            <div className="flex items-center gap-8 min-w-max">
              <Link
                to="/catalog"
                className={`text-sm font-medium uppercase tracking-wide transition-colors hover:text-gray-900 whitespace-nowrap ${
                  location.pathname === "/catalog" ? "text-gray-900 font-semibold" : "text-gray-600"
                }`}
              >
                ALL PRODUCTS
              </Link>
              {categories.map((category) => (
                <Link
                  key={category}
                  to={`/category/${encodeURIComponent(category.toLowerCase())}`}
                  className={`text-sm font-medium uppercase tracking-wide transition-colors hover:text-gray-900 whitespace-nowrap ${
                    location.pathname === `/category/${category.toLowerCase()}` 
                      ? "text-gray-900 font-semibold" 
                      : "text-gray-600"
                  }`}
                >
                  {category}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 shadow-lg">
          <div className="container mx-auto px-4 py-4">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10"
                />
              </div>
            </form>

            {/* Mobile Navigation Links */}
            <div className="flex flex-col gap-3 mb-4">
              <Link
                to="/catalog"
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-medium py-2 px-2 rounded-md hover:bg-gray-100"
              >
                All Products
              </Link>
              {categories.map((category) => (
                <Link
                  key={category}
                  to={`/category/${encodeURIComponent(category.toLowerCase())}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-sm font-medium py-2 px-2 rounded-md hover:bg-gray-100"
                >
                  {category}
                </Link>
              ))}
            </div>

            {/* Mobile User Actions */}
            <div className="flex items-center justify-between pt-4 border-t">
              <div className="flex items-center gap-4">
                {user ? (
                  <span className="text-sm text-gray-600">{user.email}</span>
                ) : (
                  <Button asChild size="sm">
                    <Link to="/auth" onClick={() => setIsMenuOpen(false)}>
                      Sign In
                    </Link>
                  </Button>
                )}
              </div>
              
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="sm" className="p-2">
                  <Heart className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2 relative" onClick={() => { setIsMenuOpen(false); window.location.href = '/cart'; }}>
                  <ShoppingBag className="h-5 w-5" />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </Button>
              </div>
            </div>

            {/* Admin Link for Mobile */}
            {user && isAdmin && (
              <div className="pt-3 border-t mt-3">
                <Button asChild variant="outline" size="sm" className="w-full">
                  <Link to="/admin" onClick={() => setIsMenuOpen(false)}>
                    Admin Panel
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Navigation;