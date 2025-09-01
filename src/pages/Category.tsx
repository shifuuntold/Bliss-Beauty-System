import { Helmet } from "react-helmet-async";
import { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navigation from "@/components/site/Navigation";
import ShopPriceControls, { PriceType, Shop } from "@/components/catalog/ShopPriceControls";
import ProductQuantitySelector from "@/components/catalog/ProductQuantitySelector";
import CartSheet from "@/components/catalog/CartSheet";
import WhatsAppButton from "@/components/catalog/WhatsAppButton";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";

const Category = () => {
  const { category } = useParams<{ category: string }>();
  const { products, loading } = useProducts();
  const [shop, setShop] = useState<Shop>("shop1");
  const [priceType, setPriceType] = useState<PriceType>("retail");
  const [query, setQuery] = useState("");

  const categoryProducts = useMemo(() => {
    return products.filter(p => 
      p.category.toLowerCase() === category?.toLowerCase() &&
      (!query || p.name.toLowerCase().includes(query.toLowerCase()))
    );
  }, [products, category, query]);

  // Orders use Tala prices (shop1) - keeping shop controls for display comparison
  const getPrice = (product: any, shop: Shop, priceType: PriceType) => {
    const shopKey = shop === "shop1" ? "tala" : "machakos";
    return product[`price_${shopKey}_${priceType}`];
  };

  const ksh = new Intl.NumberFormat("en-KE", { style: "currency", currency: "KES" }).format;
  const formatKsh = (amount: number) => ksh(amount).replace("KES", "Ksh");

  const capitalizedCategory = category?.charAt(0).toUpperCase() + category?.slice(1);

  return (
    <>
      <Helmet>
        <title>{capitalizedCategory} - Bliss Beauty & Cosmetics</title>
        <meta name="description" content={`Browse ${category} products at Bliss Beauty & Cosmetics. Quality beauty products with retail & wholesale prices.`} />
        <link rel="canonical" href={`/category/${category}`} />
      </Helmet>

      <Navigation />
      
      <main>
        <section className="pt-24 pb-12 bg-gradient-to-b from-accent/20 to-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="text-center space-y-4">
              <h1 className="text-4xl sm:text-5xl font-light text-primary capitalize">{category} Products</h1>
              <p className="text-lg text-muted-foreground">Browse our {category} collection</p>
            </div>
          </div>
        </section>
        
        <section className="py-10 md:py-14">
          <div className="container mx-auto space-y-6 px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
              <Link to="/catalog">
                <Button variant="outline" size="sm" className="w-full sm:w-auto">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Back to Catalogue</span>
                  <span className="sm:hidden">Back</span>
                </Button>
              </Link>
            </div>

            <div className="flex flex-col gap-3 sm:gap-4 md:flex-row md:items-center md:justify-between">
              <div className="w-full md:max-w-md">
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`Search ${category} products...`}
                  aria-label="Search products"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 items-stretch sm:items-center">
                <CartSheet priceType={priceType} />
                <ShopPriceControls
                  shop={shop}
                  onShopChange={setShop}
                  priceType={priceType}
                  onPriceTypeChange={setPriceType}
                />
              </div>
            </div>

            {loading ? (
              <div className="text-center py-10">Loading products...</div>
            ) : (
              <div className="space-y-3 sm:space-y-4">
                {categoryProducts.map((product) => (
                  <div key={product.id} className="group overflow-hidden transition-transform will-change-transform hover:-translate-y-0.5 rounded-lg border bg-card">
                    <div className="flex gap-3 sm:gap-4 p-3 sm:p-4">
                      {product.category.toLowerCase() !== 'braids' && (
                        <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 overflow-hidden rounded-lg">
                          <img
                            src={product.image_url || "/placeholder.svg"}
                            alt={`${product.name} product image`}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            loading="lazy"
                          />
                        </div>
                      )}
                      <div className="flex-1 space-y-2 sm:space-y-3 min-w-0">
                        <div>
                          <h3 className="text-sm sm:text-base font-semibold truncate">{product.name}</h3>
                          <p className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">{product.category}</p>
                          <p className="mt-1 sm:mt-2 text-base sm:text-lg font-semibold">{formatKsh(getPrice(product, shop, priceType))}</p>
                        </div>
                        <ProductQuantitySelector product={product} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!loading && categoryProducts.length === 0 && (
              <div className="text-center py-10">
                <p className="text-muted-foreground">No products found in this category.</p>
              </div>
            )}

            <div className="text-center space-y-4 pt-6 sm:pt-8">
              <div className="bg-accent/30 border border-primary/10 rounded-xl p-6 sm:p-8 shadow-[--shadow-soft]">
                <h3 className="text-xl font-medium text-primary mb-3">🚚 Free Delivery Available!</h3>
                <p className="text-base sm:text-lg text-muted-foreground mb-6 leading-relaxed">
                  Free delivery done within Machakos.
                </p>
                <WhatsAppButton className="px-10 py-3 w-full sm:w-auto text-base" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Category;