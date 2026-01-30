import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/ClassyWe_logoRecbg.png";

interface HeaderProps {
  logoSrc?: string;
}

const Header = ({ logoSrc }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Collections", href: "#collections" },
    { name: "Gifting Solutions", href: "#why-us" },
    { name: "Consultation", href: "#consultation" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-10">
        <div className="flex items-center justify-between min-h-[88px]">
          {/* Logo */}
          <a href="#home" className="flex items-center">
            {logoSrc || logo ? (
              <img
                src={logoSrc || logo}
                alt="classyWe"
                className="h-14 md:h-16 w-auto object-contain"
              />
            ) : (
              <span className="font-serif text-3xl font-semibold text-primary">
                classyWe
              </span>
            )}
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[15px] font-medium text-foreground/80 hover:text-primary transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden lg:block">
            <Button
              variant="elegant"
              size="lg"
              className="px-6 py-3 rounded-xl text-base"
              asChild
            >
              <a href="#consultation">Book Consultation</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-primary"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
            isMobileMenuOpen ? "max-h-96 mt-4" : "max-h-0"
          }`}
        >
          <nav className="flex flex-col gap-4 pb-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-base font-medium text-foreground/80 hover:text-primary transition-colors duration-300 py-2"
              >
                {link.name}
              </a>
            ))}
            <Button
              variant="elegant"
              size="lg"
              className="mt-2 w-fit"
              asChild
            >
              <a href="#consultation">Book Consultation</a>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
