import React, { useState } from "react";
import { TeamOutlined, MessageOutlined, GlobalOutlined } from "@ant-design/icons";
import defaultBadge from "../../assets/google-play-black.svg";
import hoverBadge from "../../assets/google-play-white.svg";

const playstoreLink =
  "https://play.google.com/store/apps/details?id=com.bestofluck.engineersataktu";

const POINTS = [
  {
    icon: <GlobalOutlined />,
    text: "Talk to students from other AKTU colleges, not just your own campus.",
  },
  {
    icon: <MessageOutlined />,
    text: "Ask doubts, share resources and get answers from peers who've been there.",
  },
  {
    icon: <TeamOutlined />,
    text: "Build a network that goes beyond one college's placement cell or WhatsApp group.",
  },
];

const Community: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section data-section="community" className="bg-[#394BC4] font-montserrat py-14 sm:py-20 text-white">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Learn Together, Not Alone</h2>
          <p className="mt-3 text-sm sm:text-base text-indigo-100">
            Engineering is easier with a community. Inside the app, students from different AKTU
            colleges connect in chat to share notes, discuss doubts and support one another —
            building a network that's bigger than any single campus.
          </p>
          <ul className="mt-6 space-y-3">
            {POINTS.map((point, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-base">
                  {point.icon}
                </span>
                <span className="text-sm sm:text-base text-indigo-50 pt-1">{point.text}</span>
              </li>
            ))}
          </ul>
          <a
            href={playstoreLink}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="inline-block mt-6"
          >
            <img
              src={isHovered ? defaultBadge : hoverBadge}
              alt="Join the Engineers at AKTU community on Google Play"
              loading="lazy"
              className="w-32 sm:w-36 transition-transform duration-300 ease-in-out"
            />
          </a>
        </div>
        <div className="flex justify-center">
          <div className="w-full max-w-sm rounded-3xl bg-white/10 border border-white/20 p-6 backdrop-blur-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-200">
              Community Chat
            </p>
            <div className="mt-4 space-y-3">
              <div className="rounded-2xl bg-white/90 text-slate-800 text-sm px-3 py-2 max-w-[80%]">
                Anyone has AKTU DSA Quantum for 3rd sem? 📚
              </div>
              <div className="rounded-2xl bg-white/90 text-slate-800 text-sm px-3 py-2 max-w-[80%] ml-auto">
                Yes! Sharing it on EAA right now.
              </div>
              <div className="rounded-2xl bg-white/90 text-slate-800 text-sm px-3 py-2 max-w-[80%]">
                Any internships open for 2nd years rn?
              </div>
            </div>
            <p className="mt-4 text-[11px] text-indigo-200">
              Illustrative preview — actual conversations happen inside the app.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;
