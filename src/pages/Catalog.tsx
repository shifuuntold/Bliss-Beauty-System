import { Helmet } from "react-helmet-async";
import { useMemo, useState } from "react";
import Navigation from "@/components/site/Navigation";
import Hero from "@/components/site/Hero";
import CategoryNav from "@/components/catalog/CategoryNav";
import { Link } from "react-router-dom";
import ShopPriceControls, { PriceType, Shop } from "@/components/catalog/ShopPriceControls";
import WhatsAppButton from "@/components/catalog/WhatsAppButton";
import CallButton from "@/components/catalog/CallButton";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useProducts } from "@/hooks/useProducts";

const Catalog = () => {
  const { products, loading } = useProducts();
  const [shop, setShop] = useState<Shop>("shop1");
  const [priceType, setPriceType] = useState<PriceType>("retail");
  const [activeCategory, setActiveCategory] = useState<string | "all">("all");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => Array.from(new Set(products.map(p => p.category))), [products]);

  const filtered = products.filter(p => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const matchQuery = !query || p.name.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  // Convert database product to display format
  const getPrice = (product: any, shop: Shop, priceType: PriceType) => {
    const shopKey = shop === "shop1" ? "tala" : "machakos";
    return product[`price_${shopKey}_${priceType}`];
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
        <title>Product Catalog | Bliss Beauty & Cosmetics</title>
        <meta name="description" content="Browse our complete catalog of weaves, braids, lotions, perfumes & more at Bliss Beauty & Cosmetics." />
        <link rel="canonical" href="/catalog" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <Navigation />
      <main>
        <section className="pt-32 pb-12 bg-gradient-to-b from-accent/20 to-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="text-center space-y-4">
              <h1 className="text-4xl sm:text-5xl font-light text-primary">Product Catalog</h1>
              <p className="text-lg text-muted-foreground">Browse our complete collection of beauty products</p>
            </div>
          </div>
        </section>

        <section id="catalogue" className="py-10 md:py-14">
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
                <Link to="/order" className="order-1 sm:order-none">
                  <Button className="w-full sm:w-auto">Place Order</Button>
                </Link>
                <div className="order-2 sm:order-none">
                  <ShopPriceControls
                    shop={shop}
                    onShopChange={setShop}
                    priceType={priceType}
                    onPriceTypeChange={setPriceType}
                  />
                </div>
              </div>
            </div>

            <CategoryNav categories={categories} active={activeCategory} onChange={setActiveCategory} />
            
            {loading ? (
              <div className="text-center py-8">Loading products...</div>
            ) : (
              <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filtered.map((product) => {
                  const price = getPrice(product, shop, priceType);
                  
                  // If no image, render as simple text item
                  if (!product.image_url || product.image_url === "/placeholder.svg") {
                    return (
                      <div key={product.id} className="p-4 bg-background border border-border rounded-xl hover:shadow-[--shadow-card] transition-shadow">
                        <h3 className="font-medium text-primary">{product.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{product.category}</p>
                        <p className="text-lg font-semibold text-foreground mt-2">{formatKsh(price)}</p>
                      </div>
                    );
                  }

                  return (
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
                    </Card>
                  );
                })}
              </div>
            )}

            <div className="text-center space-y-4 pt-8">
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 sm:p-6">
                <h3 className="text-lg font-semibold mb-2">Ready to Order?</h3>
                <p className="text-sm sm:text-base text-muted-foreground mb-4">
                  Browse our products above and head to our ordering page to add items to your cart and place your order.
                </p>
                <Link to="/order">
                  <Button size="lg" className="w-full sm:w-auto">Go to Ordering Page</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <footer id="contact" className="border-t py-6 sm:py-10">
          <div className="container mx-auto grid gap-4 sm:gap-6 text-sm grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 px-4 sm:px-6">
            <div>
              <p className="font-medium text-lg mb-3">Bliss Beauty & Cosmetics</p>
              <p className="text-muted-foreground">Kenya • Retail & Wholesale</p>
              <p className="text-muted-foreground">Two shops serving Tala and Machakos</p>
              <p className="text-muted-foreground mt-2">© {new Date().getFullYear()} Bliss Beauty & Cosmetics</p>
            </div>
            <div>
              <p className="font-medium text-lg mb-3">Our Locations</p>
              <p className="text-muted-foreground mb-1">📍 Tala Shop</p>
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

export default Catalog;