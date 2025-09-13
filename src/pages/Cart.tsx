import { Helmet } from "react-helmet-async";
import Navigation from "@/components/site/Navigation";
import { useCart } from "@/hooks/useCart";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Minus, Plus, Trash2, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

type PriceType = "retail" | "wholesale";

const Cart = () => {
  const { items, updateQuantity, removeFromCart, clearCart } = useCart();
  const [priceType, setPriceType] = useState<PriceType>("retail");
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

  // Orders always use Tala prices (shop1)
  const getPrice = (product: any, priceType: PriceType) => {
    return product[`price_tala_${priceType}`];
  };

  const ksh = new Intl.NumberFormat("en-KE", { style: "currency", currency: "KES" }).format;
  const formatKsh = (amount: number) => ksh(amount).replace("KES", "Ksh");

  const totalPrice = items.reduce((sum, item) => {
    const price = getPrice(item.product, priceType);
    return sum + (price * item.quantity);
  }, 0);

  const handleWhatsAppOrder = () => {
    const selectedNumber = whatsappNumbers[selectedLocation];
    if (!selectedNumber || items.length === 0) return;

    const orderSummary = items.map(item => {
      const price = getPrice(item.product, priceType);
      return `• ${item.quantity}x ${item.product.name} - ${formatKsh(price * item.quantity)}`;
    }).join('\n');

    const priceTypeText = priceType === "retail" ? "Retail" : "Wholesale";
    const deliveryLocation = selectedLocation === "machakos" ? "Machakos" : "Tala";

    const message = `Hi! I'd like to place an order from Bliss Beauty & Cosmetics:

📍 Shop: Tala (${priceTypeText} prices)
🚚 Free delivery within Machakos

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
    <>
      <Helmet>
        <title>Shopping Cart | Bliss Beauty & Cosmetics</title>
        <meta name="description" content="Review your cart and place your order for beauty products from Bliss Beauty & Cosmetics." />
        <link rel="canonical" href="/cart" />
      </Helmet>

      <Navigation />
      <main className="pt-32 pb-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-light text-primary mb-8">Shopping Cart</h1>

            {items.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-lg text-muted-foreground mb-6">Your cart is empty</p>
                <Button onClick={() => window.location.href = '/catalog'}>
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <div className="grid gap-8 lg:grid-cols-3">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                  {items.map((item) => {
                    const price = getPrice(item.product, priceType);
                    return (
                      <div key={item.product.id} className="flex gap-4 p-4 border rounded-xl bg-white shadow-sm">
                        {item.product.image_url && item.product.image_url !== "/placeholder.svg" ? (
                          <img
                            src={item.product.image_url}
                            alt={item.product.name}
                            className="w-24 h-24 object-cover rounded-lg"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center">
                            <span className="text-xs text-gray-400">No Image</span>
                          </div>
                        )}
                        <div className="flex-1 space-y-2">
                          <h3 className="font-medium text-primary">{item.product.name}</h3>
                          <p className="text-sm text-muted-foreground uppercase tracking-wide">{item.product.category}</p>
                          <p className="text-lg font-semibold">{formatKsh(price)}</p>
                          <div className="flex items-center gap-3 mt-4">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="h-8 w-8 p-0"
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <Input
                              type="number"
                              value={item.quantity}
                              onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value) || 1)}
                              className="w-20 text-center h-8"
                              min="1"
                            />
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="h-8 w-8 p-0"
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => removeFromCart(item.product.id)}
                              className="h-8 w-8 p-0 ml-auto text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Order Summary */}
                <div className="bg-gray-50 p-6 rounded-xl h-fit">
                  <h2 className="text-xl font-medium mb-6">Order Summary</h2>
                  
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="text-sm font-medium block mb-2">Price Type:</label>
                      <Select value={priceType} onValueChange={(v) => setPriceType(v as PriceType)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="retail">Retail</SelectItem>
                          <SelectItem value="wholesale">Wholesale</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium block mb-2">Delivery Location:</label>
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
                  </div>

                  <div className="border-t pt-4 mb-6">
                    <div className="flex justify-between text-xl font-semibold">
                      <span>Total:</span>
                      <span>{formatKsh(totalPrice)}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">Free delivery within Machakos</p>
                  </div>

                  <Button
                    onClick={handleWhatsAppOrder}
                    className="w-full"
                    disabled={!whatsappNumbers[selectedLocation]}
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Place Order via WhatsApp
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
};

export default Cart;