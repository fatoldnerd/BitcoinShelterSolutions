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
    <section id="mission" className="section-padding gradient-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="mb-6">
            <span className="inline-flex items-center px-6 py-3 rounded-full text-sm font-medium dark-card text-blue-400 border slick-border neon-glow">
              Our Purpose
            </span>
          </div>
          <h2 className="font-bold text-white mb-6">Our Mission</h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Using Bitcoin's revolutionary potential to create sustainable housing solutions and break the cycle of homelessness through innovative financial technology
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl slick-border neon-glow">
              <img 
                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Volunteers helping at homeless shelter" 
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>
            <div className="absolute -bottom-8 -right-8 dark-card p-6 rounded-2xl neon-glow slick-border">
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">100%</div>
                <div className="text-sm text-gray-400">Transparent</div>
              </div>
            </div>
          </div>
          
          <div className="space-y-8">
            {missionPoints.map((point, index) => (
              <div key={index} className="group">
                <div className="flex items-start space-x-6 p-8 rounded-3xl transition-all duration-300 group-hover:bg-white/5 dark-card slick-border">
                  <div className="w-20 h-20 gradient-primary rounded-3xl flex items-center justify-center flex-shrink-0 neon-glow">
                    <point.icon className="text-white h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4">{point.title}</h3>
                    <p className="text-gray-300 leading-relaxed text-lg">{point.description}</p>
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
