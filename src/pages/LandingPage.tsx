import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import CallButton from "@/components/catalog/CallButton";
import WhatsAppButton from "@/components/catalog/WhatsAppButton";

const LandingPage = () => {
  return (
    <>
      <Helmet>
        <title>Bliss Cosmetics - Premium Beauty Products</title>
        <meta name="description" content="Discover premium beauty products from Bliss Cosmetics. Quality weaves, braids, lotions, perfumes & more with retail & wholesale pricing." />
        <link rel="canonical" href="/" />
      </Helmet>

      {/* Categories Navigation Bar Only */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <div style={{ backgroundColor: "#E0E0E0" }} className="border-b border-gray-300">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="flex items-center h-12 overflow-x-auto scrollbar-hide">
              <div className="flex items-center gap-8 min-w-max">
                <Link
                  to="/catalog"
                  className="text-sm font-medium uppercase tracking-wide transition-colors hover:text-gray-900 whitespace-nowrap text-gray-600"
                >
                  MAKEUP
                </Link>
                <Link
                  to="/catalog"
                  className="text-sm font-medium uppercase tracking-wide transition-colors hover:text-gray-900 whitespace-nowrap text-gray-600"
                >
                  SKINCARE
                </Link>
                <Link
                  to="/catalog"
                  className="text-sm font-medium uppercase tracking-wide transition-colors hover:text-gray-900 whitespace-nowrap text-gray-600"
                >
                  HAIR
                </Link>
                <Link
                  to="/catalog"
                  className="text-sm font-medium uppercase tracking-wide transition-colors hover:text-gray-900 whitespace-nowrap text-gray-600"
                >
                  FRAGRANCES
                </Link>
                <Link
                  to="/catalog"
                  className="text-sm font-medium uppercase tracking-wide transition-colors hover:text-gray-900 whitespace-nowrap text-gray-600"
                >
                  NAIL CARE
                </Link>
                <Link
                  to="/catalog"
                  className="text-sm font-medium uppercase tracking-wide transition-colors hover:text-gray-900 whitespace-nowrap text-gray-600"
                >
                  BATH & BODY
                </Link>
                <Link
                  to="/catalog"
                  className="text-sm font-medium uppercase tracking-wide transition-colors hover:text-gray-900 whitespace-nowrap text-gray-600"
                >
                  ACCESSORIES
                </Link>
                <Link
                  to="/catalog"
                  className="text-sm font-medium uppercase tracking-wide transition-colors hover:text-gray-900 whitespace-nowrap text-gray-600"
                >
                  MEN'S GROOMING
                </Link>
                <Link
                  to="/catalog"
                  className="text-sm font-medium uppercase tracking-wide transition-colors hover:text-gray-900 whitespace-nowrap text-gray-600"
                >
                  OFFERS
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Hero Section */}
      <main className="pt-12">
        <section className="pt-32 pb-12 bg-gradient-to-b from-accent/20 to-background">
        <div className="w-full max-w-7xl mx-auto">
          {/* Minimal brand text */}
          <div className="mb-8 sm:mb-16">
            <div className="flex items-center gap-3 justify-center sm:justify-start">
              <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-primary/30 flex items-center justify-center">
                <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-primary/30"></div>
              </div>
              <h2 className="text-lg sm:text-xl font-light text-muted-foreground tracking-wide">
                Beauty & Elegance
              </h2>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-20">
            {/* Logo Section */}
            <div className="flex-shrink-0 flex justify-center lg:justify-start">
              <div 
                className="w-80 h-80 sm:w-96 sm:h-96 lg:w-[28rem] lg:h-[28rem] rounded-3xl flex flex-col items-center justify-center p-8 sm:p-10 lg:p-12 relative shadow-[--shadow-card]"
                style={{ 
                  background: "linear-gradient(145deg, hsl(var(--primary)) 0%, hsl(var(--primary) / 0.9) 100%)"
                }}
              >
                {/* Elegant beauty silhouette */}
                <div className="mb-6 sm:mb-8">
                  <svg
                    width="200"
                    height="140"
                    viewBox="0 0 200 140"
                    className="mx-auto sm:w-[220px] sm:h-[154px] lg:w-[240px] lg:h-[168px]"
                  >
                    <defs>
                      <linearGradient id="elegantGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: "hsl(var(--primary-foreground))" }} />
                        <stop offset="50%" style={{ stopColor: "hsl(var(--primary-accent))" }} />
                        <stop offset="100%" style={{ stopColor: "hsl(var(--primary-foreground))" }} />
                      </linearGradient>
                    </defs>
                    
                    {/* Flowing hair - left side */}
                    <path
                      d="M60 50 C40 45, 25 55, 20 75 C15 95, 25 115, 45 125 C55 130, 65 125, 70 115 C75 105, 70 95, 65 85 C60 75, 55 65, 60 50"
                      fill="url(#elegantGradient)"
                      opacity="0.8"
                    />
                    
                    {/* Flowing hair - right side */}
                    <path
                      d="M140 50 C160 45, 175 55, 180 75 C185 95, 175 115, 155 125 C145 130, 135 125, 130 115 C125 105, 130 95, 135 85 C140 75, 145 65, 140 50"
                      fill="url(#elegantGradient)"
                      opacity="0.8"
                    />
                    
                    {/* Main hair mass */}
                    <path
                      d="M100 20 C80 15, 60 25, 50 45 C45 65, 50 85, 60 100 C70 115, 85 125, 100 130 C115 125, 130 115, 140 100 C150 85, 155 65, 150 45 C140 25, 120 15, 100 20"
                      fill="url(#elegantGradient)"
                      opacity="0.9"
                    />
                    
                    {/* Face */}
                    <ellipse cx="100" cy="75" rx="22" ry="28" fill="hsl(var(--primary-accent))" opacity="0.9" />
                    
                    {/* Closed eyes with eyelashes */}
                    <path d="M88 68 C90 66, 93 66, 95 68" stroke="hsl(var(--primary))" strokeWidth="2.5" fill="none" />
                    <path d="M105 68 C107 66, 110 66, 112 68" stroke="hsl(var(--primary))" strokeWidth="2.5" fill="none" />
                    
                    {/* Eyelashes */}
                    <line x1="86" y1="66" x2="85" y2="62" stroke="hsl(var(--primary))" strokeWidth="1.5" />
                    <line x1="91" y1="65" x2="90" y2="61" stroke="hsl(var(--primary))" strokeWidth="1.5" />
                    <line x1="96" y1="66" x2="97" y2="62" stroke="hsl(var(--primary))" strokeWidth="1.5" />
                    
                    <line x1="104" y1="66" x2="103" y2="62" stroke="hsl(var(--primary))" strokeWidth="1.5" />
                    <line x1="109" y1="65" x2="110" y2="61" stroke="hsl(var(--primary))" strokeWidth="1.5" />
                    <line x1="114" y1="66" x2="115" y2="62" stroke="hsl(var(--primary))" strokeWidth="1.5" />
                    
                    {/* Lips */}
                    <ellipse cx="100" cy="85" rx="7" ry="4" fill="hsl(var(--primary-accent))" />
                  </svg>
                </div>
                
                {/* BLISS COSMETICS text */}
                <div className="text-center">
                  <h1 className="text-primary-foreground text-4xl sm:text-5xl lg:text-6xl font-light tracking-[0.15em] mb-2 sm:mb-3">
                    BLISS
                  </h1>
                  <p className="text-primary-foreground/90 text-base sm:text-xl lg:text-2xl tracking-[0.25em] font-extralight">
                    COSMETICS
                  </p>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="flex-1 text-center lg:text-left max-w-2xl">
              <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-primary leading-[0.9] mb-6 sm:mb-8 tracking-tight">
                Beauty<br />
                <span className="text-muted-foreground">Collection</span>
              </h2>
              <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground mb-10 sm:mb-14 font-light leading-relaxed">
                Discover premium beauty products crafted for the modern woman
              </p>
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                <Link to="/catalog">
                  <Button 
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-base font-medium shadow-[--shadow-soft] hover:shadow-[--shadow-card] transition-all duration-300 rounded-xl min-w-[200px]"
                  >
                    Explore Catalogue
                  </Button>
                </Link>
                <Link to="/order">
                  <Button 
                    variant="outline"
                    size="lg" 
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-base font-medium transition-all duration-300 rounded-xl min-w-[200px]"
                  >
                    Order Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
        </section>
        
        {/* About Section */}
        <section id="about" className="py-20 sm:py-28 bg-secondary/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-3xl sm:text-4xl font-light text-primary mb-6">About Bliss Beauty & Cosmetics</h3>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We offer premium beauty products from two locations in Kenya, providing both retail and wholesale pricing. 
              From luxurious weaves and braids to nourishing lotions and captivating perfumes, we have everything you need to enhance your natural beauty.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 sm:py-28 border-t border-border/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:gap-16 grid-cols-1 lg:grid-cols-3 text-center lg:text-left">
              <div>
                <h4 className="text-lg font-medium text-primary mb-4">Bliss Beauty & Cosmetics</h4>
                <p className="text-muted-foreground mb-2">Premium Beauty Products</p>
                <p className="text-muted-foreground mb-2">Kenya • Retail & Wholesale</p>
                <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Bliss Beauty & Cosmetics</p>
              </div>
              
              <div>
                <h4 className="text-lg font-medium text-primary mb-4">Our Locations</h4>
                <p className="text-muted-foreground mb-2">📍 Tala Shop</p>
                <p className="text-muted-foreground mb-2">📍 Machakos Shop</p>
                <p className="text-muted-foreground">Quality products at competitive prices</p>
              </div>
              
              <div>
                <h4 className="text-lg font-medium text-primary mb-4">Get In Touch</h4>
                <p className="text-muted-foreground mb-4">Contact us for orders and inquiries</p>
                <div className="flex flex-col gap-3">
                  <CallButton 
                    location="tala" 
                    variant="outline" 
                    size="sm" 
                    className="justify-center lg:justify-start"
                  />
                  <WhatsAppButton 
                    className="justify-center lg:justify-start"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default LandingPage;