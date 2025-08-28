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

      <main 
        className="min-h-screen flex items-center justify-center p-4 sm:p-8"
        style={{
          background: "linear-gradient(135deg, #ff69b4 0%, #ff1493 50%, #dc143c 100%)"
        }}
      >
        <div className="w-full max-w-6xl mx-auto">
          {/* Sprig & Sky brand text */}
          <div className="mb-6 sm:mb-12">
            <div className="flex items-center gap-2 sm:gap-3 justify-center sm:justify-start">
              <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-black/40 flex items-center justify-center">
                <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-black/40"></div>
              </div>
              <h2 className="text-xl sm:text-2xl font-medium text-black/70">
                Sprig & Sky
              </h2>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-16">
            {/* Logo Section */}
            <div className="flex-shrink-0 flex justify-center lg:justify-start">
              <div 
                className="w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-2xl sm:rounded-3xl flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 relative"
                style={{ backgroundColor: "#1a1a1a" }}
              >
                {/* Woman silhouette with flowing hair */}
                <div className="mb-4 sm:mb-6">
                  <svg
                    width="160"
                    height="112"
                    viewBox="0 0 200 140"
                    className="mx-auto sm:w-[180px] sm:h-[126px] lg:w-[200px] lg:h-[140px]"
                  >
                    <defs>
                      <linearGradient id="hairGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: "#ff69b4" }} />
                        <stop offset="50%" style={{ stopColor: "#ff1493" }} />
                        <stop offset="100%" style={{ stopColor: "#dc143c" }} />
                      </linearGradient>
                    </defs>
                    
                    {/* Flowing hair - left side */}
                    <path
                      d="M60 50 C40 45, 25 55, 20 75 C15 95, 25 115, 45 125 C55 130, 65 125, 70 115 C75 105, 70 95, 65 85 C60 75, 55 65, 60 50"
                      fill="url(#hairGradient)"
                      opacity="0.8"
                    />
                    
                    {/* Flowing hair - right side */}
                    <path
                      d="M140 50 C160 45, 175 55, 180 75 C185 95, 175 115, 155 125 C145 130, 135 125, 130 115 C125 105, 130 95, 135 85 C140 75, 145 65, 140 50"
                      fill="url(#hairGradient)"
                      opacity="0.8"
                    />
                    
                    {/* Main hair mass */}
                    <path
                      d="M100 20 C80 15, 60 25, 50 45 C45 65, 50 85, 60 100 C70 115, 85 125, 100 130 C115 125, 130 115, 140 100 C150 85, 155 65, 150 45 C140 25, 120 15, 100 20"
                      fill="url(#hairGradient)"
                      opacity="0.9"
                    />
                    
                    {/* Face */}
                    <ellipse cx="100" cy="75" rx="22" ry="28" fill="#ff69b4" opacity="0.9" />
                    
                    {/* Closed eyes with eyelashes */}
                    <path d="M88 68 C90 66, 93 66, 95 68" stroke="#1a1a1a" strokeWidth="2.5" fill="none" />
                    <path d="M105 68 C107 66, 110 66, 112 68" stroke="#1a1a1a" strokeWidth="2.5" fill="none" />
                    
                    {/* Eyelashes */}
                    <line x1="86" y1="66" x2="85" y2="62" stroke="#1a1a1a" strokeWidth="1.5" />
                    <line x1="91" y1="65" x2="90" y2="61" stroke="#1a1a1a" strokeWidth="1.5" />
                    <line x1="96" y1="66" x2="97" y2="62" stroke="#1a1a1a" strokeWidth="1.5" />
                    
                    <line x1="104" y1="66" x2="103" y2="62" stroke="#1a1a1a" strokeWidth="1.5" />
                    <line x1="109" y1="65" x2="110" y2="61" stroke="#1a1a1a" strokeWidth="1.5" />
                    <line x1="114" y1="66" x2="115" y2="62" stroke="#1a1a1a" strokeWidth="1.5" />
                    
                    {/* Lips */}
                    <ellipse cx="100" cy="85" rx="7" ry="4" fill="#dc143c" />
                    
                    {/* Hair details/sparkles */}
                    <circle cx="70" cy="40" r="2" fill="#ff69b4" opacity="0.6" />
                    <circle cx="130" cy="45" r="1.5" fill="#ff1493" opacity="0.7" />
                    <circle cx="85" cy="35" r="1" fill="#dc143c" opacity="0.5" />
                    <circle cx="115" cy="38" r="1.5" fill="#ff69b4" opacity="0.6" />
                  </svg>
                </div>
                
                {/* BLISS COSMETICS text */}
                <div className="text-center">
                  <h1 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[0.2em] mb-1 sm:mb-2">
                    BLISS
                  </h1>
                  <p className="text-white text-sm sm:text-lg lg:text-xl tracking-[0.3em] font-light">
                    COSMETICS
                  </p>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold text-black leading-tight mb-4 sm:mb-6">
                Product<br />
                Catalog
              </h2>
              <p className="text-lg sm:text-xl lg:text-2xl text-black/70 mb-8 sm:mb-12 font-medium">
                Choose what's good for you
              </p>
              <Link to="/catalog">
                <button 
                  className="bg-white/90 text-black px-6 py-3 sm:px-8 sm:py-4 rounded-xl text-base sm:text-lg font-semibold shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300"
                >
                  View products
                </button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default LandingPage;