import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";

interface CategoryNavigationProps {
  className?: string;
}

const categories = {
  MAKEUP: {
    subcategories: [
      { name: "Face", items: ["Foundation", "Concealer", "Powder", "Blush", "Highlighter"] },
      { name: "Eyes", items: ["Eyeshadow", "Eyeliner", "Mascara", "Lashes", "Brows"] },
      { name: "Lips", items: ["Lipstick", "Lip Gloss", "Lip Liner", "Lip Balm"] },
      { name: "Tools", items: ["Brushes", "Sponges", "Applicators"] }
    ]
  },
  SKINCARE: {
    subcategories: [
      { name: "Cleansers", items: ["Face Wash", "Makeup Removers", "Toners"] },
      { name: "Moisturizers", items: ["Day Cream", "Night Cream", "Lotions"] },
      { name: "Treatments", items: ["Serums", "Oils", "Masks", "Exfoliators"] },
      { name: "Sun Care", items: ["Sunscreen", "After Sun Care"] }
    ]
  },
  HAIR: {
    subcategories: [
      { name: "Extensions", items: ["Wigs", "Weaves"] },
      { name: "Braids", items: ["Avvis", "Jibambe", "Abuja", "Pamoja", "Makeba"] },
      { name: "Hairpieces", items: ["Ponytails", "Clip-ins", "Toppers"] },
      { name: "Hair Accessories", items: ["Clips", "Bands", "Bonnets"] }
    ]
  },
  FRAGRANCES: {
    subcategories: [
      { name: "Perfumes", items: ["Women's Perfume", "Men's Cologne", "Unisex Scents"] },
      { name: "Body Scents", items: ["Body Mists & Sprays"] }
    ]
  },
  "NAIL CARE": {
    subcategories: [
      { name: "Polish", items: ["Gel", "Matte", "Glossy", "Glitter"] },
      { name: "Extensions", items: ["Acrylics", "Press-ons", "Tips"] },
      { name: "Tools", items: ["Files", "Buffers", "UV Lamps", "Kits"] },
      { name: "Treatments", items: ["Cuticle Oil", "Strengtheners", "Removers"] }
    ]
  },
  "BATH & BODY": {
    subcategories: [
      { name: "Cleansers", items: ["Body Wash & Soaps"] },
      { name: "Moisturizers", items: ["Lotions & Creams"] },
      { name: "Treatments", items: ["Scrubs & Exfoliators"] },
      { name: "Fragrances", items: ["Deodorants & Body Sprays"] }
    ]
  },
  ACCESSORIES: {
    subcategories: [
      { name: "Beauty Tools", items: ["Mirrors", "Tweezers", "Eyelash Curlers"] },
      { name: "Hair Accessories", items: ["Hair Clips", "Hair Bands", "Scarves"] },
      { name: "Storage", items: ["Cosmetic Bags & Organizers"] }
    ]
  },
  "MEN'S GROOMING": {
    subcategories: [
      { name: "Beard Care", items: ["Oils", "Balms", "Kits"] },
      { name: "Shaving", items: ["Razors", "Creams", "Aftershave"] },
      { name: "Hair Styling", items: ["Gels", "Sprays", "Hair food"] }
    ]
  },
  OFFERS: {
    subcategories: [
      { name: "Deals", items: ["Special Deals", "Clearance", "Newly Stocked"] }
    ]
  }
};

const CategoryNavigation = ({ className }: CategoryNavigationProps) => {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  return (
    <div className={className}>
      <div style={{ backgroundColor: "#E0E0E0" }} className="border-b border-gray-300">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center h-12 overflow-x-auto scrollbar-hide">
            <div className="flex items-center gap-8 min-w-max">
              {Object.keys(categories).map((category) => (
                <div
                  key={category}
                  className="relative"
                  onMouseEnter={() => setHoveredCategory(category)}
                  onMouseLeave={() => setHoveredCategory(null)}
                >
                  <Link
                    to={`/category/${encodeURIComponent(category.toLowerCase())}`}
                    className="text-sm font-medium uppercase tracking-wide transition-colors hover:text-gray-900 whitespace-nowrap text-gray-600 flex items-center gap-1"
                  >
                    {category}
                    <ChevronDown className="w-3 h-3" />
                  </Link>
                  
                  {/* Dropdown Menu */}
                  {hoveredCategory === category && (
                    <div className="absolute top-full left-0 bg-white border border-gray-200 shadow-lg z-50 min-w-[600px] p-6">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {categories[category as keyof typeof categories].subcategories.map((subcategory) => (
                          <div key={subcategory.name}>
                            <h4 className="font-semibold text-gray-900 mb-3 uppercase text-sm tracking-wide">
                              {subcategory.name}
                            </h4>
                            <ul className="space-y-2">
                              {subcategory.items.map((item) => (
                                <li key={item}>
                                  <Link
                                    to={`/catalog?search=${encodeURIComponent(item)}`}
                                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                                  >
                                    {item}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryNavigation;