import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <>
      <Helmet>
        <title>Bliss Cosmetics - Premium Beauty Products</title>
        <meta name="description" content="Discover premium beauty products from Bliss Cosmetics. Quality weaves, braids, lotions, perfumes & more with retail & wholesale pricing." />
        <link rel="canonical" href="/" />
      </Helmet>

      <main className="min-h-screen flex items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-7xl mx-auto">
          <div 
            className="relative overflow-hidden rounded-3xl min-h-[70vh] flex items-center"
            style={{
              background: "linear-gradient(135deg, #ff69b4 0%, #ff1493 50%, #dc143c 100%)"
            }}
          >
            {/* Sprig & Sky brand text */}
            <div className="absolute top-8 left-8">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full border-2 border-black/30 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-black/30"></div>
                </div>
                <h2 className="text-xl font-medium text-black/70">
                  Sprig & Sky
                </h2>
              </div>
            </div>

            <div className="flex items-center w-full px-8 md:px-16 py-16 gap-8 md:gap-16">
              {/* Logo Section */}
              <div className="flex-shrink-0">
                <div 
                  className="w-80 h-80 md:w-96 md:h-96 rounded-3xl flex flex-col items-center justify-center p-8 relative"
                  style={{ backgroundColor: "#1a1a1a" }}
                >
                  {/* Woman silhouette with flowing hair */}
                  <div className="mb-8">
                    <svg
                      width="180"
                      height="120"
                      viewBox="0 0 180 120"
                      className="mx-auto"
                    >
                      <defs>
                        <linearGradient id="hairGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" style={{ stopColor: "#ff69b4" }} />
                          <stop offset="50%" style={{ stopColor: "#ff1493" }} />
                          <stop offset="100%" style={{ stopColor: "#dc143c" }} />
                        </linearGradient>
                      </defs>
                      
                      {/* Main hair mass */}
                      <path
                        d="M90 25 C75 20, 60 25, 50 40 C45 50, 45 65, 50 80 C55 95, 70 105, 90 110 C110 105, 125 95, 130 80 C135 65, 135 50, 130 40 C120 25, 105 20, 90 25 Z"
                        fill="url(#hairGradient)"
                        opacity="0.9"
                      />
                      
                      {/* Hair strands */}
                      <path
                        d="M45 70 C35 85, 25 95, 20 105 C15 110, 20 115, 30 110 C40 105, 50 90, 55 75"
                        fill="url(#hairGradient)"
                        opacity="0.8"
                      />
                      <path
                        d="M135 70 C145 85, 155 95, 160 105 C165 110, 160 115, 150 110 C140 105, 130 90, 125 75"
                        fill="url(#hairGradient)"
                        opacity="0.8"
                      />
                      
                      {/* Face */}
                      <ellipse cx="90" cy="65" rx="20" ry="25" fill="#ff69b4" opacity="0.9" />
                      
                      {/* Closed eyes with eyelashes */}
                      <path d="M80 60 C82 58, 85 58, 87 60" stroke="#1a1a1a" strokeWidth="2" fill="none" />
                      <path d="M93 60 C95 58, 98 58, 100 60" stroke="#1a1a1a" strokeWidth="2" fill="none" />
                      
                      {/* Small eyelashes */}
                      <line x1="79" y1="58" x2="78" y2="55" stroke="#1a1a1a" strokeWidth="1" />
                      <line x1="83" y1="57" x2="82" y2="54" stroke="#1a1a1a" strokeWidth="1" />
                      <line x1="87" y1="58" x2="88" y2="55" stroke="#1a1a1a" strokeWidth="1" />
                      
                      <line x1="93" y1="58" x2="92" y2="55" stroke="#1a1a1a" strokeWidth="1" />
                      <line x1="97" y1="57" x2="98" y2="54" stroke="#1a1a1a" strokeWidth="1" />
                      <line x1="101" y1="58" x2="102" y2="55" stroke="#1a1a1a" strokeWidth="1" />
                      
                      {/* Lips */}
                      <ellipse cx="90" cy="75" rx="6" ry="3" fill="#dc143c" />
                    </svg>
                  </div>
                  
                  {/* BLISS COSMETICS text */}
                  <div className="text-center">
                    <h1 className="text-white text-4xl md:text-5xl font-bold tracking-[0.2em] mb-2">
                      BLISS
                    </h1>
                    <p className="text-white text-lg tracking-[0.3em] font-light">
                      COSMETICS
                    </p>
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="flex-1 text-left ml-8 md:ml-16">
                <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-black leading-tight mb-6">
                  Product<br />
                  Catalog
                </h2>
                <p className="text-xl md:text-2xl text-black/80 mb-10 font-medium">
                  Choose what's good for you
                </p>
                <Link to="/catalog">
                  <button 
                    className="bg-white/95 text-black px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300 border border-black/10"
                  >
                    View products
                  </button>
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