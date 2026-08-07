import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import { ScrollAnimate } from "@/hooks/useScrollAnimation";

const Testimonials = () => {
  const testimonials = [
    { name: "Sarah Johnson", role: "Operations Manager", company: "Global Logistics Inc.", content: "Brickspring's weighbridge management system has revolutionized our operations. The accuracy and reliability are unmatched.", rating: 5, initials: "SJ" },
    { name: "Michael Chen", role: "IT Director", company: "TechCorp Industries", content: "Their cybersecurity services gave us peace of mind. The penetration testing revealed vulnerabilities we didn't know existed.", rating: 5, initials: "MC" },
    { name: "Emily Rodriguez", role: "Procurement Head", company: "Manufacturing Solutions Ltd.", content: "Outstanding product quality and exceptional customer service. The weighing equipment exceeded our expectations.", rating: 5, initials: "ER" },
  ];

  return (
    <section className="py-20 lg:py-28 bg-background relative overflow-hidden">
      <div className="absolute inset-0 gradient-mesh opacity-60" />
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <ScrollAnimate>
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <span className="inline-block px-3 py-1 text-[11px] font-semibold tracking-wider uppercase bg-accent/10 text-accent rounded-full mb-4">Testimonials</span>
            <h2 className="mb-4">Trusted by <span className="text-gradient">industry leaders</span></h2>
            <p className="text-lg text-muted-foreground">
              Hear what businesses across Kenya and beyond have to say about working with us.
            </p>
          </div>
        </ScrollAnimate>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {testimonials.map((t, index) => (
            <ScrollAnimate key={index} delay={index * 130}>
              <Card className="hover-lift gradient-card border border-border/60 h-full relative overflow-hidden rounded-2xl">
                <div className="absolute -top-2 -right-2 opacity-10">
                  <Quote className="h-24 w-24 text-accent" />
                </div>
                <CardContent className="p-7 relative">
                  <div className="flex mb-5 gap-0.5">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-foreground/85 mb-7 leading-relaxed text-[15px]">"{t.content}"</p>
                  <div className="flex items-center gap-3 pt-5 border-t border-border/60">
                    <div className="h-11 w-11 rounded-full gradient-accent text-accent-foreground flex items-center justify-center font-bold text-sm shrink-0">
                      {t.initials}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role} · <span className="text-accent font-medium">{t.company}</span></p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ScrollAnimate>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
