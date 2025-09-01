import { Helmet } from "react-helmet-async";
import { useMemo, useState } from "react";
import Navigation from "@/components/site/Navigation";
import CategoryNav from "@/components/catalog/CategoryNav";
import { Link } from "react-router-dom";
import ProductQuantitySelector from "@/components/catalog/ProductQuantitySelector";
import CartSheet from "@/components/catalog/CartSheet";
import WhatsAppButton from "@/components/catalog/WhatsAppButton";
import CallButton from "@/components/catalog/CallButton";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useProducts } from "@/hooks/useProducts";

type PriceType = "retail" | "wholesale";

const Order = () => {
  const { products, loading } = useProducts();
  const [priceType, setPriceType] = useState<PriceType>("retail");
  const [activeCategory, setActiveCategory] = useState<string | "all">("all");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => Array.from(new Set(products.map(p => p.category))), [products]);

  const filtered = products.filter(p => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const matchQuery = !query || p.name.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  // Orders always use Tala prices (shop1)
  const getPrice = (product: any, priceType: PriceType) => {
    return product[`price_tala_${priceType}`];
  };

  const ksh = new Intl.NumberFormat("en-KE", { style: "currency", currency: "KES" }).format;
  const formatKsh = (amount: number) => ksh(amount).replace("KES", "Ksh");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Bliss Beauty & Cosmetics",
    url: "/",
    logo: "/favicon.ico",
  };

  return (
    <>
      <Helmet>
        <title>Place Order | Bliss Beauty & Cosmetics</title>
        <meta name="description" content="Place your order for beauty products from Bliss Beauty & Cosmetics. All orders use Tala shop prices." />
        <link rel="canonical" href="/order" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <Navigation />
      <main>
        <section className="pt-32 pb-12 bg-gradient-to-b from-accent/20 to-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="text-center space-y-4">
              <h1 className="text-4xl sm:text-5xl font-light text-primary">Place Your Order</h1>
              <p className="text-lg text-muted-foreground">Free delivery done within Machakos</p>
            </div>
          </div>
        </section>

        <section className="py-10 md:py-14">
          <div className="container mx-auto space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="w-full md:max-w-md">
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products..."
                  aria-label="Search products"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                <CartSheet />
                <div className="flex items-center gap-2 order-3 sm:order-none">
                  <span className="text-sm font-medium">Price Type:</span>
                  <Select value={priceType} onValueChange={(v) => setPriceType(v as PriceType)}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="retail">Retail</SelectItem>
                      <SelectItem value="wholesale">Wholesale</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Link to="/catalog" className="order-1 sm:order-none">
                  <Button variant="outline" className="w-full sm:w-auto">Browse Catalog</Button>
                </Link>
              </div>
            </div>

            <CategoryNav categories={categories} active={activeCategory} onChange={setActiveCategory} />
            
            {loading ? (
              <div className="text-center py-8">Loading products...</div>
            ) : (
              <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                 {filtered.map((product) => {
                   const price = getPrice(product, priceType);
                   return !product.image_url || product.image_url === "/placeholder.svg" ? (
                     // Simple text list for products without images
                     <div key={product.id} className="p-4 bg-background border border-border rounded-xl hover:shadow-[--shadow-card] transition-shadow">
                       <h3 className="font-medium text-primary">{product.name}</h3>
                       <p className="text-sm text-muted-foreground mt-1">{product.category}</p>
                       <p className="text-lg font-semibold text-foreground mt-2">{formatKsh(price)}</p>
                       <div className="mt-3">
                         <ProductQuantitySelector product={product} />
                       </div>
                     </div>
                   ) : (
                     // Image card for products with images
                     <Card key={product.id} className="group h-full overflow-hidden transition-all duration-300 hover:shadow-[--shadow-card] hover:-translate-y-1 rounded-xl border-0 shadow-[--shadow-soft]">
                       <CardHeader className="p-0">
                         <div className="relative aspect-square overflow-hidden rounded-t-xl">
                           <img
                             src={product.image_url}
                             alt={`${product.name} product image`}
                             className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                             loading="lazy"
                           />
                         </div>
                       </CardHeader>
                       <CardContent className="p-4">
                         <CardTitle className="text-base font-medium text-primary truncate">{product.name}</CardTitle>
                         <p className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">{product.category}</p>
                         <p className="mt-3 text-lg font-semibold text-foreground">{formatKsh(price)}</p>
                       </CardContent>
                       <CardFooter className="p-4 pt-0">
                         <ProductQuantitySelector product={product} />
                       </CardFooter>
                     </Card>
                   );
                 })}
              </div>
            )}

            <div className="text-center space-y-6 pt-12">
              <div className="bg-accent/30 border border-primary/10 rounded-xl p-6 sm:p-8 shadow-[--shadow-soft]">
                <h3 className="text-xl font-medium text-primary mb-3">Free Delivery Available!</h3>
                <p className="text-base sm:text-lg text-muted-foreground mb-6 leading-relaxed">
                  Add products to your cart and place your order via WhatsApp. 
                  Free delivery done within Machakos.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
                  <WhatsAppButton className="px-10 py-3 w-full sm:w-auto text-base" />
                  <CallButton className="px-10 py-3 w-full sm:w-auto text-base" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer id="contact" className="border-t py-6 sm:py-10">
          <div className="container mx-auto grid gap-4 sm:gap-6 text-sm grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 px-4 sm:px-6">
            <div>
              <p className="font-medium text-lg mb-3">Bliss Beauty & Cosmetics</p>
              <p className="text-muted-foreground">Kenya • Retail & Wholesale</p>
              <p className="text-muted-foreground">Orders processed from Tala shop</p>
              <p className="text-muted-foreground mt-2">© {new Date().getFullYear()} Bliss Beauty & Cosmetics</p>
            </div>
            <div>
              <p className="font-medium text-lg mb-3">Our Locations</p>
              <p className="text-muted-foreground mb-1">📍 Tala Shop (Orders)</p>
              <p className="text-muted-foreground mb-1">📍 Machakos Shop</p>
              <p className="text-muted-foreground">Quality beauty products at wholesale and retail prices</p>
            </div>
            <div>
              <p className="font-medium text-lg mb-3">Contact Us</p>
              <p className="text-muted-foreground mb-3">Get in touch for orders and inquiries</p>
              <div className="flex flex-col gap-2">
                <CallButton size="sm" className="justify-start" />
                <WhatsAppButton className="justify-start" />
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
};

export default Order;