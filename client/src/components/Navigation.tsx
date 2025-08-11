import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
      isScrolled ? "bg-white/95 backdrop-blur-sm border-b border-gray-100" : "bg-white/95 backdrop-blur-sm"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <span className="text-2xl font-bold text-charcoal">RD</span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button 
                onClick={() => scrollToSection("home")}
                className="text-text-grey hover:text-electric-blue transition-colors duration-200 font-medium"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="text-text-grey hover:text-electric-blue transition-colors duration-200 font-medium"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("portfolio")}
                className="text-text-grey hover:text-electric-blue transition-colors duration-200 font-medium"
              >
                Portfolio
              </button>
              <button 
                onClick={() => scrollToSection("blog")}
                className="text-text-grey hover:text-electric-blue transition-colors duration-200 font-medium"
              >
                Blog
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="text-text-grey hover:text-electric-blue transition-colors duration-200 font-medium"
              >
                Contact
              </button>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <a href="tel:+1234567890" className="text-text-grey hover:text-electric-blue transition-colors duration-200 flex items-center">
              <Phone className="w-4 h-4 mr-2" />
              <span>(123) 456-7890</span>
            </a>
          </div>

          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-text-grey hover:text-electric-blue transition-colors duration-200"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-100">
              <button 
                onClick={() => scrollToSection("home")}
                className="block px-3 py-2 text-text-grey hover:text-electric-blue transition-colors duration-200 font-medium w-full text-left"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="block px-3 py-2 text-text-grey hover:text-electric-blue transition-colors duration-200 font-medium w-full text-left"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("portfolio")}
                className="block px-3 py-2 text-text-grey hover:text-electric-blue transition-colors duration-200 font-medium w-full text-left"
              >
                Portfolio
              </button>
              <button 
                onClick={() => scrollToSection("blog")}
                className="block px-3 py-2 text-text-grey hover:text-electric-blue transition-colors duration-200 font-medium w-full text-left"
              >
                Blog
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="block px-3 py-2 text-text-grey hover:text-electric-blue transition-colors duration-200 font-medium w-full text-left"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
