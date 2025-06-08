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
    <section className="py-16 gradient-dark">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {stats.map((stat, index) => (
            <div key={index} className="text-center dark-card rounded-3xl p-10 neon-glow card-hover slick-border">
              <div className="text-5xl lg:text-6xl font-bold gradient-text mb-4">
                {stat.value}
              </div>
              <p className="text-gray-300 font-medium text-lg">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
