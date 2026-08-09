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
  ArrowUp,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const companyLinks = [
    { name: "About Us", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Services", path: "/services" },
    { name: "Get Quote", path: "/quote" },
    { name: "Contact", path: "/contact" },
    { name: "FAQ", path: "/faq" },
  ];

  const solutionLinks = [
    { name: "Software Solutions", path: "/products/software" },
    { name: "Weighing Equipment", path: "/products/weighing-equipment" },
    { name: "Hardware & Accessories", path: "/products/hardware" },
    { name: "Cybersecurity", path: "/services/cybersecurity" },
    { name: "Web Development", path: "/services/web-development" },
    { name: "CCTV Installation", path: "/services/cctv-installation" },
  ];

  const socials = [
    {
      Icon: Facebook,
      href: "https://facebook.com/brickspring",
      label: "Facebook",
    },
    {
      Icon: Twitter,
      href: "https://twitter.com/brickspring",
      label: "Twitter",
    },
    {
      Icon: Linkedin,
      href: "https://linkedin.com/company/brickspring",
      label: "LinkedIn",
    },
    {
      Icon: Instagram,
      href: "https://instagram.com/brickspring",
      label: "Instagram",
    },
  ];

  return (
    <footer className="bg-primary-dark text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-[0.035]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-light/50 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header row: brand + CTA, as one statement */}
        <div className="py-8 sm:py-10 lg:py-14 border-b border-primary-foreground/10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="max-w-lg">
            <h3 className="font-display text-2xl sm:text-3xl text-primary-foreground/45 mb-3">
              Brickspring
            </h3>
            <p className="text-primary-foreground/60 leading-relaxed text-sm">
              Leading provider of weighing solutions, software, and technology
              services trusted by industries across Kenya and beyond.
            </p>
          </div>

          <Link
            to="/quote"
            className="group inline-flex items-center gap-3 self-start lg:self-auto shrink-0">
            <span className="text-sm sm:text-base font-medium text-primary-foreground group-hover:text-accent-light transition-smooth">
              Start a project
            </span>
            <span className="h-9 w-9 sm:h-10 sm:w-10 rounded-full border border-primary-foreground/25 flex items-center justify-center group-hover:border-accent-light group-hover:bg-accent-light group-hover:text-primary-dark transition-all shrink-0">
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </span>
          </Link>
        </div>

        {/* Link columns */}
        <div className="py-12 sm:py-14 grid grid-cols-2 lg:grid-cols-12 gap-x-6 sm:gap-x-8 gap-y-10">
          <div className="lg:col-span-3 lg:pr-6">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.15em] mb-4 text-primary-foreground/45">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
              {companyLinks.map((l) => (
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

          <div className="lg:col-span-4 lg:px-6 lg:border-l lg:border-primary-foreground/10">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.15em] mb-4 text-primary-foreground/45">
              Solutions
            </h4>
            <ul className="space-y-2.5 text-sm">
              {solutionLinks.map((l) => (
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

          <div className="col-span-2 lg:col-span-5 lg:pl-6 lg:border-l lg:border-primary-foreground/10">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.15em] mb-4 text-primary-foreground/45">
              Get in touch
            </h4>
            <ul className="space-y-3 text-sm mb-6">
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

            {/* Socials: quiet, editorial — not badge circles */}
            <div className="flex items-center gap-5">
              {socials.map(({ Icon, href, label }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-primary-foreground/45 hover:text-accent-light transition-smooth">
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-primary-foreground/10 py-6 flex flex-col-reverse sm:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/40 text-xs">
            © {currentYear} Brickspring. All rights reserved.
          </p>

          <div className="flex items-center gap-5 sm:gap-6">
            <div className="flex gap-5 sm:gap-6 text-xs">
              <Link
                to="/privacy-policy"
                className="text-primary-foreground/40 hover:text-accent-light transition-smooth">
                Privacy Policy
              </Link>
              <Link
                to="/terms-conditions"
                className="text-primary-foreground/40 hover:text-accent-light transition-smooth">
                Terms & Conditions
              </Link>
              <Link
                to="/compliance"
                className="text-primary-foreground/40 hover:text-accent-light transition-smooth">
                Compliance
              </Link>
            </div>

            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="h-8 w-8 rounded-full border border-primary-foreground/15 flex items-center justify-center text-primary-foreground/50 hover:text-accent-light hover:border-accent-light/50 transition-all shrink-0">
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
