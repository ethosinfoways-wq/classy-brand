import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/ClassyWe_logoRecbg.png";

interface FooterProps {
  logoSrc?: string;
}

const Footer = ({ logoSrc }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <img
              src={logoSrc || logo}
              alt="classyWe"
              className="h-14 w-auto object-contain mb-6"
            />

            <p className="text-primary-foreground/80 mb-6 max-w-md leading-relaxed">
              More Than a Gift — it's a thought, wrapped in elegance. We curate
              premium gifting experiences for life's most precious moments.
            </p>

            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/classywe_"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors duration-300"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg mb-6">Quick Links</h4>
            <nav className="space-y-3">
              {[
                { name: "Home", href: "#home" },
                { name: "Collections", href: "#collections" },
                { name: "Why classyWe", href: "#why-us" },
                { name: "Consultation", href: "#consultation" },
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg mb-6">Get in Touch</h4>
            <div className="space-y-4">
              <a
                href="mailto:info@classywe.com"
                className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300"
              >
                <Mail className="w-5 h-5" />
                <span>info@classywe.com</span>
              </a>

              <a
                href="tel:+918320436602"
                className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300"
              >
                <Phone className="w-5 h-5" />
                <span>+91 8320436602</span>
              </a>

              <a
                href="tel:+17277287898"
                className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300"
              >
                <Phone className="w-5 h-5" />
                <span>+1 (727) 728-7898</span>
              </a>

              <a
                href="https://www.google.com/maps/place/7901+4th+St+N+Suite+300,+St.+Petersburg,+FL+33702"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300"
              >
                <MapPin className="w-5 h-5 mt-1" />
                <span>
                  7901 4TH ST N STE 300
                  <br />
                  ST. PETERSBURG, FL 33702
                </span>
              </a>

              <a
                href="https://www.instagram.com/classywe_"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300"
              >
                <Instagram className="w-5 h-5" />
                <span>@classywe</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/60 text-sm">
              © {currentYear} classyWe. All rights reserved.
            </p>
            <p className="text-primary-foreground/60 text-sm font-serif italic">
              “More Than a Gift”
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
