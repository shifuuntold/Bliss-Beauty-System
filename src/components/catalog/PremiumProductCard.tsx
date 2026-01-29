import { useState } from "react";
import { Heart, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/useCart";
import { useFavorites } from "@/hooks/useFavorites";
import { useShop } from "@/contexts/ShopContext";
import { Product } from "@/hooks/useProducts";

interface PremiumProductCardProps {
  product: Product;
  showAddToCart?: boolean;
}

const PremiumProductCard = ({ product, showAddToCart = false }: PremiumProductCardProps) => {
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { getPrice, formatKsh } = useShop();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const price = getPrice(product);
  const isOutOfStock = product.is_out_of_stock;
  const productIsFavorite = isFavorite(product.id);

  const handleAddToCart = () => {
    if (!isOutOfStock) {
      addToCart(product, quantity);
    }
  };

  // Simple product without image
  if (!product.image_url || product.image_url === "/placeholder.svg") {
    return (
      <div className="p-5 bg-background border border-border rounded-xl hover:shadow-[--shadow-card] transition-all duration-300 group relative">
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
          {isOutOfStock && (
            <Badge variant="destructive" className="text-xs font-medium">
              Out of Stock
            </Badge>
          )}
        </div>

        <div className="space-y-3">
          <h3 className="font-medium text-primary text-base leading-tight">{product.name}</h3>
          <p className="text-sm text-muted-foreground uppercase tracking-wide">{product.category}</p>
          <p className="text-xl font-bold text-foreground">{formatKsh(price)}</p>
          
          {showAddToCart && (
            <div className="flex items-center gap-2 pt-2">
              <div className="flex items-center border border-border rounded-lg">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="h-8 w-8 p-0 hover:bg-accent"
                  disabled={isOutOfStock}
                >
                  -
                </Button>
                <span className="px-3 py-1 text-sm font-medium min-w-[40px] text-center">
                  {quantity}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(quantity + 1)}
                  className="h-8 w-8 p-0 hover:bg-accent"
                  disabled={isOutOfStock}
                >
                  +
                </Button>
              </div>
              <Button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className="flex-1 h-9 bg-gradient-to-r from-primary to-primary-muted hover:shadow-[--shadow-cta] transition-all duration-300 hover:scale-[1.02] font-medium"
              >
                <ShoppingBag className="h-4 w-4 mr-2" />
                Add to Cart
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <Card className="group h-full overflow-hidden transition-all duration-300 hover:shadow-[--shadow-card] hover:-translate-y-1 rounded-xl border-0 shadow-[--shadow-soft] bg-background">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-secondary/30">
        {/* Out of Stock Badge - Top Left Corner */}
        {isOutOfStock && (
          <div className="absolute top-3 left-3 z-20">
            <Badge variant="destructive" className="text-xs font-semibold shadow-lg bg-destructive/95 backdrop-blur-sm px-3 py-1">
              Out of Stock
            </Badge>
          </div>
        )}

        {/* Favorite Button - Top Right Corner */}
        <Button
          variant="ghost"
          size="sm"
          className={`absolute top-2 right-2 z-10 h-8 w-8 p-0 bg-background/80 hover:bg-background transition-colors shadow-sm ${
            productIsFavorite ? 'text-destructive' : ''
          }`}
          onClick={() => toggleFavorite(product)}
        >
          <Heart className={`h-4 w-4 ${productIsFavorite ? 'fill-current' : ''}`} />
        </Button>

        {/* Product Image */}
        <img
          src={product.image_url}
          alt={`${product.name} - Premium beauty product`}
          className={`h-full w-full object-cover transition-all duration-500 group-hover:scale-105 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
        />

        {/* Loading placeholder */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-secondary/50 animate-pulse flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-primary/20 animate-bounce" />
          </div>
        )}

        {/* Overlay for add to cart on hover */}
        {showAddToCart && !isOutOfStock && (
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <Button
              onClick={handleAddToCart}
              className="bg-primary hover:bg-primary-muted text-primary-foreground font-medium px-6 py-2 rounded-lg shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
            >
              <ShoppingBag className="h-4 w-4 mr-2" />
              Quick Add
            </Button>
          </div>
        )}
      </div>

      {/* Content */}
      <CardContent className="p-5 space-y-3">
        <h3 className="font-medium text-primary text-base leading-tight line-clamp-2">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground uppercase tracking-wide">
          {product.category}
        </p>
        <div className="flex items-center justify-between">
          <p className="text-xl font-bold text-foreground">{formatKsh(price)}</p>
          {showAddToCart && (
            <div className="flex items-center gap-2">
              <div className="flex items-center border border-border rounded-lg">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="h-7 w-7 p-0 hover:bg-accent"
                  disabled={isOutOfStock}
                >
                  -
                </Button>
                <span className="px-2 py-1 text-sm font-medium min-w-[30px] text-center">
                  {quantity}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(quantity + 1)}
                  className="h-7 w-7 p-0 hover:bg-accent"
                  disabled={isOutOfStock}
                >
                  +
                </Button>
              </div>
            </div>
          )}
        </div>
        
        {showAddToCart && (
          <Button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className="w-full h-10 bg-gradient-to-r from-primary to-primary-muted hover:shadow-[--shadow-cta] transition-all duration-300 hover:scale-[1.02] font-medium"
          >
            <ShoppingBag className="h-4 w-4 mr-2" />
            Add to Cart
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default PremiumProductCard;