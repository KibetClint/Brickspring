import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Shield,
  Code,
  Link as LinkIcon,
  Camera,
  ArrowRight,
  Check,
} from "lucide-react";
import { ScrollAnimate } from "@/hooks/useScrollAnimation";

const Services = () => {
  const services = [
    {
      title: "Cybersecurity & Pen Testing",
      description:
        "Comprehensive security audits and vulnerability assessments to protect your digital assets.",
      icon: Shield,
      link: "/services/cybersecurity",
      features: [
        "Security Audits",
        "Vulnerability Assessment",
        "Compliance Testing",
      ],
    },
    {
      title: "Web & App Development",
      description:
        "Custom web and mobile applications tailored to your business with modern stacks.",
      icon: Code,
      link: "/services/web-development",
      features: ["Custom Development", "Responsive Design", "Cloud Solutions"],
    },
    {
      title: "Integration Services",
      description:
        "Seamlessly connect your systems and applications for unified data flow.",
      icon: LinkIcon,
      link: "/services/integration",
      features: ["API Integration", "System Migration", "Data Sync"],
    },
    {
      title: "CCTV Installation",
      description:
        "Professional security camera setup and remote monitoring for total peace of mind.",
      icon: Camera,
      link: "/services/cctv-installation",
      features: ["Site Survey", "Pro Installation", "24/7 Support"],
    },
  ];

  return (
    <section className="py-10 sm:py-14 lg:py-20 bg-secondary/40 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-[0.4] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollAnimate>
          <div className="text-center mb-10 sm:mb-12 lg:mb-14 max-w-2xl mx-auto">
            <span className="inline-block px-3 py-1 text-[11px] font-semibold tracking-wider uppercase bg-primary/10 text-primary rounded-full mb-3 sm:mb-4">
              What we do
            </span>
            <h2 className="mb-3 sm:mb-4 text-2xl sm:text-3xl lg:text-4xl leading-tight">
              Professional <span className="text-gradient">services</span>
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-muted-foreground px-2 sm:px-0">
              Expert technology services to elevate your business and secure
              your operations.
            </p>
          </div>
        </ScrollAnimate>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-7 mb-10 sm:mb-12">
          {services.map((service, index) => (
            <ScrollAnimate
              key={index}
              delay={index * 100}
              direction={index % 2 === 0 ? "left" : "right"}>
              <Card className="group hover-lift gradient-card border border-border/60 rounded-xl sm:rounded-2xl p-5 sm:p-6 lg:p-7 h-full relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 sm:w-40 h-32 sm:h-40 bg-accent/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative">
                  <div className="inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl gradient-primary text-primary-foreground shadow-soft mb-4 sm:mb-5 group-hover:scale-110 transition-transform duration-500">
                    <service.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <h3 className="text-lg sm:text-xl lg:text-2xl mb-2 font-display leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 sm:mb-5 text-sm sm:text-[15px] leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-1.5 sm:space-y-2 mb-5 sm:mb-6">
                    {service.features.map((f, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-xs sm:text-sm">
                        <Check className="h-4 w-4 text-accent shrink-0" />
                        <span className="text-foreground/80">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to={service.link}>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="group/btn px-0 hover:bg-transparent hover:text-accent text-primary font-semibold">
                      Learn more{" "}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                  </Link>
                </div>
              </Card>
            </ScrollAnimate>
          ))}
        </div>

        <ScrollAnimate>
          <div className="text-center">
            <Link to="/services" className="inline-block w-full sm:w-auto">
              <Button variant="hero" size="lg" className="w-full sm:w-auto">
                View all services <ArrowRight className="ml-1 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </ScrollAnimate>
      </div>
    </section>
  );
};

export default Services;
