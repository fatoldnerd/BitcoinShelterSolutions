import { Button } from "@/components/ui/button";
import { Bitcoin } from "lucide-react";

export function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="bg-gradient-to-br from-white to-gray-50 py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl lg:text-6xl font-bold text-charcoal leading-tight mb-6">
              Bitcoin-Powered Housing for the Homeless
            </h1>
            <p className="text-xl text-warm-gray mb-8 leading-relaxed">
              We build sustainable shelter solutions by leveraging the power of Bitcoin donations and DeFi finance to create lasting change for those in need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                onClick={() => scrollToSection("donate")}
                className="bg-bitcoin hover:bg-bitcoin-dark text-white px-8 py-4 text-lg shadow-lg"
              >
                <Bitcoin className="mr-2 h-5 w-5" />
                Donate Bitcoin
              </Button>
              <Button 
                variant="outline"
                onClick={() => scrollToSection("how-it-works")}
                className="border-2 border-bitcoin text-bitcoin hover:bg-bitcoin hover:text-white px-8 py-4 text-lg"
              >
                See How It Works
              </Button>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Modern affordable housing complex" 
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-bitcoin rounded-full flex items-center justify-center">
                  <Bitcoin className="text-white text-lg" />
                </div>
                <div>
                  <p className="text-sm text-warm-gray">Bitcoin Treasury</p>
                  <p className="font-semibold text-charcoal">₿45.67</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
