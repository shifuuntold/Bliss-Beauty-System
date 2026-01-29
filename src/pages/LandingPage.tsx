import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useMemo } from "react";
import { useProducts } from "@/hooks/useProducts";
import { useShop } from "@/contexts/ShopContext";
import PremiumHeader from "@/components/site/PremiumHeader";
import PremiumFooter from "@/components/site/PremiumFooter";
import PremiumProductCard from "@/components/catalog/PremiumProductCard";

const LandingPage = () => {
  const { products, loading } = useProducts();
  const { getPrice, formatKsh } = useShop();
  
  // Only show products that have valid images
  const featuredProducts = useMemo(() => 
    products.filter(p => p.image_url && p.image_url !== "/placeholder.svg" && p.image_url.trim() !== "").slice(0, 8), 
    [products]
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Bliss Beauty & Cosmetics",
    url: window.location.origin,
    description: "Premium beauty products, cosmetics, and hair care in Kenya",
  };

  return (
    <>
      <Helmet>
        <title>Bliss Beauty & Cosmetics | Premium Beauty Products in Kenya</title>
        <meta name="description" content="Discover premium beauty products at Bliss Beauty & Cosmetics. Quality cosmetics, hair care, and beauty essentials in Kenya. Retail and wholesale available." />
        <meta name="keywords" content="beauty products Kenya, cosmetics Machakos, hair care Tala, makeup, skincare, wholesale beauty" />
        <link rel="canonical" href="/" />
        <link rel="preload" href="/lovable-uploads/04db6da8-a3b6-4410-b4d2-b1ae2f3993f9.png" as="image" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <PremiumHeader />
      
      <main>
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-accent/20 to-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="text-center space-y-8 max-w-4xl mx-auto">
              <div className="space-y-4">
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-light text-primary leading-tight">
                  Premium Beauty
                  <br />
                  <span className="text-primary-muted">Collection</span>
                </h1>
                <p className="text-xl sm:text-2xl text-muted-foreground font-light leading-relaxed max-w-2xl mx-auto">
                  Discover authentic beauty products crafted for the modern woman. 
                  From makeup to hair care, find everything you need to enhance your natural beauty.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
                <Button asChild size="lg" className="bg-gradient-to-r from-primary to-primary-muted hover:shadow-[--shadow-cta] transition-all duration-300 hover:scale-[1.02] px-8 py-3 text-base font-medium">
                  <Link to="/shop">Start Shopping</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 px-8 py-3 text-base font-medium">
                  <Link to="/catalog">Browse Catalog</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="featured-products" className="py-16 bg-gradient-to-b from-background to-secondary/30">
          <div className="container mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-light text-primary">Featured Products</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Discover our curated selection of premium beauty products from trusted brands
              </p>
            </div>

            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                <p className="mt-4 text-muted-foreground">Loading products...</p>
              </div>
            ) : (
              <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {featuredProducts.map((product) => (
                  <PremiumProductCard
                    key={product.id}
                    product={product}
                    showAddToCart={false}
                  />
                ))}
              </div>
            )}

            <div className="text-center pt-8">
              <Button asChild size="lg" className="bg-gradient-to-r from-primary to-primary-muted hover:shadow-[--shadow-cta] transition-all duration-300 hover:scale-[1.02] px-8 py-3 text-base font-medium">
                <Link to="/shop">Shop All Products</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-r from-accent/20 to-secondary/20">
          <div className="container mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-light text-primary">Start Shopping Today</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Browse our complete catalog, add products to your cart, and enjoy free delivery within Machakos. 
                M-Pesa payment available for your convenience.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button asChild size="lg" className="bg-gradient-to-r from-primary to-primary-muted hover:shadow-[--shadow-cta] transition-all duration-300 hover:scale-[1.02] px-8 py-3 text-base font-medium">
                <Link to="/shop">Start Shopping</Link>
              </Button>
            </div>

            {/* Payment Methods */}
            <div className="pt-8 space-y-4">
              <p className="text-sm font-medium text-primary">Secure Payment Options</p>
              <div className="flex items-center justify-center gap-4">
                <div className="px-4 py-2 bg-green-100 rounded-lg text-sm font-medium text-green-800 border border-green-200">
                  M-Pesa STK Push
                </div>
                <div className="px-4 py-2 bg-blue-100 rounded-lg text-sm font-medium text-blue-800 border border-blue-200">
                  Cash on Delivery
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PremiumFooter />
    </>
  );
};

export default LandingPage;