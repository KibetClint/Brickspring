import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Phone, Sparkles } from "lucide-react";
import { ScrollAnimate } from "@/hooks/useScrollAnimation";

const CTASection = () => {
  return (
    <section className="py-16 lg:py-20 gradient-hero relative overflow-hidden noise">
      <div className="absolute inset-0 grid-pattern opacity-[0.07]" />
      <div className="absolute -top-40 left-1/3 w-[480px] h-[480px] bg-accent/30 rounded-full blur-3xl animate-float" />
      <div
        className="absolute -bottom-40 right-1/4 w-[520px] h-[520px] bg-primary-light/30 rounded-full blur-3xl"
        style={{ animationDelay: "1.5s" }}
      />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <ScrollAnimate>
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-dark text-primary-foreground/90 text-xs font-semibold mb-6">
              <Sparkles className="h-3.5 w-3.5 text-accent-light" />
              Let's build something exceptional
            </div>
            <h2 className="text-primary-foreground mb-6 max-w-3xl mx-auto">
              Ready to transform your{" "}
              <span className="text-gradient-accent">operations?</span>
            </h2>
            <p className="text-lg sm:text-xl text-primary-foreground/85 mb-10 max-w-2xl mx-auto leading-relaxed">
              Talk to our experts about how Brickspring solutions can elevate
              efficiency, security, and accuracy across your business.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-14">
              <Link to="/quote">
                <Button
                  variant="accent"
                  size="lg"
                  className="group w-full sm:w-auto">
                  Request a Quote{" "}
                  <ArrowRight className="ml-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto bg-transparent border-2 border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                  Contact Sales
                </Button>
              </Link>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 justify-center items-center text-primary-foreground/80">
              <a
                href="tel:+254725903309"
                className="flex items-center gap-2 hover:text-accent-light transition-smooth">
                <Phone className="h-4 w-4" />{" "}
                <span className="font-medium">+254 725 903309</span>
              </a>
              <span className="hidden sm:block w-px h-5 bg-primary-foreground/20" />
              <a
                href="mailto:info@brickspring.co.ke"
                className="flex items-center gap-2 hover:text-accent-light transition-smooth">
                <Mail className="h-4 w-4" />{" "}
                <span className="font-medium">info@brickspring.co.ke</span>
              </a>
            </div>
          </div>
        </ScrollAnimate>
      </div>
    </section>
  );
};

export default CTASection;
