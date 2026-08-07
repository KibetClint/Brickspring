import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";
import weighingImg from "@/assets/products/weighing/Pallet scale.png";
import cyberImg from "@/assets/products/server-rack.jpg";
import softwareImg from "@/assets/software-solutions.jpg";

const HeroSlider = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 6000, stopOnInteraction: false }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const slides = [
    {
      eyebrow: "Industry-leading",
      title: "Advanced weighing & enterprise technology",
      description:
        "Empowering industries with cutting-edge weighbridge management software, precision weighing equipment, and modern technology services.",
      image: heroImage,
      cta: { text: "Explore Products", link: "/products" },
    },
    {
      eyebrow: "Built to last",
      title: "Precision weighing for every industry",
      description:
        "Industrial-grade scales and systems designed for accuracy, durability, and reliability in the most demanding environments.",
      image: weighingImg,
      cta: { text: "View Equipment", link: "/products/weighing-equipment" },
    },
    {
      eyebrow: "Defend & detect",
      title: "Cybersecurity that protects your business",
      description:
        "Comprehensive penetration testing, security audits, and vulnerability assessments to safeguard your digital infrastructure.",
      image: cyberImg,
      cta: { text: "Learn More", link: "/services/cybersecurity" },
    },
    {
      eyebrow: "Built for scale",
      title: "Enterprise software for modern operations",
      description:
        "Sophisticated weighbridge management, payroll processing, and security systems engineered for high-growth businesses.",
      image: softwareImg,
      cta: { text: "Discover Software", link: "/products/software" },
    },
  ];

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="relative overflow-hidden bg-primary-dark">
      <div className="embla" ref={emblaRef}>
        <div className="embla__container flex">
          {slides.map((slide, index) => (
            <div key={index} className="embla__slide flex-[0_0_100%] min-w-0">
              <div className="relative min-h-[520px] xs:min-h-[560px] sm:min-h-[620px] lg:min-h-[760px] flex items-center">
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary-dark/75 to-primary-dark/10 sm:to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-transparent to-transparent" />
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(180_85%_45%/0.25),transparent_60%)]" />
                  <div className="absolute inset-0 grid-pattern opacity-[0.05]" />
                </div>

                <div className="container mx-auto px-2 sm:px-6 lg:px-8 py-2 sm:py-16 lg:py-20 relative z-10">
                  <div className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-dark text-primary-foreground/90 text-[11px] sm:text-xs font-semibold mb-4 sm:mb-6 animate-fade-in">
                      <Sparkles className="h-3.5 w-3.5 text-accent-light shrink-0" />
                      {slide.eyebrow}
                    </div>
                    <h1
                      className="text-primary-foreground mb-4 sm:mb-6 leading-[1.1] sm:leading-[1.05] text-[1.75rem] xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold animate-slide-up drop-shadow-md"
                      style={{ animationDelay: "0.1s" }}>
                      {slide.title}
                    </h1>
                    <p
                      className="text-sm xs:text-base sm:text-lg lg:text-xl text-primary-foreground/85 mb-6 sm:mb-9 max-w-2xl leading-relaxed animate-slide-up drop-shadow-sm"
                      style={{ animationDelay: "0.2s" }}>
                      {slide.description}
                    </p>
                    <div
                      className="flex flex-col sm:flex-row gap-3 animate-slide-up"
                      style={{ animationDelay: "0.3s" }}>
                      <Link to={slide.cta.link} className="w-full sm:w-auto">
                        <Button
                          variant="accent"
                          size="lg"
                          className="group w-full sm:w-auto">
                          {slide.cta.text}
                          <ArrowRight className="ml-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </Button>
                      </Link>
                      <Link to="/quote" className="w-full sm:w-auto">
                        <Button
                          variant="outline"
                          size="lg"
                          className="w-full sm:w-auto bg-transparent border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                          Request Quote
                        </Button>
                      </Link>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-3 xs:gap-5 sm:gap-8 lg:gap-10 mt-8 sm:mt-12 lg:mt-14 max-w-xl">
                      {[
                        { value: "500+", label: "Clients served" },
                        { value: "15+", label: "Years experience" },
                        { value: "24/7", label: "Support" },
                      ].map((s, i) => (
                        <div
                          key={i}
                          className="border-l-2 border-accent/60 pl-2.5 sm:pl-4 min-w-0">
                          <div className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-primary-foreground font-display truncate drop-shadow-md">
                            {s.value}
                          </div>
                          <div className="text-[10px] xs:text-xs sm:text-sm text-primary-foreground/70 mt-1 leading-tight">
                            {s.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
