import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import PremiumHeader from "@/components/site/PremiumHeader";
import PremiumFooter from "@/components/site/PremiumFooter";
import heroLanding from "@/assets/hero-landing.jpg";

const LandingPage = () => {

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
        {/* Hero Section with Banner Image */}
        <section className="relative overflow-hidden">
          <div className="relative h-[50vh] sm:h-[60vh] lg:h-[70vh]">
            <img
              src={heroLanding}
              alt="Premium beauty products - lipstick, perfume, skincare"
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 container mx-auto pb-8 sm:pb-12 lg:pb-16 px-4 sm:px-6">
              <div className="max-w-3xl">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-primary leading-tight mb-4">
                  Premium Beauty
                  <br />
                  <span className="text-primary-muted">Collection</span>
                </h1>
                <p className="text-lg sm:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl mb-6">
                  Discover authentic beauty products crafted for the modern woman. 
                  From makeup to hair care, find everything you need to enhance your natural beauty.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="bg-gradient-to-r from-primary to-primary-muted hover:shadow-[--shadow-cta] transition-all duration-300 hover:scale-[1.02] px-8 py-3 text-base font-medium">
                    <Link to="/shop">Start Shopping</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 px-8 py-3 text-base font-medium bg-background/80 backdrop-blur-sm">
                    <Link to="/catalog">Browse Catalog</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16 bg-gradient-to-b from-background to-secondary/30">
          <div className="container mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-light text-primary">Shop by Category</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore our wide range of beauty products organized by category
              </p>
            </div>

            <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {[
                { name: "Makeup", icon: "💄" },
                { name: "Skincare", icon: "🧴" },
                { name: "Hair", icon: "💇‍♀️" },
                { name: "Fragrances", icon: "🌸" },
                { name: "Nail Care", icon: "💅" },
                { name: "Bath & Body", icon: "🛁" },
                { name: "Accessories", icon: "✨" },
                { name: "Men's Grooming", icon: "🧔" },
                { name: "Offers", icon: "🏷️" },
              ].map((category) => (
                <Link
                  key={category.name}
                  to={`/category/${encodeURIComponent(category.name.toLowerCase())}`}
                  className="group p-6 bg-background border border-border rounded-xl hover:shadow-[--shadow-card] hover:-translate-y-1 transition-all duration-300 text-center"
                >
                  <div className="text-4xl mb-3">{category.icon}</div>
                  <h3 className="font-medium text-primary group-hover:text-primary-muted transition-colors">
                    {category.name}
                  </h3>
                </Link>
              ))}
            </div>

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