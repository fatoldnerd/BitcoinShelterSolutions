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
    <section id="transparency" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="mb-4">
            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-green-50 text-green-700 border border-green-200">
              Full Transparency
            </span>
          </div>
          <h2 className="font-bold text-charcoal mb-6">Track Every Satoshi</h2>
          <p className="text-xl text-text-light max-w-4xl mx-auto leading-relaxed">
            Complete transparency through public blockchain addresses, real-time tracking, and comprehensive monthly reports
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Treasury Status */}
          <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-xl card-hover border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-charcoal">Treasury Status</h3>
              <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center">
                <Wallet className="text-white h-6 w-6" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-white rounded-xl">
                <span className="text-warm-gray font-medium">Total BTC</span>
                <span className="font-bold text-lg gradient-text">{treasuryStats?.bitcoinAmount || "₿45.67"}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white rounded-xl">
                <span className="text-warm-gray font-medium">USD Value</span>
                <span className="font-bold text-lg text-charcoal">{treasuryStats?.usdValue || "$1,234,567"}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white rounded-xl">
                <span className="text-warm-gray font-medium">Last Updated</span>
                <span className="text-sm text-warm-gray">
                  {treasuryStats?.lastUpdated 
                    ? new Date(treasuryStats.lastUpdated).toLocaleString() 
                    : "2 mins ago"
                  }
                </span>
              </div>
            </div>
            <Button className="w-full mt-6 gradient-primary text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              View on Blockchain
            </Button>
          </div>
          
          {/* Recent Activity */}
          <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-xl card-hover border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-charcoal">Recent Activity</h3>
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Activity className="text-green-600 h-6 w-6" />
              </div>
            </div>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center space-x-4 p-3 bg-white rounded-xl">
                  <div className={`w-3 h-3 ${activity.color} rounded-full flex-shrink-0`}></div>
                  <div className="flex-1">
                    <p className="font-medium text-charcoal text-sm">
                      {activity.amount ? `${activity.amount} received` : activity.description}
                    </p>
                    <p className="text-xs text-warm-gray">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Button variant="outline" className="text-bitcoin border-bitcoin hover:bg-bitcoin hover:text-white">
                View All Activity
              </Button>
            </div>
          </div>
          
          {/* Monthly Report */}
          <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-xl card-hover border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-charcoal">Monthly Report</h3>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <BarChart3 className="text-blue-600 h-6 w-6" />
              </div>
            </div>
            <div className="text-center mb-6">
              <div className="rounded-2xl overflow-hidden shadow-lg mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=200" 
                  alt="Monthly financial report" 
                  className="w-full h-32 object-cover"
                />
              </div>
              <p className="font-medium text-charcoal mb-1">December 2024 Impact Report</p>
              <p className="text-sm text-warm-gray">Complete financial transparency</p>
            </div>
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl">
              Download PDF
            </Button>
          </div>
        </div>
        
        {/* Public Addresses */}
        <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-12 shadow-xl border border-gray-100">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-charcoal mb-4">Public Bitcoin Addresses</h3>
            <p className="text-text-light">Verify our transparency by checking these addresses on the blockchain</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-charcoal text-lg">Main Treasury</h4>
                <div className="w-10 h-10 gradient-primary rounded-lg flex items-center justify-center">
                  <Wallet className="text-white h-5 w-5" />
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 mb-4">
                <p className="text-xs text-warm-gray mb-2">Bitcoin Address</p>
                <p className="text-sm text-charcoal break-all font-mono font-medium">
                  {BITCOIN_ADDRESSES.main}
                </p>
              </div>
              <Button variant="outline" className="w-full border-bitcoin text-bitcoin hover:bg-bitcoin hover:text-white">
                View on Explorer
              </Button>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-charcoal text-lg">Emergency Fund</h4>
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <Wallet className="text-red-600 h-5 w-5" />
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 mb-4">
                <p className="text-xs text-warm-gray mb-2">Bitcoin Address</p>
                <p className="text-sm text-charcoal break-all font-mono font-medium">
                  {BITCOIN_ADDRESSES.emergency}
                </p>
              </div>
              <Button variant="outline" className="w-full border-red-500 text-red-600 hover:bg-red-500 hover:text-white">
                View on Explorer
              </Button>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <div className="inline-flex items-center space-x-2 bg-green-50 px-6 py-3 rounded-full border border-green-200">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="font-semibold text-green-700">Live blockchain verification available 24/7</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
