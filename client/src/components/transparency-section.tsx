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
    <section id="transparency" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-charcoal mb-6">Full Transparency</h2>
          <p className="text-xl text-warm-gray max-w-3xl mx-auto">
            Track every satoshi with complete transparency through public blockchain addresses and regular reports
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Treasury Status */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-charcoal">Treasury Status</h3>
              <Wallet className="text-bitcoin text-xl" />
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-warm-gray">Total BTC</span>
                <span className="font-semibold">{treasuryStats?.bitcoinAmount || "₿45.67"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-warm-gray">USD Value</span>
                <span className="font-semibold">{treasuryStats?.usdValue || "$1,234,567"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-warm-gray">Last Updated</span>
                <span className="text-sm text-warm-gray">
                  {treasuryStats?.lastUpdated 
                    ? new Date(treasuryStats.lastUpdated).toRelativeTimeString() 
                    : "2 mins ago"
                  }
                </span>
              </div>
            </div>
            <Button className="w-full mt-4 bg-bitcoin text-white hover:bg-bitcoin-dark">
              View on Blockchain
            </Button>
          </div>
          
          {/* Recent Activity */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-charcoal">Recent Activity</h3>
              <Activity className="text-bitcoin text-xl" />
            </div>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className={`w-2 h-2 ${activity.color} rounded-full`}></div>
                  <div>
                    <p className="text-sm font-medium">
                      {activity.amount ? `${activity.amount} received` : activity.description}
                    </p>
                    <p className="text-xs text-warm-gray">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Monthly Report */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-charcoal">Monthly Report</h3>
              <BarChart3 className="text-bitcoin text-xl" />
            </div>
            <div className="text-center mb-4">
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=200" 
                alt="Monthly financial report" 
                className="rounded-lg w-full h-32 object-cover mb-4"
              />
              <p className="text-sm text-warm-gray mb-4">December 2024 Impact Report</p>
            </div>
            <Button variant="secondary" className="w-full">
              Download PDF
            </Button>
          </div>
        </div>
        
        {/* Public Addresses */}
        <div className="mt-12 bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-xl font-semibold text-charcoal mb-6 text-center">Public Bitcoin Addresses</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-charcoal mb-2">Main Treasury</h4>
              <p className="text-sm text-warm-gray break-all font-mono">
                {BITCOIN_ADDRESSES.main}
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-charcoal mb-2">Emergency Fund</h4>
              <p className="text-sm text-warm-gray break-all font-mono">
                {BITCOIN_ADDRESSES.emergency}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
