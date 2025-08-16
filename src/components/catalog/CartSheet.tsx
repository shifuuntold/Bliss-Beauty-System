import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Minus, Plus, Trash2, MessageCircle, Phone } from "lucide-react";
import CallButton from "./CallButton";
import { useCart } from "@/hooks/useCart";
import { supabase } from "@/integrations/supabase/client";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

type Shop = "shop1" | "shop2";
type PriceType = "retail" | "wholesale";

const CartSheet = ({ shop, priceType }: { shop: Shop; priceType: PriceType }) => {
  const { items, updateQuantity, removeFromCart, clearCart, totalItems } = useCart();
  const [whatsappNumbers, setWhatsappNumbers] = useState<{ machakos: string | null; tala: string | null }>({
    machakos: null,
    tala: null
  });
  const [selectedLocation, setSelectedLocation] = useState<"machakos" | "tala">("machakos");

  useEffect(() => {
    const fetchWhatsAppNumbers = async () => {
      try {
        const { data, error } = await supabase.rpc('get_public_settings');
        if (error) throw error;
        if (data?.[0]) {
          setWhatsappNumbers({
            machakos: data[0].whatsapp_machakos,
            tala: data[0].whatsapp_tala
          });
        }
      } catch (error) {
        console.error('Error fetching WhatsApp numbers:', error);
      }
    };

    fetchWhatsAppNumbers();
  }, []);

  const getPrice = (product: any, shop: Shop, priceType: PriceType) => {
    const shopKey = shop === "shop1" ? "tala" : "machakos";
    return product[`price_${shopKey}_${priceType}`];
  };

  const ksh = new Intl.NumberFormat("en-KE", { style: "currency", currency: "KES" }).format;
  const formatKsh = (amount: number) => ksh(amount).replace("KES", "Ksh");

  const totalPrice = items.reduce((sum, item) => {
    const price = getPrice(item.product, shop, priceType);
    return sum + (price * item.quantity);
  }, 0);

  const handleWhatsAppOrder = () => {
    const selectedNumber = whatsappNumbers[selectedLocation];
    if (!selectedNumber || items.length === 0) return;

    const orderSummary = items.map(item => {
      const price = getPrice(item.product, shop, priceType);
      return `• ${item.quantity}x ${item.product.name} - ${formatKsh(price * item.quantity)}`;
    }).join('\n');

    const shopName = shop === "shop1" ? "Tala" : "Machakos";
    const priceTypeText = priceType === "retail" ? "Retail" : "Wholesale";
    const deliveryLocation = selectedLocation === "machakos" ? "Machakos" : "Tala";

    const message = `Hi! I'd like to place an order from Bliss Beauty & Cosmetics:

📍 Shop: ${shopName} (${priceTypeText} prices)
🚚 Delivery from our shop to: ${deliveryLocation}

ORDER DETAILS:
${orderSummary}

Total: ${formatKsh(totalPrice)}

Please confirm availability and delivery details. Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${selectedNumber.replace(/[^\d]/g, '')}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    clearCart();
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="relative">
          <ShoppingCart className="w-4 h-4 mr-2" />
          Cart
          {totalItems > 0 && (
            <Badge variant="destructive" className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
              {totalItems}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Shopping Cart ({totalItems} items)</SheetTitle>
        </SheetHeader>
        
        <div className="flex flex-col h-full">
          <div className="flex-1 space-y-4 py-4">
            {items.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">Your cart is empty</p>
            ) : (
              <>
                {items.map((item) => {
                  const price = getPrice(item.product, shop, priceType);
                  return (
                    <div key={item.product.id} className="flex gap-3 p-3 border rounded-lg">
                      <img
                        src={item.product.image_url || "/placeholder.svg"}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1 space-y-2">
                        <div>
                          <h4 className="font-medium text-sm">{item.product.name}</h4>
                          <p className="text-xs text-muted-foreground">{item.product.category}</p>
                          <p className="text-sm font-semibold">{formatKsh(price)}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <Input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value) || 1)}
                            className="w-16 text-center"
                            min="1"
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeFromCart(item.product.id)}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </>
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t pt-4 space-y-4">
              <div className="flex justify-between text-lg font-semibold">
                <span>Total:</span>
                <span>{formatKsh(totalPrice)}</span>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Delivery Location:</label>
                <Select value={selectedLocation} onValueChange={(value: "machakos" | "tala") => setSelectedLocation(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="machakos">Machakos</SelectItem>
                    <SelectItem value="tala">Tala</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Button
                  onClick={handleWhatsAppOrder}
                  className="w-full"
                  disabled={!whatsappNumbers[selectedLocation]}
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Place Order via WhatsApp
                </Button>
                
                <CallButton 
                  location={selectedLocation}
                  className="w-full"
                  variant="secondary"
                />
              </div>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default CartSheet;