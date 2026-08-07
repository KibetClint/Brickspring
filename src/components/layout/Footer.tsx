import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  ArrowUpRight,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-dark text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-[0.04]" />
      <div className="absolute -top-40 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8 py-16 relative">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h3 className="font-display font-bold text-2xl mb-4">
              <span className="text-gradient-accent">Brickspring</span>
            </h3>
            <p className="text-primary-foreground/70 mb-6 leading-relaxed text-sm">
              Leading provider of weighing solutions, software, and technology
              services trusted by industries across Kenya and beyond.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Facebook, href: "https://facebook.com/brickspring" },
                { Icon: Twitter, href: "https://twitter.com/brickspring" },
                {
                  Icon: Linkedin,
                  href: "https://linkedin.com/company/brickspring",
                },
                { Icon: Instagram, href: "https://instagram.com/brickspring" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 w-9 rounded-full glass-dark flex items-center justify-center hover:bg-accent hover:scale-110 transition-all">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-accent-light">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: "About Us", path: "/about" },
                { name: "Products", path: "/products" },
                { name: "Services", path: "/services" },
                { name: "Get Quote", path: "/quote" },
                { name: "Contact", path: "/contact" },
                { name: "FAQ", path: "/faq" },
              ].map((l) => (
                <li key={l.path}>
                  <Link
                    to={l.path}
                    className="text-primary-foreground/70 hover:text-accent-light transition-smooth">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-accent-light">
              Solutions
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: "Software Solutions", path: "/products/software" },
                {
                  name: "Weighing Equipment",
                  path: "/products/weighing-equipment",
                },
                { name: "Hardware & Accessories", path: "/products/hardware" },
                { name: "Cybersecurity", path: "/services/cybersecurity" },
                { name: "Web Development", path: "/services/web-development" },
                {
                  name: "CCTV Installation",
                  path: "/services/cctv-installation",
                },
              ].map((l) => (
                <li key={l.path}>
                  <Link
                    to={l.path}
                    className="text-primary-foreground/70 hover:text-accent-light transition-smooth">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-accent-light">
              Get in touch
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-accent-light shrink-0" />
                <span className="text-primary-foreground/70">
                  P.O. Box 373-20210, Litein, Kericho, Kenya
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-accent-light shrink-0" />
                <a
                  href="tel:+254725903309"
                  className="text-primary-foreground/70 hover:text-accent-light transition-smooth">
                  +254 725 903309
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-accent-light shrink-0" />
                <a
                  href="mailto:info@brickspring.co.ke"
                  className="text-primary-foreground/70 hover:text-accent-light transition-smooth">
                  info@brickspring.co.ke
                </a>
              </li>
            </ul>
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 mt-5 text-accent-light font-semibold text-sm hover:gap-3 transition-all">
              Start a project <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/50 text-xs">
            © {currentYear} Brickspring. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs">
            <Link
              to="/privacy-policy"
              className="text-primary-foreground/50 hover:text-accent-light transition-smooth">
              Privacy Policy
            </Link>
            <Link
              to="/terms-conditions"
              className="text-primary-foreground/50 hover:text-accent-light transition-smooth">
              Terms & Conditions
            </Link>
            <Link
              to="/compliance"
              className="text-primary-foreground/50 hover:text-accent-light transition-smooth">
              Compliance
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
