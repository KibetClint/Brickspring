import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import { productsData } from "@/data/productsData";
import ProductSearch from "@/components/products/ProductSearch";
import { ScrollAnimate } from "@/hooks/useScrollAnimation";


const subcategories = ["All", "CCTV", "Computers", "Scanners", "Printers", "POS Systems", "Networking", "Accessories"];

const Hardware = () => {
  const [activeTab, setActiveTab] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const allProducts = productsData.filter(p => p.category === "Hardware & Accessories");
  const maxPrice = Math.max(...allProducts.map(p => p.price || 0));
  const [priceRange, setPriceRange] = useState<[number, number]>([0, maxPrice]);

  const products = useMemo(() => {
    let filtered = activeTab === "All" ? allProducts : allProducts.filter(p => p.subcategory === activeTab);
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(p => p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term));
    }
    filtered = filtered.filter(p => {
      const price = p.price || 0;
      return price >= priceRange[0] && price <= priceRange[1];
    });
    return filtered;
  }, [activeTab, searchTerm, priceRange, allProducts]);

  const relatedProducts = productsData.filter(p => p.category !== "Hardware & Accessories").slice(0, 4);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="gradient-hero py-16 sm:py-20 lg:py-28 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary-light rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          </div>
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <ScrollAnimate>
              <div className="max-w-3xl">
                <span className="inline-block px-3 py-1 text-xs font-semibold bg-accent/20 text-accent-foreground rounded-full mb-4">Hardware & Accessories</span>
                <h1 className="text-primary-foreground mb-4 sm:mb-6 text-3xl sm:text-4xl lg:text-5xl">Hardware & Accessories</h1>
                <p className="text-base sm:text-xl text-primary-foreground/90 mb-6 sm:mb-8">
                  CCTV cameras, laptops, printers, POS systems, and networking equipment for complete solutions
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <Link to="/quote">
                    <Button variant="hero" size="lg" className="w-full sm:w-auto">
                      Get Quote <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <a href="/brickspring-catalog.pdf" download>
                    <Button variant="outline" size="lg" className="w-full sm:w-auto bg-white/10 text-white border-white/20 hover:bg-white/20">
                      <Download className="mr-2 h-5 w-5" />
                      Download Catalog
                    </Button>
                  </a>
                </div>
              </div>
            </ScrollAnimate>
          </div>
        </section>

        <section className="py-12 sm:py-16 lg:py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <ScrollAnimate>
              <div className="flex flex-wrap gap-2 mb-6 justify-center">
                {subcategories.map(tab => (
                  <Button key={tab} variant={activeTab === tab ? "default" : "outline"} size="sm" onClick={() => setActiveTab(tab)} className="text-xs sm:text-sm">
                    {tab}
                  </Button>
                ))}
              </div>
            </ScrollAnimate>

            <ProductSearch
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              priceRange={priceRange}
              onPriceChange={setPriceRange}
              maxPrice={maxPrice}
              resultCount={products.length}
              showPriceFilter={false}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {products.map((product, index) => (
                <ScrollAnimate key={index} delay={index * 80}>
                  <Card className="group hover:shadow-2xl transition-smooth border hover:border-accent overflow-hidden flex flex-col h-full">
                    {product.images && product.images.length > 0 && (
                      <div className="relative h-48 sm:h-52 overflow-hidden bg-card">
                        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-smooth" />
                        {product.subcategory && (
                          <div className="absolute top-2 left-2">
                            <span className="px-2 py-0.5 bg-accent text-accent-foreground text-[10px] sm:text-xs font-semibold rounded-full">{product.subcategory}</span>
                          </div>
                        )}
                      </div>
                    )}
                    <CardHeader className="p-4 sm:p-6">
                      <CardTitle className="text-lg sm:text-xl">{product.name}</CardTitle>
                      <p className="text-sm text-muted-foreground pt-1 line-clamp-2">{product.description}</p>
                    </CardHeader>
                    <CardContent className="p-4 sm:p-6 pt-0 mt-auto">
                      <div className="flex gap-2 justify-center">
                        <Link to={`/products/${product.slug}`} className="flex-1">
                          <Button variant="outline" size="sm" className="w-full text-xs sm:text-sm">View Details</Button>
                        </Link>
                        <Link to="/quote" className="flex-1">
                          <Button variant="default" size="sm" className="w-full text-xs sm:text-sm group/btn">
                            Quote <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover/btn:translate-x-1" />
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </ScrollAnimate>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16 lg:py-20 bg-secondary/20">
          <div className="container mx-auto px-4 lg:px-8">
            <ScrollAnimate>
              <h2 className="mb-6 sm:mb-8 text-center text-2xl sm:text-3xl">You May Also Like</h2>
            </ScrollAnimate>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((product, idx) => (
                <ScrollAnimate key={idx} delay={idx * 100}>
                  <Card className="group hover:shadow-xl transition-smooth overflow-hidden h-full">
                    {product.images && product.images.length > 0 && (
                      <div className="relative h-40 overflow-hidden bg-card">
                        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-smooth" />
                        <div className="absolute top-2 left-2">
                          <span className="px-2 py-0.5 bg-accent text-accent-foreground text-[10px] sm:text-xs font-semibold rounded-full">{product.category}</span>
                        </div>
                      </div>
                    )}
                    <CardContent className="p-4">
                      <h4 className="text-sm sm:text-base font-semibold mb-1">{product.name}</h4>
                      <Link to={`/products/${product.slug}`}>
                        <Button variant="outline" size="sm" className="w-full text-xs">View Details</Button>
                      </Link>
                    </CardContent>
                  </Card>
                </ScrollAnimate>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16 lg:py-20 bg-secondary/30">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <ScrollAnimate>
              <h2 className="mb-4 sm:mb-6 text-2xl sm:text-3xl">Looking for Custom Hardware Solutions?</h2>
              <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto">
                We can help you find the right hardware and accessories for your specific requirements
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <Link to="/quote">
                  <Button variant="hero" size="lg" className="w-full sm:w-auto">Request Quote <ArrowRight className="ml-2 h-5 w-5" /></Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">Contact Sales</Button>
                </Link>
              </div>
            </ScrollAnimate>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Hardware;
