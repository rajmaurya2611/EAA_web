import React from "react";
import { GlobalOutlined, FileTextOutlined } from "@ant-design/icons";

const LINKS = [
  {
    icon: <GlobalOutlined />,
    title: "Official AKTU Website",
    description: "Dr. A.P.J. Abdul Kalam Technical University's official site.",
    href: "https://aktu.ac.in",
  },
  {
    icon: <FileTextOutlined />,
    title: "AKTU Circulars Source (FMS)",
    description: "Circulars on this site link directly to AKTU's official file management system.",
    href: "https://fms.aktu.ac.in",
  },
];

const OfficialLinks: React.FC = () => {
  return (
    <section data-section="official_links" className="bg-white font-montserrat py-12 sm:py-16">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 text-center">
          Official University Resources
        </h2>
        <p className="mt-2 text-sm text-slate-600 text-center max-w-xl mx-auto">
          We summarize and link to official sources — we never replace them. For admissions,
          examinations, results and legal matters, always refer to AKTU directly.
        </p>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 rounded-2xl border border-slate-200 p-4 transition hover:border-[#394BC4]/40 hover:shadow-sm"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-[#394BC4]">
                {link.icon}
              </span>
              <span>
                <span className="block text-sm font-bold text-slate-900">{link.title}</span>
                <span className="block text-xs text-slate-500">{link.description}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OfficialLinks;
