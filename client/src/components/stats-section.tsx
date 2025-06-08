import { useQuery } from "@tanstack/react-query";
import type { TreasuryStats } from "@shared/schema";

export function StatsSection() {
  const { data: treasuryStats } = useQuery<TreasuryStats>({
    queryKey: ["/api/treasury"],
  });

  const stats = [
    {
      value: treasuryStats?.homesFunded.toString() || "127",
      label: "Homes Funded"
    },
    {
      value: treasuryStats?.bitcoinAmount || "₿45.67",
      label: "Bitcoin Raised"
    },
    {
      value: treasuryStats?.livesChanged.toString() || "892",
      label: "Lives Changed"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-bitcoin mb-2">
                {stat.value}
              </div>
              <p className="text-warm-gray">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
