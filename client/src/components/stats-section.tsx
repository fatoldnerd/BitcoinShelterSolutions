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
    <section className="py-16 surface">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center bg-white rounded-2xl p-8 shadow-lg card-hover">
              <div className="text-4xl lg:text-5xl font-bold gradient-text mb-3">
                {stat.value}
              </div>
              <p className="text-warm-gray font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
