import { track } from "../../lib/analytics";
import React, { useState } from "react";
import { DownOutlined } from "@ant-design/icons";

export const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: "What is Engineers at AKTU?",
    answer:
      "Engineers at AKTU (EAA) is an independent, student-run academic and career platform for students of Dr. A.P.J. Abdul Kalam Technical University (AKTU). The Android app has crossed 10,000 downloads since launching in 2021, and this website publishes AKTU notices and circulars with AI-assisted summaries.",
  },
  {
    question: "Is Engineers at AKTU affiliated with AKTU or any government body?",
    answer:
      "No. Engineers at AKTU is an independent platform built by students, for students. It is not affiliated with, endorsed by, or officially connected to AKTU or any government organization. We link to and credit official AKTU sources for every notice we summarize.",
  },
  {
    question: "Where do the AKTU notices and circulars on this site come from?",
    answer:
      "Every notice is sourced directly from AKTU's official circulars. We attach the original PDF link to every notice so you can always verify the source. Summaries are generated with AI assistance to save you reading time — they are not a substitute for the official document.",
  },
  {
    question: "Are the AI-generated notice summaries accurate?",
    answer:
      "Our AI assistant reads each official circular and extracts the heading, key points, important dates and required action to save you time. Summaries can occasionally miss nuance, especially in long or scanned documents, so we always link the original PDF — please verify exam dates, deadlines and other critical information there before acting.",
  },
  {
    question: "Does the Engineers at AKTU app cost anything?",
    answer:
      "No, the app is free to download and use on Android. It is published by R Cube Digital Studio and available on Google Play.",
  },
  {
    question: "What can I find inside the Engineers at AKTU app?",
    answer:
      "The app includes academic resources (notes, Quantums, previous-year papers, syllabus), placement and career preparation, job and internship listings, competitions and events, and a student community where you can chat with students from other AKTU colleges.",
  },
  {
    question: "How do I get AKTU notices as soon as they're published?",
    answer:
      "Download the app from Google Play and enable notifications to get notices the moment we process them, or bookmark this website's AKTU Notices page, which we update as new circulars are published.",
  },
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section data-section="faq" className="bg-slate-50 font-montserrat py-14 sm:py-20" id="faq">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center">
          Frequently Asked Questions
        </h2>
        <div className="mt-8 flex flex-col gap-3">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.question} className="rounded-2xl border border-slate-200 bg-white">
                <button
                  type="button"
                  onClick={() => { if (!isOpen) track("faq_expand", { faq_index: i + 1 }); setOpenIndex(isOpen ? null : i); }}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-900">
                    {item.question}
                  </span>
                  <DownOutlined
                    className={`text-slate-400 text-xs transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isOpen && (
                  <p className="px-5 pb-4 text-sm leading-relaxed text-slate-600">{item.answer}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
