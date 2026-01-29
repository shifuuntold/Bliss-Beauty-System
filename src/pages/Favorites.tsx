import { Helmet } from "react-helmet-async";
import PremiumHeader from "@/components/site/PremiumHeader";
import PremiumFooter from "@/components/site/PremiumFooter";
import PremiumProductCard from "@/components/catalog/PremiumProductCard";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useFavorites } from "@/hooks/useFavorites";

const Favorites = () => {
  const { favorites } = useFavorites();

  return (
    <>
      <Helmet>
        <title>My Favorites - Bliss Beauty & Cosmetics</title>
        <meta name="description" content="View your saved favorite products at Bliss Beauty & Cosmetics." />
        <link rel="canonical" href="/favorites" />
      </Helmet>

      <PremiumHeader />

      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-accent/20 to-background py-12">
          <div className="container mx-auto px-4 sm:px-6 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Heart className="h-8 w-8 text-primary fill-primary" />
              <h1 className="text-4xl sm:text-5xl font-light text-primary">
                My Favorites
              </h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Your saved products for easy access
            </p>
          </div>
        </section>

        {/* Favorites Section */}
        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6">
            {favorites.length === 0 ? (
              <div className="text-center py-16 space-y-6">
                <div className="w-24 h-24 mx-auto bg-secondary/50 rounded-full flex items-center justify-center">
                  <Heart className="h-12 w-12 text-muted-foreground" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-medium text-foreground">No favorites yet</h2>
                  <p className="text-muted-foreground max-w-md mx-auto">
                    Start adding products to your favorites by clicking the heart icon on any product.
                  </p>
                </div>
                <Button asChild className="bg-gradient-to-r from-primary to-primary-muted hover:shadow-[--shadow-cta] transition-all duration-300">
                  <Link to="/shop">Browse Products</Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                <p className="text-muted-foreground">
                  {favorites.length} {favorites.length === 1 ? 'product' : 'products'} saved
                </p>
                <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {favorites.map((product) => (
                    <PremiumProductCard
                      key={product.id}
                      product={product}
                      showAddToCart={true}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <PremiumFooter />
    </>
  );
};

export default Favorites;
