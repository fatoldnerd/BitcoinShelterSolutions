import { ArrowRight, Bitcoin, TrendingUp, Home, Heart } from "lucide-react";

export function HowItWorksSection() {
  const steps = [
    {
      number: 1,
      title: "Bitcoin Donations",
      description: "Supporters donate Bitcoin to our transparent, publicly auditable treasury addresses.",
      image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
    },
    {
      number: 2,
      title: "Treasury Management",
      description: "Bitcoin is held securely and used to generate yield or as collateral for sustainable funding.",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
    },
    {
      number: 3,
      title: "Housing Solutions",
      description: "Funds are deployed to build, buy, or support housing that provides long-term stability.",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
    }
  ];

  const processIcons = [
    { icon: Bitcoin, color: "bg-bitcoin" },
    { icon: TrendingUp, color: "bg-green-500" },
    { icon: Home, color: "bg-blue-500" },
    { icon: Heart, color: "bg-purple-500" }
  ];

  return (
    <section id="how-it-works" className="section-padding surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="mb-4">
            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-purple-50 text-purple-700 border border-purple-200">
              Our Process
            </span>
          </div>
          <h2 className="font-bold text-charcoal mb-6">How It Works</h2>
          <p className="text-xl text-text-light max-w-4xl mx-auto leading-relaxed">
            A revolutionary approach to sustainable charity using Bitcoin's unique properties for long-term impact
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              <div className="bg-white rounded-3xl p-8 shadow-xl card-hover h-full">
                <div className="relative mb-8">
                  <div className="w-20 h-20 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <span className="text-white text-2xl font-bold">{step.number}</span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-full w-12 h-0.5 bg-gradient-to-r from-bitcoin to-transparent"></div>
                  )}
                </div>
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-charcoal mb-4">{step.title}</h3>
                  <p className="text-text-light leading-relaxed">{step.description}</p>
                </div>
                
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img 
                    src={step.image} 
                    alt={step.title} 
                    className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Enhanced Process Flow */}
        <div className="mt-20">
          <div className="bg-white rounded-3xl p-12 shadow-xl">
            <h3 className="text-2xl font-bold text-charcoal text-center mb-12">The Bitcoin Advantage</h3>
            
            <div className="grid md:grid-cols-4 gap-8">
              {processIcons.map((item, index) => (
                <div key={index} className="text-center group">
                  <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <item.icon className="text-white text-xl" />
                  </div>
                  <div className="space-y-2">
                    <div className="font-semibold text-charcoal">
                      {index === 0 && "Donate"}
                      {index === 1 && "Grow"}
                      {index === 2 && "Build"}
                      {index === 3 && "Transform"}
                    </div>
                    <p className="text-sm text-warm-gray">
                      {index === 0 && "Bitcoin donations received"}
                      {index === 1 && "Treasury generates yield"}
                      {index === 2 && "Housing projects funded"}
                      {index === 3 && "Lives permanently changed"}
                    </p>
                  </div>
                  
                  {index < processIcons.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-full w-8">
                      <ArrowRight className="text-warm-gray mx-auto" />
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            <div className="mt-12 text-center">
              <div className="inline-flex items-center space-x-2 bg-bitcoin/10 px-6 py-3 rounded-full">
                <span className="w-3 h-3 bg-bitcoin rounded-full animate-pulse"></span>
                <span className="font-semibold text-bitcoin">Sustainable Impact Through Innovation</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
