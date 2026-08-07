import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight, Scale, Code, Monitor, Download, Sparkles, Package } from "lucide-react";
import { productsData } from "@/data/productsData";
import ProductSearch from "@/components/products/ProductSearch";
import { ScrollAnimate } from "@/hooks/useScrollAnimation";


const categories = [
  { title: "Software Solutions", icon: Code, category: "Software Solutions", link: "/products/software", desc: "Enterprise-grade systems" },
  { title: "Weighing Equipment", icon: Scale, category: "Weighing Equipment", link: "/products/weighing-equipment", desc: "Precision weighing" },
  { title: "Hardware & Accessories", icon: Monitor, category: "Hardware & Accessories", link: "/products/hardware", desc: "Devices & peripherals" },
];

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [showAll, setShowAll] = useState(false);
  const maxPrice = Math.max(...productsData.map(p => p.price || 0));
  const [priceRange, setPriceRange] = useState<[number, number]>([0, maxPrice]);
  const displayLimit = 8;

  const filtered = useMemo(() => {
    let f = productsData;
    if (activeCategory !== "All") f = f.filter(p => p.category === activeCategory);
    if (searchTerm) {
      const t = searchTerm.toLowerCase();
      f = f.filter(p => p.name.toLowerCase().includes(t) || p.description.toLowerCase().includes(t));
    }
    return f.filter(p => {
      const price = p.price || 0;
      return price >= priceRange[0] && price <= priceRange[1];
    });
  }, [searchTerm, priceRange, activeCategory]);

  const displayedProducts = showAll ? filtered : filtered.slice(0, displayLimit);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-primary-dark py-20 lg:py-28">
          <div className="absolute inset-0 gradient-hero opacity-95" />
          <div className="absolute inset-0 grid-pattern opacity-[0.06]" />
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-20 w-96 h-96 bg-primary-light/30 rounded-full blur-3xl" />

          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <ScrollAnimate>
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-dark text-primary-foreground/90 text-xs font-semibold mb-6">
                  <Sparkles className="h-3.5 w-3.5 text-accent-light" />
                  Product Catalog
                </div>
                <h1 className="text-primary-foreground mb-5">
                  Solutions that <span className="text-gradient-accent">move your business</span> forward
                </h1>
                <p className="text-lg sm:text-xl text-primary-foreground/80 mb-8 max-w-2xl leading-relaxed">
                  Explore weighing equipment, enterprise software, and trusted hardware — engineered for precision, scale, and reliability.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href="/brickspring-catalog.pdf" download>
                    <Button variant="accent" size="lg" className="gap-2 w-full sm:w-auto">
                      <Download className="h-4 w-4" /> Download Catalog (PDF)
                    </Button>
                  </a>
                  <Link to="/quote">
                    <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                      Get a Quote
                    </Button>
                  </Link>
                </div>
              </div>
            </ScrollAnimate>
          </div>
        </section>

        {/* CATEGORY CARDS */}
        <section className="py-16 lg:py-20 bg-background relative">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 -mt-32 md:-mt-24 relative z-20">
              {categories.map((cat, i) => (
                <ScrollAnimate key={i} delay={i * 100}>
                  <Link to={cat.link}>
                    <Card className="group hover-lift gradient-card border border-border/60 rounded-2xl p-6 h-full">
                      <div className="flex items-start justify-between mb-5">
                        <div className="h-14 w-14 rounded-2xl gradient-primary text-primary-foreground flex items-center justify-center shadow-soft group-hover:scale-110 transition-transform">
                          <cat.icon className="h-7 w-7" />
                        </div>
                        <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-accent group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
                      </div>
                      <h3 className="text-xl font-display font-bold mb-1">{cat.title}</h3>
                      <p className="text-sm text-muted-foreground">{cat.desc}</p>
                    </Card>
                  </Link>
                </ScrollAnimate>
              ))}
            </div>
          </div>
        </section>

        {/* CATALOG */}
        <section className="pb-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <ScrollAnimate>
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
                <div>
                  <span className="inline-block px-3 py-1 text-[11px] font-semibold tracking-wider uppercase bg-accent/10 text-accent rounded-full mb-3">All products</span>
                  <h2 className="text-3xl sm:text-4xl">Browse the catalog</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["All", ...categories.map(c => c.category)].map(cat => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                        activeCategory === cat
                          ? "bg-primary text-primary-foreground shadow-soft"
                          : "bg-secondary text-foreground/70 hover:bg-secondary/70"
                      }`}
                    >
                      {cat === "Software Solutions" ? "Software" : cat === "Weighing Equipment" ? "Weighing" : cat === "Hardware & Accessories" ? "Hardware" : cat}
                    </button>
                  ))}
                </div>
              </div>
            </ScrollAnimate>

            <ProductSearch
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              priceRange={priceRange}
              onPriceChange={setPriceRange}
              maxPrice={maxPrice}
              resultCount={filtered.length}
              showPriceFilter={false}
            />

            {filtered.length === 0 ? (
              <div className="text-center py-20 rounded-2xl border border-dashed border-border bg-secondary/20">
                <Package className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No products match your filters</h3>
                <p className="text-sm text-muted-foreground mb-4">Try adjusting your search or price range.</p>
                <Button variant="outline" size="sm" onClick={() => { setSearchTerm(""); setPriceRange([0, maxPrice]); setActiveCategory("All"); }}>
                  Reset filters
                </Button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                  {displayedProducts.map((product, idx) => (
                    <ScrollAnimate key={product.slug} delay={Math.min(idx, 8) * 60}>
                      <Link to={`/products/${product.slug}`}>
                        <Card className="group hover-lift overflow-hidden border border-border/60 rounded-2xl h-full flex flex-col gradient-card">
                          <div className="relative aspect-square overflow-hidden bg-secondary/40">
                            {product.images && product.images.length > 0 ? (
                              <img
                                src={product.images[0]}
                                alt={product.name}
                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-expo"
                              />
                            ) : (
                              <div className="h-full flex items-center justify-center">
                                <Package className="h-10 w-10 text-muted-foreground/40" />
                              </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            <span className="absolute top-2 left-2 px-2 py-0.5 bg-background/90 backdrop-blur text-primary text-[10px] font-semibold rounded-full">
                              {product.category === "Hardware & Accessories" ? "Hardware" : product.category === "Software Solutions" ? "Software" : "Weighing"}
                            </span>
                          </div>
                          <div className="p-3 sm:p-4 flex flex-col flex-1">
                            <h4 className="text-xs sm:text-sm font-semibold line-clamp-2 leading-tight mb-1 font-display">{product.name}</h4>
                            {product.capacity && <p className="text-[10px] text-muted-foreground mb-2">{product.capacity}</p>}
                            <div className="mt-auto pt-2 flex items-center justify-between border-t border-border/60">
                              <span className="text-[10px] text-muted-foreground">View details</span>
                              <span className="text-[10px] text-accent font-semibold">→</span>
                            </div>
                          </div>
                        </Card>
                      </Link>
                    </ScrollAnimate>
                  ))}
                </div>
                {filtered.length > displayLimit && (
                  <div className="mt-8 text-center">
                    <Button variant="outline" onClick={() => setShowAll(!showAll)}>
                      {showAll ? "Show Less" : `Show All (${filtered.length} products)`}
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 lg:py-20 relative overflow-hidden">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="relative rounded-3xl gradient-hero overflow-hidden p-10 sm:p-14 lg:p-20 text-center noise">
              <div className="absolute inset-0 grid-pattern opacity-[0.06]" />
              <div className="absolute -top-20 left-1/4 w-72 h-72 bg-accent/30 rounded-full blur-3xl" />
              <div className="relative z-10">
                <ScrollAnimate>
                  <h2 className="text-primary-foreground mb-4">Need help <span className="text-gradient-accent">choosing?</span></h2>
                  <p className="text-base sm:text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
                    Our experts will help you find the right solution for your business — from spec to installation.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link to="/quote"><Button variant="accent" size="lg" className="w-full sm:w-auto">Request Quote <ArrowRight className="ml-1 h-5 w-5" /></Button></Link>
                    <Link to="/contact"><Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary">Contact Sales</Button></Link>
                  </div>
                </ScrollAnimate>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Products;
