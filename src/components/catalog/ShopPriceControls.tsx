import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export type Shop = "shop1" | "shop2";
export type PriceType = "retail" | "wholesale";

export interface ShopPriceControlsProps {
  shop: Shop;
  onShopChange: (s: Shop) => void;
  priceType: PriceType;
  onPriceTypeChange: (p: PriceType) => void;
}

const ShopPriceControls = ({ shop, onShopChange, priceType, onPriceTypeChange }: ShopPriceControlsProps) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-3">
      <div className="w-full md:w-64">
        <Select value={shop} onValueChange={(v) => onShopChange(v as Shop)}>
          <SelectTrigger aria-label="Select shop">
            <SelectValue placeholder="Select shop" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="shop1">Bliss Tala</SelectItem>
            <SelectItem value="shop2">Bliss Machakos</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Separator className="md:h-10 md:w-px" />

      <div className="inline-flex rounded-md border p-1 bg-background">
        <Button
          variant={priceType === "retail" ? "default" : "secondary"}
          size="sm"
          onClick={() => onPriceTypeChange("retail")}
        >
          Retail
        </Button>
        <Button
          variant={priceType === "wholesale" ? "default" : "secondary"}
          size="sm"
          onClick={() => onPriceTypeChange("wholesale")}
        >
          Wholesale
        </Button>
      </div>
    </div>
  );
};

export default ShopPriceControls;