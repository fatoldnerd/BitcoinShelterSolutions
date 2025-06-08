import { Github, MessageCircle, Twitter } from "lucide-react";

export function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const quickLinks = [
    { label: "Our Mission", id: "mission" },
    { label: "How It Works", id: "how-it-works" },
    { label: "Donate", id: "donate" },
    { label: "Transparency", id: "transparency" }
  ];

  const resources = [
    { label: "Monthly Reports", href: "#" },
    { label: "Treasury Status", href: "#" },
    { label: "FAQ", href: "#" },
    { label: "Blog", href: "#" }
  ];

  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: MessageCircle, href: "#", label: "Telegram" },
    { icon: Github, href: "#", label: "GitHub" }
  ];

  return (
    <footer className="bg-gradient-to-br from-charcoal via-gray-900 to-charcoal text-white py-16 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-40 h-40 bg-bitcoin rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-blue-500 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                <span className="text-white font-bold text-xl">₿</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold">Sats Solv Shelter</h3>
                <p className="text-sm text-gray-400">Bitcoin-Powered Housing</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed max-w-md mb-8">
              Revolutionary housing solutions for the homeless, powered by Bitcoin's sustainable financial technology. Building lasting change through innovation and transparency.
            </p>
            
            {/* Social Links */}
            <div>
              <h4 className="font-semibold mb-4 text-lg">Connect With Us</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a 
                    key={social.label}
                    href={social.href}
                    className="w-12 h-12 bg-white/10 hover:bg-bitcoin rounded-xl flex items-center justify-center transition-all duration-300 group"
                    aria-label={social.label}
                  >
                    <social.icon className="text-xl text-gray-300 group-hover:text-white transition-colors duration-300" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button 
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-300 hover:text-white transition-colors duration-200 font-medium group flex items-center"
                  >
                    <span className="w-1.5 h-1.5 bg-bitcoin rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-lg">Resources</h4>
            <ul className="space-y-3">
              {resources.map((resource) => (
                <li key={resource.label}>
                  <a 
                    href={resource.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 font-medium group flex items-center"
                  >
                    <span className="w-1.5 h-1.5 bg-bitcoin rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                    {resource.label}
                  </a>
                </li>
              ))}
            </ul>
            
            {/* Newsletter CTA */}
            <div className="mt-8 p-6 bg-white/5 rounded-2xl border border-white/10">
              <h5 className="font-semibold mb-2">Stay Informed</h5>
              <p className="text-sm text-gray-400 mb-4">Get monthly impact reports and updates</p>
              <button 
                onClick={() => scrollToSection("newsletter")}
                className="text-bitcoin hover:text-bitcoin-dark font-medium text-sm flex items-center group"
              >
                Subscribe to Newsletter
                <span className="ml-1 group-hover:translate-x-1 transition-transform duration-200">→</span>
              </button>
            </div>
          </div>
        </div>
        
        {/* Bottom section */}
        <div className="border-t border-gray-700/50 mt-12 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="text-gray-400 text-sm">
              &copy; 2024 Sats Solv Shelter. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                Transparency Report
              </a>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Live on Bitcoin mainnet</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
