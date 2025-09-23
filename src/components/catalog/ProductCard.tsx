import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
  image: string;
  is_out_of_stock?: boolean;
  prices: {
    shop1: { retail: number; wholesale: number };
    shop2: { retail: number; wholesale: number };
  };
}

export type Shop = "shop1" | "shop2";
export type PriceType = "retail" | "wholesale";

const kes = new Intl.NumberFormat("en-KE", { style: "currency", currency: "KES" });

export interface ProductCardProps {
  product: Product;
  shop: Shop;
  priceType: PriceType;
  onRemove?: (id: string) => void;
}

const ProductCard = ({ product, shop, priceType, onRemove }: ProductCardProps) => {
  const price = product.prices[shop][priceType];
  
  // If no image, render as simple text item
  if (!product.image || product.image === "/placeholder.svg") {
    return (
      <div className={`p-4 bg-background border border-border rounded-lg hover:shadow-[--shadow-card] transition-shadow ${product.is_out_of_stock ? 'opacity-60' : ''}`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-medium text-foreground">{product.name}</h3>
            <div className="flex flex-wrap gap-1 mt-1">
              <p className="text-sm text-muted-foreground">{product.category}</p>
              {product.subcategory && (
                <>
                  <span className="text-sm text-muted-foreground">•</span>
                  <p className="text-sm text-muted-foreground">{product.subcategory}</p>
                </>
              )}
            </div>
            <p className="text-lg font-semibold text-primary mt-2">
              {product.is_out_of_stock ? 'Out of Stock' : kes.format(price)}
            </p>
          </div>
          {product.is_out_of_stock && (
            <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded">
              Out of Stock
            </span>
          )}
        </div>
        {onRemove && (
          <Button variant="outline" size="sm" className="mt-3" onClick={() => onRemove(product.id)} aria-label={`Remove ${product.name}`}>
            Remove
          </Button>
        )}
      </div>
    );
  }

  return (
    <Card className={`group h-full overflow-hidden transition-all duration-300 hover:shadow-[--shadow-card] hover:-translate-y-1 rounded-xl border-0 shadow-[--shadow-soft] ${product.is_out_of_stock ? 'opacity-60' : ''}`}>
      <CardHeader className="p-0">
        <div className="relative aspect-square overflow-hidden rounded-t-xl">
          <img
            src={product.image}
            alt={`${product.name} product image`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
            loading="lazy"
          />
          {product.is_out_of_stock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="bg-red-500 text-white font-semibold px-3 py-1 rounded">Out of Stock</span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <CardTitle className="text-base font-medium text-primary truncate">{product.name}</CardTitle>
        <div className="flex flex-wrap gap-1 mt-1">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">{product.category}</p>
          {product.subcategory && (
            <>
              <span className="text-xs text-muted-foreground">•</span>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">{product.subcategory}</p>
            </>
          )}
        </div>
        <p className="mt-3 text-lg font-semibold text-foreground">
          {product.is_out_of_stock ? 'Out of Stock' : kes.format(price)}
        </p>
      </CardContent>
      {onRemove && (
        <CardFooter className="p-4 pt-0">
          <Button variant="outline" size="sm" onClick={() => onRemove(product.id)} aria-label={`Remove ${product.name}`} className="w-full">
            Remove
          </Button>
        </CardFooter>
      )}
    </Card>
  );
};

export default ProductCard;