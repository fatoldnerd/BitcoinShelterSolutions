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
    <section id="home" className="section-padding gradient-dark overflow-hidden relative">
      {/* Enhanced background effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-20 w-96 h-96 bg-bitcoin/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="text-center lg:text-left">
            <div className="mb-8">
              <span className="inline-flex items-center px-6 py-3 rounded-full text-sm font-medium dark-card text-bitcoin border slick-border neon-glow">
                <span className="w-2 h-2 bg-bitcoin rounded-full mr-3 animate-pulse"></span>
                Revolutionary Housing Solutions
              </span>
            </div>
            <h1 className="font-bold text-white leading-tight mb-8">
              <span className="gradient-text">Bitcoin-Powered</span><br />
              Housing for the Homeless
            </h1>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed max-w-xl">
              We build sustainable shelter solutions by leveraging Bitcoin's revolutionary potential to create lasting change for those most in need.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
              <Button 
                onClick={() => scrollToSection("donate")}
                className="gradient-primary text-white px-10 py-5 text-lg font-semibold rounded-xl neon-glow hover:scale-105 transition-all duration-300 group"
              >
                <Bitcoin className="mr-3 h-6 w-6 group-hover:rotate-12 transition-transform duration-300" />
                Donate Bitcoin
              </Button>
              <Button 
                variant="outline"
                onClick={() => scrollToSection("how-it-works")}
                className="border-2 slick-border text-white hover:bg-bitcoin hover:text-black px-10 py-5 text-lg font-semibold rounded-xl transition-all duration-300 dark-card"
              >
                See How It Works
              </Button>
            </div>
            
            <div className="mt-16 grid grid-cols-3 gap-10 text-center lg:text-left">
              <div className="dark-card rounded-2xl p-6 neon-glow">
                <div className="text-3xl font-bold gradient-text">₿45.67</div>
                <div className="text-sm text-gray-400 mt-2">Bitcoin Raised</div>
              </div>
              <div className="dark-card rounded-2xl p-6 neon-glow">
                <div className="text-3xl font-bold gradient-text">127</div>
                <div className="text-sm text-gray-400 mt-2">Homes Funded</div>
              </div>
              <div className="dark-card rounded-2xl p-6 neon-glow">
                <div className="text-3xl font-bold gradient-text">892</div>
                <div className="text-sm text-gray-400 mt-2">Lives Changed</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl slick-border neon-glow">
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Volunteers building affordable housing together" 
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
            
            {/* Enhanced floating stats card */}
            <div className="absolute -bottom-10 -left-10 dark-card p-8 rounded-3xl neon-glow slick-border">
              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 gradient-primary rounded-3xl flex items-center justify-center neon-glow">
                  <Bitcoin className="text-white text-2xl" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Treasury Growth</p>
                  <p className="text-2xl font-bold gradient-text">+24.3%</p>
                  <p className="text-xs text-green-400">This month</p>
                </div>
              </div>
            </div>
            
            {/* Enhanced floating donation card */}
            <div className="absolute -top-6 -right-6 dark-card p-6 rounded-2xl neon-glow slick-border">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-green-400 rounded-full animate-pulse neon-glow"></div>
                <span className="text-sm font-medium text-white">Live donations</span>
              </div>
            </div>
            
            {/* Enhanced floating elements */}
            <div className="absolute top-1/4 -right-4 w-3 h-3 bg-bitcoin rounded-full animate-ping"></div>
            <div className="absolute bottom-1/3 -left-4 w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
            
            {/* Enhanced background decorations */}
            <div className="absolute -z-10 -top-20 -right-20 w-40 h-40 bg-bitcoin/30 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -z-10 -bottom-20 -left-20 w-32 h-32 bg-blue-500/30 rounded-full blur-3xl animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
