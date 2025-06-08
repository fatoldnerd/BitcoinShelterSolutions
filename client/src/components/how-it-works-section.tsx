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
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-charcoal mb-6">How It Works</h2>
          <p className="text-xl text-warm-gray max-w-3xl mx-auto">
            A revolutionary approach to sustainable charity using Bitcoin's unique properties
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="w-20 h-20 bg-bitcoin rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl font-bold">{step.number}</span>
              </div>
              <h3 className="text-xl font-semibold text-charcoal mb-4">{step.title}</h3>
              <p className="text-warm-gray mb-6">{step.description}</p>
              <div className="mt-6">
                <img 
                  src={step.image} 
                  alt={step.title} 
                  className="rounded-lg shadow-md mx-auto w-full h-48 object-cover"
                />
              </div>
            </div>
          ))}
        </div>
        
        {/* Process Flow */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-4 bg-gray-50 p-6 rounded-xl">
            {processIcons.map((item, index) => (
              <div key={index} className="flex items-center">
                <div className={`w-8 h-8 ${item.color} rounded-full flex items-center justify-center`}>
                  <item.icon className="text-white text-sm" />
                </div>
                {index < processIcons.length - 1 && (
                  <ArrowRight className="mx-2 text-warm-gray" />
                )}
              </div>
            ))}
          </div>
          <p className="text-warm-gray mt-4">Donate → Grow → Build → Transform Lives</p>
        </div>
      </div>
    </section>
  );
}
