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
    <section id="home" className="section-padding bg-gradient-to-br from-white via-gray-50/30 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="mb-6">
              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-bitcoin/10 text-bitcoin border border-bitcoin/20">
                <span className="w-2 h-2 bg-bitcoin rounded-full mr-2 animate-pulse"></span>
                Revolutionary Housing Solutions
              </span>
            </div>
            <h1 className="font-bold text-charcoal leading-tight mb-6">
              <span className="gradient-text">Bitcoin-Powered</span><br />
              Housing for the Homeless
            </h1>
            <p className="text-xl text-text-light mb-8 leading-relaxed max-w-xl">
              We build sustainable shelter solutions by leveraging Bitcoin's revolutionary potential to create lasting change for those most in need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                onClick={() => scrollToSection("donate")}
                className="gradient-primary text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 group"
              >
                <Bitcoin className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
                Donate Bitcoin
              </Button>
              <Button 
                variant="outline"
                onClick={() => scrollToSection("how-it-works")}
                className="border-2 border-bitcoin/30 text-bitcoin hover:bg-bitcoin hover:text-white px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300"
              >
                See How It Works
              </Button>
            </div>
            
            <div className="mt-12 grid grid-cols-3 gap-8 text-center lg:text-left">
              <div>
                <div className="text-2xl font-bold text-charcoal">₿45.67</div>
                <div className="text-sm text-warm-gray">Bitcoin Raised</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-charcoal">127</div>
                <div className="text-sm text-warm-gray">Homes Funded</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-charcoal">892</div>
                <div className="text-sm text-warm-gray">Lives Changed</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Modern affordable housing complex" 
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            {/* Floating stats card */}
            <div className="absolute -bottom-8 -left-8 glass-effect p-6 rounded-2xl shadow-xl border border-white/20">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 gradient-primary rounded-2xl flex items-center justify-center">
                  <Bitcoin className="text-white text-xl" />
                </div>
                <div>
                  <p className="text-sm text-warm-gray">Treasury Growth</p>
                  <p className="text-xl font-bold text-charcoal">+24.3%</p>
                  <p className="text-xs text-green-600">This month</p>
                </div>
              </div>
            </div>
            
            {/* Floating donation card */}
            <div className="absolute -top-4 -right-4 glass-effect p-4 rounded-xl shadow-lg border border-white/20">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-charcoal">Live donations</span>
              </div>
            </div>
            
            {/* Background decoration */}
            <div className="absolute -z-10 -top-20 -right-20 w-40 h-40 bg-bitcoin/10 rounded-full blur-3xl"></div>
            <div className="absolute -z-10 -bottom-20 -left-20 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
