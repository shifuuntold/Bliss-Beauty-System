import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { Product } from "@/hooks/useProducts";
import { toast } from "@/hooks/use-toast";

interface ProductQuantitySelectorProps {
  product: Product;
  className?: string;
}

const ProductQuantitySelector = ({ product, className }: ProductQuantitySelectorProps) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast({
      title: "Added to cart",
      description: `${quantity} x ${product.name} added to cart`
    });
    setQuantity(1);
  };

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => Math.max(1, prev - 1));

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-center gap-1 sm:gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={decrementQuantity}
          disabled={quantity <= 1}
          className="h-8 w-8 p-0"
        >
          <Minus className="w-3 h-3" />
        </Button>
        <Input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
          className="w-12 sm:w-16 text-center h-8"
          min="1"
        />
        <Button
          variant="outline"
          size="sm"
          onClick={incrementQuantity}
          className="h-8 w-8 p-0"
        >
          <Plus className="w-3 h-3" />
        </Button>
      </div>
      <Button
        onClick={handleAddToCart}
        size="sm"
        className="w-full h-8 text-sm"
      >
        <ShoppingCart className="w-3 h-3 mr-1 sm:w-4 sm:h-4 sm:mr-2" />
        <span className="hidden sm:inline">Add to Cart</span>
        <span className="sm:hidden">Add</span>
      </Button>
    </div>
  );
};

export default ProductQuantitySelector;