import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Scale, Shield, Cpu } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[560px] sm:min-h-[620px] lg:min-h-[700px] flex items-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Advanced technology solutions"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 gradient-hero opacity-90" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 bg-accent/20 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-5 sm:mb-6">
            <span className="h-2 w-2 bg-accent rounded-full animate-pulse shrink-0" />
            <span className="text-primary-foreground text-xs sm:text-sm font-medium">
              Trusted by 500+ Companies Worldwide
            </span>
          </div>

          <h1 className="text-primary-foreground mb-4 sm:mb-6 leading-tight text-[1.75rem] xs:text-3xl sm:text-4xl lg:text-5xl font-bold">
            Advanced Weighing Solutions & Technology Services
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-primary-foreground/90 mb-7 sm:mb-8 max-w-2xl leading-relaxed">
            Empowering industries with cutting-edge weighbridge management
            software, precision weighing equipment, cybersecurity solutions, and
            enterprise technology services.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-10 sm:mb-12">
            <Link to="/products" className="w-full sm:w-auto">
              <Button
                variant="accent"
                size="lg"
                className="group w-full sm:w-auto">
                Explore Products
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link to="/quote" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Request Quote
              </Button>
            </Link>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-2.5 xs:gap-4 sm:gap-6">
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-2.5 xs:p-3 sm:p-4">
              <div className="flex items-center gap-2 xs:gap-3">
                <Scale className="h-5 w-5 xs:h-6 xs:w-6 sm:h-8 sm:w-8 text-accent-light shrink-0" />
                <div className="min-w-0">
                  <div className="text-base xs:text-lg sm:text-2xl font-bold text-primary-foreground">
                    15+
                  </div>
                  <div className="text-[10px] xs:text-xs sm:text-sm text-primary-foreground/80 leading-tight">
                    Years Experience
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-2.5 xs:p-3 sm:p-4">
              <div className="flex items-center gap-2 xs:gap-3">
                <Shield className="h-5 w-5 xs:h-6 xs:w-6 sm:h-8 sm:w-8 text-accent-light shrink-0" />
                <div className="min-w-0">
                  <div className="text-base xs:text-lg sm:text-2xl font-bold text-primary-foreground">
                    500+
                  </div>
                  <div className="text-[10px] xs:text-xs sm:text-sm text-primary-foreground/80 leading-tight">
                    Clients Served
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-2.5 xs:p-3 sm:p-4">
              <div className="flex items-center gap-2 xs:gap-3">
                <Cpu className="h-5 w-5 xs:h-6 xs:w-6 sm:h-8 sm:w-8 text-accent-light shrink-0" />
                <div className="min-w-0">
                  <div className="text-base xs:text-lg sm:text-2xl font-bold text-primary-foreground">
                    50+
                  </div>
                  <div className="text-[10px] xs:text-xs sm:text-sm text-primary-foreground/80 leading-tight">
                    Product Range
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
