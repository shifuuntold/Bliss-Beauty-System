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
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={decrementQuantity}
          disabled={quantity <= 1}
        >
          <Minus className="w-3 h-3" />
        </Button>
        <Input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
          className="w-16 text-center"
          min="1"
        />
        <Button
          variant="outline"
          size="sm"
          onClick={incrementQuantity}
        >
          <Plus className="w-3 h-3" />
        </Button>
      </div>
      <Button
        onClick={handleAddToCart}
        size="sm"
        className="w-full"
      >
        <ShoppingCart className="w-4 h-4 mr-2" />
        Add to Cart
      </Button>
    </div>
  );
};

export default ProductQuantitySelector;