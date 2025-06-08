import { Home, TrendingUp, Eye } from "lucide-react";

export function MissionSection() {
  const missionPoints = [
    {
      icon: Home,
      title: "Sustainable Housing",
      description: "Long-term housing solutions powered by appreciating digital assets, not depleting donations."
    },
    {
      icon: TrendingUp,
      title: "Treasury Growth",
      description: "Bitcoin holdings generate yield and collateral opportunities to fund more housing over time."
    },
    {
      icon: Eye,
      title: "Complete Transparency",
      description: "Public Bitcoin addresses and monthly reports ensure every satoshi is accounted for."
    }
  ];

  return (
    <section id="mission" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-charcoal mb-6">Our Mission</h2>
          <p className="text-xl text-warm-gray max-w-3xl mx-auto">
            Using Bitcoin's revolutionary potential to create sustainable housing solutions and break the cycle of homelessness
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Volunteers helping at homeless shelter" 
              className="rounded-2xl shadow-lg w-full h-auto"
            />
          </div>
          <div className="space-y-8">
            {missionPoints.map((point, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-bitcoin rounded-full flex items-center justify-center flex-shrink-0">
                  <point.icon className="text-white h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-charcoal mb-2">{point.title}</h3>
                  <p className="text-warm-gray">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
