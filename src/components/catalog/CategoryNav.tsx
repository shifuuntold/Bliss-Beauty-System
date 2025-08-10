import { Button } from "@/components/ui/button";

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
            <Button
              key={c}
              variant={active === c ? "default" : "secondary"}
              size="sm"
              onClick={() => onChange(c)}
              className="capitalize"
            >
              {c}
            </Button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default CategoryNav;