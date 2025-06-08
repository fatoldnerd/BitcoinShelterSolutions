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
    <section id="donate" className="py-20 bg-gradient-to-br from-bitcoin to-bitcoin-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">Donate Bitcoin</h2>
        <p className="text-xl text-white/90 mb-12">
          Every satoshi makes a difference. Join us in building a sustainable future for housing the homeless.
        </p>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* QR Code Card */}
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <h3 className="text-xl font-semibold text-charcoal mb-4">Scan to Donate</h3>
            <div className="w-48 h-48 mx-auto mb-4 bg-gray-100 rounded-lg flex items-center justify-center">
              <img 
                src={generateBitcoinQR(BITCOIN_ADDRESSES.main)}
                alt="Bitcoin QR Code"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
            <p className="text-sm text-warm-gray break-all font-mono">
              {BITCOIN_ADDRESSES.main}
            </p>
          </div>
          
          {/* Donation Options */}
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <h3 className="text-xl font-semibold text-charcoal mb-6">Donation Options</h3>
            <div className="space-y-4">
              {donationOptions.map((option, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  className="w-full bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg p-4 text-left justify-between"
                >
                  <span className="font-medium">{option.label}</span>
                  <option.icon className="text-warm-gray h-4 w-4" />
                </Button>
              ))}
            </div>
            <div className="mt-6 p-4 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-2 text-green-800">
                <Shield className="h-4 w-4" />
                <span className="text-sm font-medium">100% Transparent</span>
              </div>
              <p className="text-sm text-green-700 mt-1">All donations tracked on public blockchain</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
