import { Helmet } from "react-helmet-async";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import CategoryNav from "@/components/catalog/CategoryNav";
import ShopPriceControls, { PriceType, Shop } from "@/components/catalog/ShopPriceControls";
import ProductCard, { Product } from "@/components/catalog/ProductCard";
import AddProductDialog from "@/components/catalog/AddProductDialog";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import imgLotion from "@/assets/prod-lotion.jpg";
import imgPerfume from "@/assets/prod-perfume.jpg";
import imgWeave from "@/assets/prod-weave.jpg";
import imgBraids from "@/assets/prod-braids.jpg";
import imgLipstick from "@/assets/prod-lipstick.jpg";
import imgShampoo from "@/assets/prod-shampoo.jpg";

const initialProducts: Product[] = [
  {
    id: "lotion",
    name: "Bliss Hydrating Lotion 400ml",
    category: "lotions",
    image: imgLotion,
    prices: { shop1: { retail: 650, wholesale: 580 }, shop2: { retail: 670, wholesale: 600 } },
  },
  {
    id: "perfume",
    name: "Bliss Eau de Parfum 100ml",
    category: "perfumes",
    image: imgPerfume,
    prices: { shop1: { retail: 4200, wholesale: 3800 }, shop2: { retail: 4350, wholesale: 3950 } },
  },
  {
    id: "weave",
    name: "Bliss Premium Weave 18\" Natural Black",
    category: "weaves",
    image: imgWeave,
    prices: { shop1: { retail: 2200, wholesale: 2000 }, shop2: { retail: 2300, wholesale: 2100 } },
  },
  {
    id: "braids",
    name: "Bliss X-Press Braids 24\" Rich Brown",
    category: "braids",
    image: imgBraids,
    prices: { shop1: { retail: 350, wholesale: 300 }, shop2: { retail: 370, wholesale: 320 } },
  },
  {
    id: "lipstick",
    name: "Bliss Velvet Matte Lipstick Trio",
    category: "makeup",
    image: imgLipstick,
    prices: { shop1: { retail: 1600, wholesale: 1450 }, shop2: { retail: 1650, wholesale: 1500 } },
  },
  {
    id: "shampoo",
    name: "Bliss Nourish Shampoo 500ml",
    category: "haircare",
    image: imgShampoo,
    prices: { shop1: { retail: 780, wholesale: 700 }, shop2: { retail: 820, wholesale: 730 } },
  },
];



const Index = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [shop, setShop] = useState<Shop>("shop1");
  const [priceType, setPriceType] = useState<PriceType>("retail");
  const [activeCategory, setActiveCategory] = useState<string | "all">("all");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => Array.from(new Set(products.map(p => p.category))), [products]);

  const handleAdd = (p: Product) => {
    setProducts(prev => [p, ...prev]);
    toast({ title: "Product added", description: `${p.name} was added successfully.` });
  };

  const handleRemove = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    toast({ title: "Product removed", description: `The product was removed.` });
  };

  const filtered = products.filter(p => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const matchQuery = !query || p.name.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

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
              <ShopPriceControls
                shop={shop}
                onShopChange={setShop}
                priceType={priceType}
                onPriceTypeChange={setPriceType}
              />
            </div>

            <CategoryNav categories={categories} active={activeCategory} onChange={setActiveCategory} />
            <Separator />

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} shop={shop} priceType={priceType} onRemove={handleRemove} />
              ))}
            </div>

            <div className="flex justify-center pt-4">
              {user ? (
                <AddProductDialog onAdd={handleAdd} />
              ) : (
                <p className="text-sm text-muted-foreground">
                  Sign in to manage products. <a href="/auth" className="text-primary underline">Go to sign in</a>
                </p>
              )}
            </div>
          </div>
        </section>

        <footer id="contact" className="border-t py-10">
          <div className="container mx-auto grid gap-2 text-sm">
            <p className="font-medium">Bliss Beauty & Cosmetics</p>
            <p className="text-muted-foreground">Kenya • Retail & Wholesale • Two shops</p>
            <p className="text-muted-foreground">© {new Date().getFullYear()} Bliss Beauty & Cosmetics</p>
          </div>
        </footer>
      </main>
    </>
  );
};

import { useMemo, useState } from "react";
export default Index;
