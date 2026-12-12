import React from "react";
import {
  BookOutlined,
  SolutionOutlined,
  RocketOutlined,
  TeamOutlined,
} from "@ant-design/icons";

type Pillar = {
  icon: React.ReactNode;
  title: string;
  description: string;
  items: string[];
};

const PILLARS: Pillar[] = [
  {
    icon: <BookOutlined />,
    title: "Academic Resources",
    description: "Everything you need to study for your AKTU semester exams.",
    items: ["Quantums", "Semester notes", "Previous-year papers", "Syllabus", "Curated video lectures", "E-books"],
  },
  {
    icon: <SolutionOutlined />,
    title: "Career & Placement Prep",
    description: "Build job-ready skills alongside your engineering degree.",
    items: ["Placement notes", "Technology roadmaps", "Interview questions", "Aptitude practice"],
  },
  {
    icon: <RocketOutlined />,
    title: "Opportunities",
    description: "Grow beyond the classroom with real opportunities.",
    items: ["Jobs & internships", "Hackathons", "Competitions", "Technical events"],
  },
  {
    icon: <TeamOutlined />,
    title: "Student Community",
    description: "Connect with students from other AKTU colleges, not just your own.",
    items: ["Cross-college chat", "Doubt solving", "Resource sharing", "Peer support"],
  },
];

const AppFeatures: React.FC = () => {
  return (
    <section data-section="features" className="bg-white font-montserrat py-14 sm:py-20" id="features">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900">
            Everything You Need to Succeed in Engineering
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Beyond notices, the Engineers at AKTU app brings together the academic and career
            tools AKTU students ask for most — available free on Android.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-slate-200 p-5 transition hover:shadow-md hover:border-[#394BC4]/40"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-lg text-[#394BC4]">
                {pillar.icon}
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">{pillar.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{pillar.description}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {pillar.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Available in the app
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AppFeatures;
