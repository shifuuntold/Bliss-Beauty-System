import { Helmet } from "react-helmet-async";
import { useMemo, useState } from "react";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import CategoryNav from "@/components/catalog/CategoryNav";
import { Link } from "react-router-dom";
import ShopPriceControls, { PriceType, Shop } from "@/components/catalog/ShopPriceControls";
import ProductQuantitySelector from "@/components/catalog/ProductQuantitySelector";
import CartSheet from "@/components/catalog/CartSheet";
import WhatsAppButton from "@/components/catalog/WhatsAppButton";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useProducts } from "@/hooks/useProducts";

const Index = () => {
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
        <title>Bliss Beauty & Cosmetics | Kenya Beauty Catalogue</title>
        <meta name="description" content="Browse weaves, braids, lotions, perfumes & more at Bliss Beauty & Cosmetics. Two shops with retail & wholesale prices." />
        <link rel="canonical" href="/" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <Header />
      <main>
        <Hero />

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
              <div className="flex gap-3 items-center">
                <CartSheet shop={shop} priceType={priceType} />
                <ShopPriceControls
                  shop={shop}
                  onShopChange={setShop}
                  priceType={priceType}
                  onPriceTypeChange={setPriceType}
                />
              </div>
            </div>

            <CategoryNav categories={categories} active={activeCategory} onChange={setActiveCategory} />
            <Separator />

            {loading ? (
              <div className="text-center py-10">Loading products...</div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {filtered.map((product) => (
                  <div key={product.id} className="space-y-2">
                    <div className="group h-full overflow-hidden transition-transform will-change-transform hover:-translate-y-0.5 rounded-lg border bg-card">
                      <div className="relative aspect-square overflow-hidden">
                        <img
                          src={product.image_url || "/placeholder.svg"}
                          alt={`${product.name} product image`}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          loading="lazy"
                        />
                      </div>
                      <div className="p-4 space-y-3">
                        <div>
                          <h3 className="text-base font-semibold truncate">{product.name}</h3>
                          <p className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">{product.category}</p>
                          <p className="mt-2 text-lg font-semibold">{formatKsh(getPrice(product, shop, priceType))}</p>
                        </div>
                        <ProductQuantitySelector product={product} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="text-center space-y-4 pt-8">
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-2">🚚 Free Delivery Available!</h3>
                <p className="text-muted-foreground mb-4">
                  We deliver to your location! Select products, add them to cart, and place your order via WhatsApp.
                  Delivery from our shops to Machakos and Tala areas.
                </p>
                <WhatsAppButton className="px-8" />
              </div>
            </div>
          </div>
        </section>

        <footer id="contact" className="border-t py-10">
          <div className="container mx-auto grid gap-4 text-sm md:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="font-medium">Bliss Beauty & Cosmetics</p>
              <p className="text-muted-foreground">Kenya • Retail & Wholesale • Two shops</p>
              <p className="text-muted-foreground">© {new Date().getFullYear()} Bliss Beauty & Cosmetics</p>
            </div>
            <div>
              <p className="font-medium mb-2">Contact Information</p>
              <p className="text-muted-foreground">Located in Tala and Machakos</p>
              <p className="text-muted-foreground">Quality beauty products at wholesale and retail prices</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
};

export default Index;
