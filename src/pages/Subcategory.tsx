import { Helmet } from "react-helmet-async";
import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import PremiumHeader from "@/components/site/PremiumHeader";
import PremiumFooter from "@/components/site/PremiumFooter";
import PremiumProductCard from "@/components/catalog/PremiumProductCard";
import ProductPagination from "@/components/catalog/ProductPagination";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";

const Subcategory = () => {
  const { category, subcategory } = useParams<{ category: string; subcategory: string }>();
  const { products, loading } = useProducts();

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const categoryMatch = p.category.toLowerCase() === category?.toLowerCase();
      const subcategoryMatch = p.subcategory?.toLowerCase() === subcategory?.toLowerCase().replace(/-/g, ' ');
      return categoryMatch && subcategoryMatch;
    });
  }, [products, category, subcategory]);

  const formatName = (name: string | undefined) => {
    if (!name) return '';
    return name.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  };

  const categoryName = formatName(category);
  const subcategoryName = formatName(subcategory);

  return (
    <>
      <Helmet>
        <title>{subcategoryName} - {categoryName} | Bliss Beauty & Cosmetics</title>
        <meta 
          name="description" 
          content={`Shop ${subcategoryName} in our ${categoryName} collection at Bliss Beauty & Cosmetics. Quality beauty products with retail & wholesale prices.`} 
        />
        <link rel="canonical" href={`/category/${category}/${subcategory}`} />
      </Helmet>

      <PremiumHeader />

      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-accent/20 to-background py-16">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-2 mb-4">
              <Link to={`/category/${category}`}>
                <Button variant="ghost" size="sm" className="gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back to {categoryName}
                </Button>
              </Link>
            </div>
            <div className="text-center space-y-4">
              <h1 className="text-4xl sm:text-5xl font-light text-primary capitalize">
                {subcategoryName}
              </h1>
              <p className="text-lg text-muted-foreground">
                Browse our {subcategoryName.toLowerCase()} collection in {categoryName}
              </p>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                <p className="mt-4 text-muted-foreground">Loading products...</p>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground mb-4">
                  No products found in {subcategoryName}.
                </p>
                <Link to="/shop">
                  <Button variant="outline">Browse All Products</Button>
                </Link>
              </div>
            ) : (
              <ProductPagination products={filteredProducts} productsPerPage={12}>
                {(paginatedProducts) => (
                  <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {paginatedProducts.map((product) => (
                      <PremiumProductCard
                        key={product.id}
                        product={product}
                        showAddToCart={true}
                      />
                    ))}
                  </div>
                )}
              </ProductPagination>
            )}
          </div>
        </section>
      </main>

      <PremiumFooter />
    </>
  );
};

export default Subcategory;
