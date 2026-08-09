import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Phone, Sparkles } from "lucide-react";
import { ScrollAnimate } from "@/hooks/useScrollAnimation";

const CTASection = () => {
  return (
    <section className="py-[clamp(3.5rem,8vw,5rem)] gradient-hero relative overflow-hidden noise">
      <div className="absolute inset-0 grid-pattern opacity-[0.07]" />
      <div className="absolute -top-40 left-1/3 w-[min(480px,70vw)] h-[min(480px,70vw)] bg-accent/30 rounded-full blur-3xl animate-float" />
      <div
        className="absolute -bottom-40 right-1/4 w-[min(520px,75vw)] h-[min(520px,75vw)] bg-primary-light/30 rounded-full blur-3xl"
        style={{ animationDelay: "1.5s" }}
      />

      <div className="container mx-auto px-[clamp(1rem,4vw,2rem)] relative z-10">
        <ScrollAnimate>
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-dark text-primary-foreground/90 text-xs font-semibold mb-[clamp(1.25rem,3vw,1.5rem)]">
              <Sparkles className="h-3.5 w-3.5 text-accent-light shrink-0" />
              Let's build something exceptional
            </div>

            <h2 className="text-primary-foreground mb-[clamp(1rem,3vw,1.5rem)] max-w-3xl mx-auto leading-tight text-[clamp(1.5rem,5vw,2.25rem)]">
              Ready to transform your{" "}
              <span className="text-gradient-accent">operations?</span>
            </h2>

            <p className="text-primary-foreground/85 mb-[clamp(2rem,5vw,2.5rem)] max-w-2xl mx-auto leading-relaxed text-[clamp(1rem,2.5vw,1.25rem)]">
              Talk to our experts about how Brickspring solutions can elevate
              efficiency, security, and accuracy across your business.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-[clamp(2.5rem,6vw,3.5rem)]">
              <Link to="/quote" className="w-full sm:w-auto">
                <Button
                  variant="accent"
                  size="lg"
                  className="group w-full sm:w-auto">
                  Request a Quote{" "}
                  <ArrowRight className="ml-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/contact" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto bg-transparent border-2 border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                  Contact Sales
                </Button>
              </Link>
            </div>

            {/* Contact: stacked pills on mobile, inline row from sm: up */}
            <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-4 justify-center items-stretch sm:items-center">
              <a
                href="tel:+254725903309"
                className="flex items-center justify-center gap-2 rounded-full sm:rounded-none bg-primary-foreground/10 sm:bg-transparent px-4 py-2.5 sm:p-0 text-primary-foreground/80 hover:text-accent-light transition-smooth">
                <Phone className="h-4 w-4 shrink-0" />
                <span className="font-medium text-sm">+254 725 903309</span>
              </a>
              <span className="hidden sm:block w-px h-5 bg-primary-foreground/20" />
              <a
                href="mailto:info@brickspring.co.ke"
                className="flex items-center justify-center gap-2 rounded-full sm:rounded-none bg-primary-foreground/10 sm:bg-transparent px-4 py-2.5 sm:p-0 text-primary-foreground/80 hover:text-accent-light transition-smooth">
                <Mail className="h-4 w-4 shrink-0" />
                <span className="font-medium text-sm">
                  info@brickspring.co.ke
                </span>
              </a>
            </div>
          </div>
        </ScrollAnimate>
      </div>
    </section>
  );
};

export default CTASection;
