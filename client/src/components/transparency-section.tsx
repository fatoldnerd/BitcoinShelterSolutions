import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Wallet, Activity, BarChart3 } from "lucide-react";
import { BITCOIN_ADDRESSES } from "@/lib/bitcoin-qr";
import type { TreasuryStats } from "@shared/schema";

export function TransparencySection() {
  const { data: treasuryStats } = useQuery<TreasuryStats>({
    queryKey: ["/api/treasury"],
  });

  const recentActivity = [
    { type: "received", amount: "₿0.5", time: "2 hours ago", color: "bg-green-500" },
    { type: "funded", description: "Housing funded", time: "1 day ago", color: "bg-blue-500" },
    { type: "received", amount: "₿1.2", time: "3 days ago", color: "bg-green-500" }
  ];

  return (
    <section id="transparency" className="section-padding gradient-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="mb-6">
            <span className="inline-flex items-center px-6 py-3 rounded-full text-sm font-medium dark-card text-green-400 border slick-border neon-glow">
              Full Transparency
            </span>
          </div>
          <h2 className="font-bold text-white mb-6">Track Every Satoshi</h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Complete transparency through public blockchain addresses, real-time tracking, and comprehensive monthly reports
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-10 mb-20">
          {/* Enhanced Treasury Status */}
          <div className="dark-card rounded-3xl p-10 card-hover slick-border neon-glow">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-white">Treasury Status</h3>
              <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center neon-glow">
                <Wallet className="text-white h-8 w-8" />
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex justify-between items-center p-4 dark-card rounded-2xl slick-border">
                <span className="text-gray-400 font-medium">Total BTC</span>
                <span className="font-bold text-2xl gradient-text">{treasuryStats?.bitcoinAmount || "₿45.67"}</span>
              </div>
              <div className="flex justify-between items-center p-4 dark-card rounded-2xl slick-border">
                <span className="text-gray-400 font-medium">USD Value</span>
                <span className="font-bold text-2xl text-white">{treasuryStats?.usdValue || "$1,234,567"}</span>
              </div>
              <div className="flex justify-between items-center p-4 dark-card rounded-2xl slick-border">
                <span className="text-gray-400 font-medium">Last Updated</span>
                <span className="text-sm text-gray-400">
                  {treasuryStats?.lastUpdated 
                    ? new Date(treasuryStats.lastUpdated).toLocaleString() 
                    : "2 mins ago"
                  }
                </span>
              </div>
            </div>
            <Button className="w-full mt-8 gradient-primary text-white font-semibold py-4 rounded-xl neon-glow hover:scale-105 transition-all duration-300">
              View on Blockchain
            </Button>
          </div>
          
          {/* Enhanced Recent Activity */}
          <div className="dark-card rounded-3xl p-10 card-hover slick-border neon-glow">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-white">Recent Activity</h3>
              <div className="w-16 h-16 bg-green-500/20 rounded-2xl flex items-center justify-center neon-glow border border-green-500/30">
                <Activity className="text-green-400 h-8 w-8" />
              </div>
            </div>
            <div className="space-y-6">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center space-x-4 p-4 dark-card rounded-2xl slick-border">
                  <div className={`w-4 h-4 ${activity.color} rounded-full flex-shrink-0 neon-glow`}></div>
                  <div className="flex-1">
                    <p className="font-medium text-white">
                      {activity.amount ? `${activity.amount} received` : activity.description}
                    </p>
                    <p className="text-xs text-gray-400">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Button variant="outline" className="text-bitcoin border slick-border hover:bg-bitcoin hover:text-black dark-card neon-glow">
                View All Activity
              </Button>
            </div>
          </div>
          
          {/* Enhanced Monthly Report */}
          <div className="dark-card rounded-3xl p-10 card-hover slick-border neon-glow">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-white">Monthly Report</h3>
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center neon-glow border border-blue-500/30">
                <BarChart3 className="text-blue-400 h-8 w-8" />
              </div>
            </div>
            <div className="text-center mb-8">
              <div className="rounded-2xl overflow-hidden shadow-lg mb-6 slick-border">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=200" 
                  alt="Monthly financial report" 
                  className="w-full h-32 object-cover"
                />
              </div>
              <p className="font-bold text-white mb-2 text-lg">December 2024 Impact Report</p>
              <p className="text-gray-400">Complete financial transparency</p>
            </div>
            <Button className="w-full bg-blue-500 hover:bg-blue-400 text-white font-semibold py-4 rounded-xl neon-glow hover:scale-105 transition-all duration-300">
              Download PDF
            </Button>
          </div>
        </div>
        
        {/* Enhanced Public Addresses */}
        <div className="dark-card rounded-3xl p-16 neon-glow slick-border">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-white mb-6">Public Bitcoin Addresses</h3>
            <p className="text-gray-300 text-lg">Verify our transparency by checking these addresses on the blockchain</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="dark-card rounded-3xl p-10 slick-border neon-glow">
              <div className="flex items-center justify-between mb-8">
                <h4 className="font-bold text-white text-2xl">Main Treasury</h4>
                <div className="w-14 h-14 gradient-primary rounded-2xl flex items-center justify-center neon-glow">
                  <Wallet className="text-white h-7 w-7" />
                </div>
              </div>
              <div className="dark-card rounded-2xl p-6 mb-8 slick-border">
                <p className="text-xs text-gray-400 mb-3">Bitcoin Address</p>
                <p className="text-sm text-white break-all font-mono font-medium">
                  {BITCOIN_ADDRESSES.main}
                </p>
              </div>
              <Button variant="outline" className="w-full border slick-border text-bitcoin hover:bg-bitcoin hover:text-black dark-card neon-glow font-semibold py-4 rounded-xl">
                View on Explorer
              </Button>
            </div>
            
            <div className="dark-card rounded-3xl p-10 slick-border neon-glow">
              <div className="flex items-center justify-between mb-8">
                <h4 className="font-bold text-white text-2xl">Emergency Fund</h4>
                <div className="w-14 h-14 bg-red-500/20 rounded-2xl flex items-center justify-center border border-red-500/30 neon-glow">
                  <Wallet className="text-red-400 h-7 w-7" />
                </div>
              </div>
              <div className="dark-card rounded-2xl p-6 mb-8 slick-border">
                <p className="text-xs text-gray-400 mb-3">Bitcoin Address</p>
                <p className="text-sm text-white break-all font-mono font-medium">
                  {BITCOIN_ADDRESSES.emergency}
                </p>
              </div>
              <Button variant="outline" className="w-full border border-red-500/50 text-red-400 hover:bg-red-500 hover:text-white dark-card neon-glow font-semibold py-4 rounded-xl">
                View on Explorer
              </Button>
            </div>
          </div>
          
          <div className="mt-16 text-center">
            <div className="inline-flex items-center space-x-3 dark-card px-8 py-4 rounded-full slick-border neon-glow">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse neon-glow"></div>
              <span className="font-bold text-green-400 text-lg">Live blockchain verification available 24/7</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
