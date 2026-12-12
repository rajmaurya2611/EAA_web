import React from "react";

type Stat = {
  value: string;
  label: string;
};

const STATS: Stat[] = [
  { value: "10,000+", label: "Downloads on Google Play" },
  { value: "2021", label: "Serving AKTU students since" },
  { value: "AI-assisted", label: "AKTU notice summaries" },
  { value: "Free", label: "To download & use" },
];

const StatsBar: React.FC = () => {
  return (
    <section data-section="stats" className="bg-white border-y border-slate-100 font-montserrat">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-center">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <div className="text-xl sm:text-2xl font-bold text-[#394BC4]">{stat.value}</div>
              <div className="mt-1 text-[11px] sm:text-xs font-medium text-slate-500 leading-snug">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBar;
