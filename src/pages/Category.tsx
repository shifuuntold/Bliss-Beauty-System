import { Helmet } from "react-helmet-async";
import { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import PremiumHeader from "@/components/site/PremiumHeader";
import PremiumFooter from "@/components/site/PremiumFooter";
import PremiumProductCard from "@/components/catalog/PremiumProductCard";
import { Button } from "@/components/ui/button";
import { useProducts } from "@/hooks/useProducts";
import { ChevronRight } from "lucide-react";

// Category to subcategories mapping
const categorySubcategories: Record<string, { name: string; items: string[] }[]> = {
  makeup: [
    { name: "Face", items: ["Foundation", "Concealer", "Powder", "Blush", "Highlighter"] },
    { name: "Eyes", items: ["Eyeshadow", "Eyeliner", "Mascara", "Lashes", "Brows"] },
    { name: "Lips", items: ["Lipstick", "Lip Gloss", "Lip Liner", "Lip Balm"] },
    { name: "Tools", items: ["Brushes", "Sponges", "Applicators"] }
  ],
  skincare: [
    { name: "Cleansers", items: ["Face Wash", "Makeup Removers", "Toners"] },
    { name: "Moisturizers", items: ["Day Cream", "Night Cream", "Lotions"] },
    { name: "Treatments", items: ["Serums", "Oils", "Masks", "Exfoliators"] },
    { name: "Sun Care", items: ["Sunscreen", "After Sun Care"] }
  ],
  hair: [
    { name: "Extensions", items: ["Wigs", "Weaves"] },
    { name: "Braids", items: ["Avvis", "Jibambe", "Abuja", "Pamoja", "Makeba"] },
    { name: "Hairpieces", items: ["Ponytails", "Clip-ins", "Toppers"] },
    { name: "Hair Accessories", items: ["Clips", "Bands", "Bonnets"] }
  ],
  fragrances: [
    { name: "Perfumes", items: ["Women's Perfume", "Men's Cologne", "Unisex Scents"] },
    { name: "Body Scents", items: ["Body Mists & Sprays"] }
  ],
  "nail care": [
    { name: "Polish", items: ["Gel", "Matte", "Glossy", "Glitter"] },
    { name: "Extensions", items: ["Acrylics", "Press-ons", "Tips"] },
    { name: "Tools", items: ["Files", "Buffers", "UV Lamps", "Kits"] },
    { name: "Treatments", items: ["Cuticle Oil", "Strengtheners", "Removers"] }
  ],
  "bath & body": [
    { name: "Cleansers", items: ["Body Wash & Soaps"] },
    { name: "Moisturizers", items: ["Lotions & Creams"] },
    { name: "Treatments", items: ["Scrubs & Exfoliators"] },
    { name: "Fragrances", items: ["Deodorants & Body Sprays"] }
  ],
  accessories: [
    { name: "Beauty Tools", items: ["Mirrors", "Tweezers", "Eyelash Curlers"] },
    { name: "Hair Accessories", items: ["Hair Clips", "Hair Bands", "Scarves"] },
    { name: "Storage", items: ["Cosmetic Bags & Organizers"] }
  ],
  "men's grooming": [
    { name: "Beard Care", items: ["Oils", "Balms", "Kits"] },
    { name: "Shaving", items: ["Razors", "Creams", "Aftershave"] },
    { name: "Hair Styling", items: ["Gels", "Sprays", "Hair food"] }
  ],
  offers: [
    { name: "Deals", items: ["Special Deals", "Clearance", "Newly Stocked"] }
  ]
};

const Category = () => {
  const { category } = useParams<{ category: string }>();
  const { products, loading } = useProducts();
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);

  const decodedCategory = category ? decodeURIComponent(category).toLowerCase() : "";
  const subcategories = categorySubcategories[decodedCategory] || [];

  const categoryProducts = useMemo(() => {
    let filtered = products.filter(p => 
      p.category.toLowerCase() === decodedCategory
    );
    
    if (selectedSubcategory) {
      filtered = filtered.filter(p => 
        p.subcategory?.toLowerCase() === selectedSubcategory.toLowerCase()
      );
    }
    
    return filtered;
  }, [products, decodedCategory, selectedSubcategory]);

  const capitalizedCategory = decodedCategory
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return (
    <>
      <Helmet>
        <title>{capitalizedCategory} - Bliss Beauty & Cosmetics</title>
        <meta name="description" content={`Browse ${capitalizedCategory} products at Bliss Beauty & Cosmetics. Quality beauty products with retail & wholesale prices.`} />
        <link rel="canonical" href={`/category/${category}`} />
      </Helmet>

      <PremiumHeader />
      
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="pt-8 pb-6 bg-gradient-to-b from-accent/20 to-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground font-medium">{capitalizedCategory}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-light text-primary capitalize">{capitalizedCategory}</h1>
            <p className="text-muted-foreground mt-2">Browse our {capitalizedCategory.toLowerCase()} collection</p>
          </div>
        </section>

        {/* Subcategories Section */}
        {subcategories.length > 0 && (
          <section className="py-6 border-b border-border/50">
            <div className="container mx-auto px-4 sm:px-6">
              <h2 className="text-lg font-medium mb-4">Shop by Subcategory</h2>
              <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                <button
                  onClick={() => setSelectedSubcategory(null)}
                  className={`p-4 rounded-xl border-2 transition-all text-center ${
                    !selectedSubcategory 
                      ? "border-primary bg-primary/5 text-primary" 
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <span className="font-medium">All {capitalizedCategory}</span>
                </button>
                {subcategories.map((sub) => (
                  <Link
                    key={sub.name}
                    to={`/category/${encodeURIComponent(decodedCategory)}/${encodeURIComponent(sub.name.toLowerCase().replace(/\s+/g, '-'))}`}
                    className="p-4 rounded-xl border-2 border-border hover:border-primary/50 transition-all text-center group"
                  >
                    <span className="font-medium group-hover:text-primary transition-colors">{sub.name}</span>
                    <p className="text-xs text-muted-foreground mt-1">{sub.items.length} types</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
        
        {/* Products Section */}
        <section className="py-8">
          <div className="container mx-auto px-4 sm:px-6">
            {loading ? (
              <div className="text-center py-16">
                <div className="inline-block w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                <p className="mt-4 text-muted-foreground">Loading products...</p>
              </div>
            ) : categoryProducts.length > 0 ? (
              <>
                <p className="text-sm text-muted-foreground mb-6">{categoryProducts.length} products found</p>
                <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                  {categoryProducts.map((product) => (
                    <PremiumProductCard
                      key={product.id}
                      product={product}
                      showAddToCart={true}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-16">
                <p className="text-lg text-muted-foreground mb-4">No products found in this category yet.</p>
                <Button asChild>
                  <Link to="/shop">Browse All Products</Link>
                </Button>
              </div>
            )}
          </div>
        </section>
      </main>
      
      <PremiumFooter />
    </>
  );
};

export default Category;