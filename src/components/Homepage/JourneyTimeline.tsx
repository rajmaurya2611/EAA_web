import React from "react";

type Year = {
  year: string;
  title: string;
  description: string;
};

const YEARS: Year[] = [
  {
    year: "1st Year",
    title: "Discover your potential",
    description: "Settle into AKTU with first-year notes, syllabus clarity and a community of peers.",
  },
  {
    year: "2nd Year",
    title: "Develop your skills",
    description: "Go deeper into your branch with Quantums, PYQs and curated learning resources.",
  },
  {
    year: "3rd Year",
    title: "Explore internships",
    description: "Start building your resume with internships, hackathons and technical competitions.",
  },
  {
    year: "4th Year",
    title: "Launch your career",
    description: "Prepare for placements with interview prep, aptitude practice and job listings.",
  },
];

const JourneyTimeline: React.FC = () => {
  return (
    <section data-section="journey" className="bg-slate-50 font-montserrat py-14 sm:py-20">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900">
            Built for Every Stage of Your Engineering Journey
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            From your first semester to your first professional opportunity.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {YEARS.map((item, idx) => (
            <div key={item.year} className="relative rounded-2xl bg-white border border-slate-200 p-5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#394BC4] text-sm font-bold text-white">
                {idx + 1}
              </span>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-[#394BC4]">
                {item.year}
              </p>
              <h3 className="mt-1 text-base font-bold text-slate-900">{item.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JourneyTimeline;
