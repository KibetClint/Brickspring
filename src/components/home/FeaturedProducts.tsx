import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { productsData } from "@/data/productsData";
import { ScrollAnimate } from "@/hooks/useScrollAnimation";

const FeaturedProducts = () => {
  const featuredSlugs = [
    "weighspring",
    "electronic-platform-scale",
    "timespring",
    "secuspring",
    "cs30-android-pos",
    "bluetooth-thermal-printer",
  ];
  const products = featuredSlugs
    .map((slug) => productsData.find((p) => p.slug === slug))
    .filter(Boolean)
    .map((p) => ({ ...p!, image: p!.images?.[0] || "" }));

  return (
    <section className="py-10 sm:py-14 lg:py-20 bg-background relative overflow-hidden">
      <div className="absolute top-1/4 -left-20 w-56 sm:w-72 h-56 sm:h-72 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-64 sm:w-80 h-64 sm:h-80 bg-primary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollAnimate>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 sm:gap-6 mb-8 sm:mb-10 lg:mb-12">
            <div className="max-w-xl">
              <span className="inline-block px-3 py-1 text-[11px] font-semibold tracking-wider uppercase bg-accent/10 text-accent rounded-full mb-3 sm:mb-4">
                Featured
              </span>
              <h2 className="mb-2.5 sm:mb-3 text-2xl sm:text-3xl lg:text-4xl leading-tight">
                Products that{" "}
                <span className="text-gradient">power businesses</span>
              </h2>
              <p className="text-sm sm:text-base lg:text-lg text-muted-foreground">
                Hand-picked solutions trusted across logistics, retail,
                security, and manufacturing.
              </p>
            </div>
            <Link
              to="/products"
              className="hidden sm:inline-flex items-center gap-2 text-primary font-semibold hover:text-accent transition-smooth group shrink-0">
              Explore catalog{" "}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </ScrollAnimate>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6 mb-8 sm:mb-10">
          {products.map((product, index) => (
            <ScrollAnimate key={index} delay={index * 80}>
              <Link to={`/products/${product.slug}`}>
                <Card className="group hover-lift overflow-hidden border border-border/60 rounded-xl sm:rounded-2xl h-full flex flex-col gradient-card">
                  <div className="relative aspect-[4/3] overflow-hidden bg-secondary/40">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-expo"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <span className="absolute top-2 sm:top-3 left-2 sm:left-3 px-2 sm:px-2.5 py-0.5 sm:py-1 bg-background/90 backdrop-blur text-primary text-[9px] sm:text-xs font-semibold rounded-full shadow-sm">
                      {product.category}
                    </span>
                    <div className="absolute top-2 sm:top-3 right-2 sm:right-3 h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                      <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </div>
                  </div>
                  <div className="p-3 sm:p-4 lg:p-5 flex flex-col flex-1">
                    <h3 className="text-xs sm:text-sm lg:text-base font-semibold line-clamp-2 mb-1 font-display leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-muted-foreground line-clamp-2 mb-2.5 sm:mb-3 flex-1">
                      {product.description}
                    </p>
                    <div className="flex items-baseline justify-end pt-2.5 sm:pt-3 border-t border-border/60">
                      <span className="text-[10px] sm:text-[11px] text-accent font-semibold">
                        View →
                      </span>
                    </div>
                  </div>
                </Card>
              </Link>
            </ScrollAnimate>
          ))}
        </div>

        <ScrollAnimate>
          <div className="text-center">
            <Link to="/products" className="inline-block w-full sm:w-auto">
              <Button variant="hero" size="lg" className="w-full sm:w-auto">
                View all products <ArrowRight className="ml-1 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </ScrollAnimate>
      </div>
    </section>
  );
};

export default FeaturedProducts;
