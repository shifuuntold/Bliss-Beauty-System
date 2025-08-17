import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import blissLogo from "@/assets/bliss-logo.png";

const LandingPage = () => {
  return (
    <>
      <Helmet>
        <title>Bliss Cosmetics - Premium Beauty Products</title>
        <meta name="description" content="Discover premium beauty products from Bliss Cosmetics. Quality weaves, braids, lotions, perfumes & more with retail & wholesale pricing." />
        <link rel="canonical" href="/" />
      </Helmet>

      <main className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-6xl mx-auto">
          <div 
            className="relative overflow-hidden rounded-3xl p-8 md:p-16"
            style={{
              background: "linear-gradient(135deg, #ff6b9d 0%, #c44569 30%, #f8b500 100%)"
            }}
          >
            {/* Brand name in top left */}
            <div className="absolute top-6 left-6 md:top-8 md:left-8">
              <h2 className="text-lg md:text-xl font-semibold text-black/70">
                Sprig & Sky
              </h2>
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
              {/* Logo Section */}
              <div className="flex-shrink-0">
                <div className="w-80 h-80 md:w-96 md:h-96 bg-black rounded-3xl flex items-center justify-center p-8">
                  <div className="text-center">
                    {/* Woman silhouette with flowing hair */}
                    <div className="mb-6">
                      <svg
                        width="200"
                        height="150"
                        viewBox="0 0 200 150"
                        className="mx-auto"
                      >
                        <defs>
                          <linearGradient id="hairGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style={{ stopColor: "#ff6b9d" }} />
                            <stop offset="100%" style={{ stopColor: "#c44569" }} />
                          </linearGradient>
                        </defs>
                        {/* Flowing hair */}
                        <path
                          d="M100 30 C120 25, 140 35, 150 55 C160 75, 155 95, 145 110 C135 125, 120 135, 100 140 C80 135, 65 125, 55 110 C45 95, 40 75, 50 55 C60 35, 80 25, 100 30 Z"
                          fill="url(#hairGradient)"
                          opacity="0.9"
                        />
                        {/* Face */}
                        <ellipse cx="100" cy="70" rx="25" ry="30" fill="#ff6b9d" />
                        {/* Eyes */}
                        <circle cx="92" cy="65" r="2" fill="black" />
                        <circle cx="108" cy="65" r="2" fill="black" />
                        {/* Lips */}
                        <ellipse cx="100" cy="75" rx="4" ry="2" fill="#c44569" />
                      </svg>
                    </div>
                    
                    <img 
                      src={blissLogo} 
                      alt="Bliss Cosmetics Logo" 
                      className="w-32 h-auto mx-auto mb-2"
                    />
                    <div className="text-white">
                      <h1 className="text-4xl md:text-5xl font-bold tracking-wider">BLISS</h1>
                      <p className="text-lg tracking-[0.3em] mt-1">COSMETICS</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="flex-1 text-center lg:text-left">
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-black mb-4">
                  Product
                  <br />
                  Catalog
                </h2>
                <p className="text-xl md:text-2xl text-black/80 mb-8 font-medium">
                  Choose what's good for you
                </p>
                <Link to="/catalog">
                  <Button 
                    size="lg" 
                    className="bg-white/90 text-black hover:bg-white text-lg px-8 py-6 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    View products
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default LandingPage;