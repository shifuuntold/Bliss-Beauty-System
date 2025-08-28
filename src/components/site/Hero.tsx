import heroImage from "@/assets/hero-bliss-beauty.jpg";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section aria-label="Bliss Beauty & Cosmetics Hero" className="relative overflow-hidden">
      <div
        className="absolute inset-0 -z-10 animate-bg-pan"
        style={{
          backgroundImage:
            "linear-gradient(120deg, hsl(var(--primary)/0.15), transparent 30%, hsl(var(--primary)/0.15))",
          backgroundSize: "200% 200%",
        }}
      />
      <div className="relative">
        <img
          src={heroImage}
          alt="Bliss Beauty & Cosmetics premium beauty products"
          className="h-[40vh] sm:h-[50vh] md:h-[60vh] lg:h-[62vh] w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 container mx-auto pb-6 px-4 sm:pb-10 md:pb-16">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold max-w-3xl">
            Discover Kenya's favourite beauty — weaves, braids, lotions, perfumes & more
          </h1>
          <p className="mt-2 sm:mt-3 md:mt-4 text-sm sm:text-base text-muted-foreground max-w-2xl">
            Two shops. Retail and wholesale pricing. Browse thousands of products from Bliss Beauty & Cosmetics.
          </p>
          <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row gap-2 sm:gap-3">
            <Button variant="hero" size="lg" asChild className="w-full sm:w-auto">
              <a href="#catalogue" aria-label="Browse catalogue">Browse Catalogue</a>
            </Button>
            <Button variant="outline" size="lg" asChild className="w-full sm:w-auto">
              <a href="#categories" aria-label="Explore categories">Explore Categories</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;