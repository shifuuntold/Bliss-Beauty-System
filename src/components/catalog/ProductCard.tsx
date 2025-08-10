import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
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
  return (
    <Card className="group h-full overflow-hidden transition-transform will-change-transform hover:-translate-y-0.5">
      <CardHeader className="p-0">
        <div className="relative aspect-square overflow-hidden">
          <img
            src={product.image}
            alt={`${product.name} product image`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <CardTitle className="text-base truncate">{product.name}</CardTitle>
        <p className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">{product.category}</p>
        <p className="mt-2 text-lg font-semibold">{kes.format(price)}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button variant="secondary" size="sm">View</Button>
        {onRemove && (
          <Button variant="outline" size="sm" onClick={() => onRemove(product.id)} aria-label={`Remove ${product.name}`}>
            Remove
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default ProductCard;