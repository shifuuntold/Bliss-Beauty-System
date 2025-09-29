import { Helmet } from "react-helmet-async";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PremiumHeader from "@/components/site/PremiumHeader";
import PremiumFooter from "@/components/site/PremiumFooter";
import PremiumProductCard from "@/components/catalog/PremiumProductCard";
import ProductPagination from "@/components/catalog/ProductPagination";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Grid, List, X } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";
import { useShop } from "@/contexts/ShopContext";

const Shop = () => {
  const { products, loading } = useProducts();
  const { shop, priceType, setShop, setPriceType } = useShop();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [activeCategory, setActiveCategory] = useState<string | 'all'>('all');
  const [sortBy, setSortBy] = useState('name');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const categories = useMemo(() => 
    Array.from(new Set(products.map(p => p.category))).sort(), 
    [products]
  );

  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Category filter
    if (activeCategory !== 'all') {
      filtered = filtered.filter(p => p.category === activeCategory);
    }

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      );
    }

    // Sort
    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price_tala_retail - b.price_tala_retail;
        case 'price-high':
          return b.price_tala_retail - a.price_tala_retail;
        case 'category':
          return a.category.localeCompare(b.category);
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return filtered;
  }, [products, activeCategory, searchQuery, sortBy]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams(searchQuery ? { search: searchQuery } : {});
  };

  const clearFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
    setSortBy('name');
    setSearchParams({});
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: "Bliss Beauty & Cosmetics",
    url: window.location.origin,
    description: "Premium beauty products, cosmetics, and hair care in Kenya",
  };

  return (
    <>
      <Helmet>
        <title>Shop - Bliss Beauty & Cosmetics</title>
        <meta name="description" content="Shop premium beauty products, cosmetics, hair care, and more at Bliss Beauty & Cosmetics. Retail and wholesale prices available." />
        <link rel="canonical" href="/shop" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <PremiumHeader />

      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-accent/20 to-background py-16">
          <div className="container mx-auto px-4 sm:px-6 text-center">
            <h1 className="text-4xl sm:text-5xl font-light text-primary mb-4">
              Premium Beauty Collection
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover authentic beauty products from trusted brands. 
              Free delivery available within Machakos.
            </p>
          </div>
        </section>

        {/* Filters & Controls */}
        <section className="border-b bg-secondary/30">
          <div className="container mx-auto px-4 sm:px-6 py-6">
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
              {/* Search & Category */}
              <div className="flex flex-col sm:flex-row gap-4 flex-1">
                <form onSubmit={handleSearch} className="flex gap-2 flex-1 max-w-md">
                  <div className="relative flex-1">
                    <Input
                      type="text"
                      placeholder="Search products..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  </div>
                  <Button type="submit" variant="outline">
                    Search
                  </Button>
                </form>

                <Select value={activeCategory} onValueChange={setActiveCategory}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Shop & Price Controls */}
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">Shop:</span>
                  <Select value={shop} onValueChange={setShop}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="shop1">Tala</SelectItem>
                      <SelectItem value="shop2">Machakos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">Price:</span>
                  <Select value={priceType} onValueChange={setPriceType}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="retail">Retail</SelectItem>
                      <SelectItem value="wholesale">Wholesale</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name">Name A-Z</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="category">Category</SelectItem>
                  </SelectContent>
                </Select>

                {/* View Mode Toggle */}
                <div className="flex items-center border border-border rounded-lg p-1">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className="h-8 w-8 p-0"
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className="h-8 w-8 p-0"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Active Filters */}
            {(searchQuery || activeCategory !== 'all') && (
              <div className="flex items-center gap-2 mt-4">
                <span className="text-sm font-medium">Active filters:</span>
                {searchQuery && (
                  <Badge variant="secondary" className="gap-1">
                    Search: {searchQuery}
                    <X className="h-3 w-3 cursor-pointer" onClick={() => setSearchQuery('')} />
                  </Badge>
                )}
                {activeCategory !== 'all' && (
                  <Badge variant="secondary" className="gap-1">
                    Category: {activeCategory}
                    <X className="h-3 w-3 cursor-pointer" onClick={() => setActiveCategory('all')} />
                  </Badge>
                )}
                <Button variant="ghost" size="sm" onClick={clearFilters} className="text-xs">
                  Clear all
                </Button>
              </div>
            )}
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
                <p className="text-lg text-muted-foreground">No products found matching your criteria.</p>
                <Button onClick={clearFilters} variant="outline" className="mt-4">
                  Clear Filters
                </Button>
              </div>
            ) : (
              <ProductPagination products={filteredProducts} productsPerPage={12}>
                {(paginatedProducts) => (
                  <div className={
                    viewMode === 'grid' 
                      ? "grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                      : "space-y-4"
                  }>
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

export default Shop;