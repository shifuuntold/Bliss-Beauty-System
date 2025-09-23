import { Helmet } from "react-helmet-async";
import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import CategoryNavigation from "@/components/site/CategoryNavigation";
import ProductQuantitySelector from "@/components/catalog/ProductQuantitySelector";
import WhatsAppButton from "@/components/catalog/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { useProducts } from "@/hooks/useProducts";
import { useShop } from "@/contexts/ShopContext";

const Category = () => {
  const { category } = useParams<{ category: string }>();
  const { products, loading } = useProducts();
  const { getPrice, formatKsh } = useShop();
  const [query, setQuery] = useState("");

  const categoryProducts = useMemo(() => {
    return products.filter(p => 
      p.category.toLowerCase() === category?.toLowerCase() &&
      (!query || p.name.toLowerCase().includes(query.toLowerCase()))
    );
  }, [products, category, query]);

  const capitalizedCategory = category?.charAt(0).toUpperCase() + category?.slice(1);

  return (
    <>
      <Helmet>
        <title>{capitalizedCategory} - Bliss Beauty & Cosmetics</title>
        <meta name="description" content={`Browse ${category} products at Bliss Beauty & Cosmetics. Quality beauty products with retail & wholesale prices.`} />
        <link rel="canonical" href={`/category/${category}`} />
      </Helmet>

      <CategoryNavigation />
      
      <main>
        <section className="pt-16 pb-12 bg-gradient-to-b from-accent/20 to-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="text-center space-y-4">
              <h1 className="text-4xl sm:text-5xl font-light text-primary capitalize">{category} Products</h1>
              <p className="text-lg text-muted-foreground">Browse our {category} collection</p>
              <Button variant="outline" asChild className="mt-4">
                <a href="/catalog">View All Products</a>
              </Button>
            </div>
          </div>
        </section>
        
        <section className="py-10 md:py-14">
          <div className="container mx-auto space-y-6 px-4 sm:px-6">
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
                            onLoad={(e) => e.currentTarget.classList.add('loaded')}
                          />
                        </div>
                      )}
                      <div className="flex-1 space-y-2 sm:space-y-3 min-w-0">
                        <div>
                          <h3 className="text-sm sm:text-base font-semibold truncate">{product.name}</h3>
                          <p className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">{product.category}</p>
                          <p className="mt-1 sm:mt-2 text-base sm:text-lg font-semibold">{formatKsh(getPrice(product))}</p>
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