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
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-white rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center relative z-10">
        <div className="mb-12">
          <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-white/20 text-white border border-white/30 mb-6">
            <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
            Make an Impact Today
          </span>
          <h2 className="font-bold text-white mb-6">Donate Bitcoin</h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Every satoshi makes a difference. Join us in building a sustainable future for housing the homeless through revolutionary blockchain technology.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* QR Code Card */}
          <div className="glass-effect rounded-3xl p-8 shadow-2xl border border-white/20">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-charcoal mb-2">Scan to Donate</h3>
              <p className="text-warm-gray">Use any Bitcoin wallet to scan and send</p>
            </div>
            
            <div className="relative mb-6">
              <div className="w-56 h-56 mx-auto bg-white rounded-2xl p-4 shadow-lg">
                <img 
                  src={generateBitcoinQR(BITCOIN_ADDRESSES.main)}
                  alt="Bitcoin QR Code"
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <p className="text-xs text-warm-gray mb-1">Bitcoin Address</p>
              <p className="text-sm text-charcoal break-all font-mono font-medium">
                {BITCOIN_ADDRESSES.main}
              </p>
            </div>
            
            <Button className="w-full bg-charcoal text-white hover:bg-charcoal/90 font-semibold py-3 rounded-xl">
              Copy Address
            </Button>
          </div>
          
          {/* Donation Options */}
          <div className="glass-effect rounded-3xl p-8 shadow-2xl border border-white/20">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-charcoal mb-2">Choose Your Method</h3>
              <p className="text-warm-gray">Multiple ways to support our mission</p>
            </div>
            
            <div className="space-y-4 mb-8">
              {donationOptions.map((option, index) => (
                <div
                  key={index}
                  className="group cursor-pointer"
                >
                  <div className="bg-white hover:bg-gray-50 border-2 border-gray-100 hover:border-bitcoin/30 rounded-xl p-6 transition-all duration-300 group-hover:shadow-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-bitcoin/10 group-hover:bg-bitcoin rounded-xl flex items-center justify-center transition-colors duration-300">
                          <option.icon className="h-5 w-5 text-bitcoin group-hover:text-white transition-colors duration-300" />
                        </div>
                        <span className="font-semibold text-charcoal">{option.label}</span>
                      </div>
                      <ChevronRight className="h-5 w-5 text-warm-gray group-hover:text-bitcoin transition-colors duration-300" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="h-4 w-4 text-green-700" />
                </div>
                <div>
                  <h4 className="font-semibold text-green-800 mb-1">100% Transparent</h4>
                  <p className="text-sm text-green-700">All donations tracked on public blockchain with monthly transparency reports</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Trust indicators */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center text-white">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8" />
            </div>
            <h4 className="font-semibold mb-2">Secure</h4>
            <p className="text-white/80 text-sm">Multi-signature wallets and cold storage</p>
          </div>
          <div className="text-center text-white">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <QrCode className="h-8 w-8" />
            </div>
            <h4 className="font-semibold mb-2">Instant</h4>
            <p className="text-white/80 text-sm">Immediate confirmation on blockchain</p>
          </div>
          <div className="text-center text-white">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Zap className="h-8 w-8" />
            </div>
            <h4 className="font-semibold mb-2">Efficient</h4>
            <p className="text-white/80 text-sm">Low fees, maximum impact</p>
          </div>
        </div>
      </div>
    </section>
  );
}
