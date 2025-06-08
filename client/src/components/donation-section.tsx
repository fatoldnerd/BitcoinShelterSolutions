import { Button } from "@/components/ui/button";
import { QrCode, Shield, ChevronRight, Zap } from "lucide-react";
import { generateBitcoinQR, BITCOIN_ADDRESSES } from "@/lib/bitcoin-qr";

export function DonationSection() {
  const donationOptions = [
    { label: "One-time Donation", icon: ChevronRight },
    { label: "Monthly Recurring", icon: ChevronRight },
    { label: "Lightning Network", icon: Zap }
  ];

  return (
    <section id="donate" className="section-padding gradient-primary relative overflow-hidden">
      {/* Enhanced background decorations */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20">
        <div className="absolute top-20 left-20 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-yellow-300 rounded-full blur-3xl animate-pulse"></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center relative z-10">
        <div className="mb-16">
          <span className="inline-flex items-center px-6 py-3 rounded-full text-sm font-medium dark-card text-white border border-white/30 neon-glow mb-8">
            <span className="w-2 h-2 bg-white rounded-full mr-3 animate-pulse"></span>
            Make an Impact Today
          </span>
          <h2 className="font-bold text-white mb-8">Donate Bitcoin</h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Every satoshi makes a difference. Join us in building a sustainable future for housing the homeless through revolutionary blockchain technology.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Enhanced QR Code Card */}
          <div className="dark-card rounded-3xl p-10 neon-glow slick-border">
            <div className="mb-8">
              <h3 className="text-3xl font-bold text-white mb-3">Scan to Donate</h3>
              <p className="text-gray-300">Use any Bitcoin wallet to scan and send</p>
            </div>
            
            <div className="relative mb-8">
              <div className="w-64 h-64 mx-auto bg-white rounded-3xl p-6 shadow-2xl neon-glow">
                <img 
                  src={generateBitcoinQR(BITCOIN_ADDRESSES.main)}
                  alt="Bitcoin QR Code"
                  className="w-full h-full object-contain rounded-2xl"
                />
              </div>
            </div>
            
            <div className="dark-card rounded-2xl p-6 mb-6 slick-border">
              <p className="text-xs text-gray-400 mb-2">Bitcoin Address</p>
              <p className="text-sm text-white break-all font-mono font-medium">
                {BITCOIN_ADDRESSES.main}
              </p>
            </div>
            
            <Button className="w-full gradient-primary text-white hover:scale-105 font-semibold py-4 rounded-xl transition-all duration-300 neon-glow">
              Copy Address
            </Button>
          </div>
          
          {/* Enhanced Donation Options */}
          <div className="dark-card rounded-3xl p-10 neon-glow slick-border">
            <div className="mb-10">
              <h3 className="text-3xl font-bold text-white mb-3">Choose Your Method</h3>
              <p className="text-gray-300">Multiple ways to support our mission</p>
            </div>
            
            <div className="space-y-6 mb-10">
              {donationOptions.map((option, index) => (
                <div
                  key={index}
                  className="group cursor-pointer"
                >
                  <div className="dark-card hover:bg-white/10 border slick-border rounded-2xl p-8 transition-all duration-300 group-hover:neon-glow">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-6">
                        <div className="w-14 h-14 gradient-primary rounded-2xl flex items-center justify-center neon-glow">
                          <option.icon className="h-6 w-6 text-white" />
                        </div>
                        <span className="font-bold text-white text-lg">{option.label}</span>
                      </div>
                      <ChevronRight className="h-6 w-6 text-gray-400 group-hover:text-bitcoin transition-colors duration-300" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="dark-card border border-green-500/30 rounded-2xl p-8 neon-glow">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 gradient-primary rounded-2xl flex items-center justify-center flex-shrink-0 neon-glow">
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-green-400 mb-2 text-lg">100% Transparent</h4>
                  <p className="text-gray-300">All donations tracked on public blockchain with monthly transparency reports</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Enhanced Trust indicators */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
          <div className="text-center text-white">
            <div className="w-20 h-20 dark-card rounded-3xl flex items-center justify-center mx-auto mb-6 neon-glow slick-border">
              <Shield className="h-10 w-10" />
            </div>
            <h4 className="font-bold mb-3 text-xl">Secure</h4>
            <p className="text-white/80">Multi-signature wallets and cold storage</p>
          </div>
          <div className="text-center text-white">
            <div className="w-20 h-20 dark-card rounded-3xl flex items-center justify-center mx-auto mb-6 neon-glow slick-border">
              <QrCode className="h-10 w-10" />
            </div>
            <h4 className="font-bold mb-3 text-xl">Instant</h4>
            <p className="text-white/80">Immediate confirmation on blockchain</p>
          </div>
          <div className="text-center text-white">
            <div className="w-20 h-20 dark-card rounded-3xl flex items-center justify-center mx-auto mb-6 neon-glow slick-border">
              <Zap className="h-10 w-10" />
            </div>
            <h4 className="font-bold mb-3 text-xl">Efficient</h4>
            <p className="text-white/80">Low fees, maximum impact</p>
          </div>
        </div>
      </div>
    </section>
  );
}
