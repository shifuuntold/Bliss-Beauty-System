import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export interface CategoryNavProps {
  categories: string[];
  active: string | "all";
  onChange: (cat: string | "all") => void;
}

const CategoryNav = ({ categories, active, onChange }: CategoryNavProps) => {
  return (
    <nav id="categories" aria-label="Product categories" className="w-full">
      <div className="container mx-auto">
        <div className="flex gap-2 overflow-x-auto pb-2">
          <Button
            variant={active === "all" ? "default" : "secondary"}
            size="sm"
            onClick={() => onChange("all")}
          >
            All
          </Button>
          {categories.map((c) => (
            <Link key={c} to={`/category/${c.toLowerCase()}`}>
              <Button
                variant="secondary"
                size="sm"
                className="capitalize"
              >
                {c}
              </Button>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default CategoryNav;