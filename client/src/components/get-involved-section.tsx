import { Button } from "@/components/ui/button";
import { HandHeart, Handshake, Megaphone } from "lucide-react";

export function GetInvolvedSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const involvementOptions = [
    {
      icon: HandHeart,
      title: "Volunteer",
      description: "Help us build and maintain housing projects in your community.",
      action: "Learn More"
    },
    {
      icon: Handshake,
      title: "Partner", 
      description: "Collaborate with us as a business, organization, or municipality.",
      action: "Contact Us"
    },
    {
      icon: Megaphone,
      title: "Spread the Word",
      description: "Share our mission and help raise awareness about our innovative approach.",
      action: "Share"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-charcoal mb-6">Get Involved</h2>
          <p className="text-xl text-warm-gray max-w-3xl mx-auto">
            Join our mission to end homelessness through innovative Bitcoin-powered solutions
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {involvementOptions.map((option, index) => (
            <div key={index} className="text-center p-6 bg-gray-50 rounded-2xl">
              <div className="w-16 h-16 bg-bitcoin rounded-full flex items-center justify-center mx-auto mb-4">
                <option.icon className="text-white text-xl" />
              </div>
              <h3 className="text-xl font-semibold text-charcoal mb-3">{option.title}</h3>
              <p className="text-warm-gray mb-4">{option.description}</p>
              <Button 
                variant="link" 
                className="text-bitcoin font-medium hover:text-bitcoin-dark p-0"
                onClick={() => scrollToSection("contact")}
              >
                {option.action} →
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
