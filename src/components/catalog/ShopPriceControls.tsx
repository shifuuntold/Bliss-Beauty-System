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
    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
      <div className="w-full sm:w-48 md:w-64">
        <Select value={shop} onValueChange={(v) => onShopChange(v as Shop)}>
          <SelectTrigger aria-label="Select shop" className="w-full">
            <SelectValue placeholder="Select shop" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="shop1">Bliss Tala</SelectItem>
            <SelectItem value="shop2">Bliss Machakos</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Separator className="hidden sm:block sm:h-6 md:h-10 sm:w-px" />

      <div className="flex rounded-md border p-1 bg-background w-full sm:w-auto">
        <Button
          variant={priceType === "retail" ? "default" : "secondary"}
          size="sm"
          onClick={() => onPriceTypeChange("retail")}
          className="flex-1 sm:flex-none"
        >
          Retail
        </Button>
        <Button
          variant={priceType === "wholesale" ? "default" : "secondary"}
          size="sm"
          onClick={() => onPriceTypeChange("wholesale")}
          className="flex-1 sm:flex-none"
        >
          Wholesale
        </Button>
      </div>
    </div>
  );
};

export default ShopPriceControls;