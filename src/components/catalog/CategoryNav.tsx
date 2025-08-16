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
        <div className="flex flex-col gap-3 max-w-md mx-auto">
          <Button
            variant={active === "all" ? "default" : "secondary"}
            size="lg"
            onClick={() => onChange("all")}
            className="w-full justify-start"
          >
            All Categories
          </Button>
          {categories.map((c) => (
            <Link key={c} to={`/category/${c.toLowerCase()}`} className="w-full">
              <Button
                variant="secondary"
                size="lg"
                className="capitalize w-full justify-start"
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