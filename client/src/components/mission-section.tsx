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
    <section id="mission" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="mb-4">
            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-50 text-blue-700 border border-blue-200">
              Our Purpose
            </span>
          </div>
          <h2 className="font-bold text-charcoal mb-6">Our Mission</h2>
          <p className="text-xl text-text-light max-w-4xl mx-auto leading-relaxed">
            Using Bitcoin's revolutionary potential to create sustainable housing solutions and break the cycle of homelessness through innovative financial technology
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Volunteers helping at homeless shelter" 
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 glass-effect p-4 rounded-xl shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-charcoal">100%</div>
                <div className="text-sm text-warm-gray">Transparent</div>
              </div>
            </div>
          </div>
          
          <div className="space-y-8">
            {missionPoints.map((point, index) => (
              <div key={index} className="group">
                <div className="flex items-start space-x-6 p-6 rounded-2xl transition-all duration-300 group-hover:bg-gray-50">
                  <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <point.icon className="text-white h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-charcoal mb-3">{point.title}</h3>
                    <p className="text-text-light leading-relaxed text-lg">{point.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
