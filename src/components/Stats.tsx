import { Sparkles, Trophy, Landmark, Flame } from 'lucide-react';

export default function Stats() {
  const stats = [
    {
      value: "$4.8B+",
      label: "Career Transactions Completed",
      icon: <Landmark className="w-5 h-5 text-brass-400" />
    },
    {
      value: "14 Days",
      label: "Average Prestige Days on Market",
      icon: <Flame className="w-5 h-5 text-brass-400" />
    },
    {
      value: "97.4%",
      label: "Auction Clearance Success Rate",
      icon: <Trophy className="w-5 h-5 text-brass-400" />
    },
    {
      value: "$28.5M",
      label: "Record Suburb Price Settled",
      icon: <Sparkles className="w-5 h-5 text-brass-400" />
    }
  ];

  return (
    <section id="stats-strip" className="relative theme-bg-page border-y py-12 px-6 md:px-12 z-10" style={{ borderColor: 'var(--brass-border-alpha)' }}>
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
        {stats.map((stat, idx) => (
          <div
            key={stat.label}
            className="flex flex-col items-center text-center lg:items-start lg:text-left group relative"
          >
            {/* Elegant tiny top indicator */}
            <div className="mb-3 flex items-center justify-center p-2 rounded border theme-border group-hover:border-brass-500/20 transition-all duration-300" style={{ backgroundColor: 'var(--bg-surface-alt)' }}>
              {stat.icon}
            </div>

            <span className="block font-serif text-3xl md:text-4xl text-brass-200 font-normal tracking-tight">
              {stat.value}
            </span>

            <span className="block mt-1.5 font-mono text-[9px] uppercase tracking-[0.25em] theme-text-muted max-w-[180px]">
              {stat.label}
            </span>

            {/* Vertical layout line split for large screens */}
            {idx < 3 && (
              <div className="hidden lg:block absolute -right-6 top-1/4 h-1/2 w-[1px] bg-gradient-to-b from-transparent via-brass-600/20 to-transparent" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
