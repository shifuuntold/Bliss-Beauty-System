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
import CallButton from "@/components/catalog/CallButton";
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
            
            <div className="text-center space-y-4 pt-8">
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-2">Free Delivery Available!</h3>
                <p className="text-muted-foreground mb-4">
                  We deliver to your location! Browse our categories above, select products, and place your order via WhatsApp.
                  Delivery from our shops to Machakos and Tala areas.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                  <WhatsAppButton className="px-8" />
                  <CallButton className="px-8" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer id="contact" className="border-t py-10">
          <div className="container mx-auto grid gap-6 text-sm md:grid-cols-2 lg:grid-cols-3">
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

export default Index;
