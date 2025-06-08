import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function Navigation() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { label: "Home", id: "home" },
    { label: "Our Mission", id: "mission" },
    { label: "How It Works", id: "how-it-works" },
    { label: "Donate", id: "donate" },
    { label: "Transparency", id: "transparency" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <nav className="glass-effect sticky top-0 z-50 border-b border-border/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl gradient-primary neon-glow flex items-center justify-center">
                <span className="text-white font-bold text-xl">₿</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Sats Solv Shelter</h1>
                <p className="text-xs text-warm-gray">Bitcoin-Powered Housing</p>
              </div>
            </div>
          </div>
          
          <div className="hidden lg:block">
            <div className="flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-warm-gray hover:text-white transition-all duration-300 font-medium relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-bitcoin transition-all duration-300 group-hover:w-full neon-glow"></span>
                </button>
              ))}
            </div>
          </div>
          
          <div className="hidden lg:block">
            <Button 
              onClick={() => scrollToSection("donate")}
              className="gradient-primary text-white font-semibold px-8 py-3 rounded-xl neon-glow hover:scale-105 transition-all duration-300"
            >
              Donate Bitcoin
            </Button>
          </div>
          
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-white hover:bg-white/10"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-border/20">
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-4 py-3 text-warm-gray hover:text-white transition-colors duration-200 font-medium rounded-lg hover:bg-white/5"
                >
                  {item.label}
                </button>
              ))}
              <Button 
                onClick={() => scrollToSection("donate")}
                className="w-full gradient-primary text-white font-semibold py-3 rounded-xl mt-6 neon-glow"
              >
                Donate Bitcoin
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
