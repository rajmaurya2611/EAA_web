import React from "react";
import { MailOutlined } from "@ant-design/icons";

const Sponsorship: React.FC = () => {
  return (
    <section data-section="sponsorship" className="bg-white font-montserrat py-12 sm:py-16">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 sm:p-10 text-center max-w-3xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Partner With Engineers at AKTU
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            We work with ed-tech companies, placement partners, event organizers and brands
            looking to reach engineering students across AKTU-affiliated colleges. Reach out to
            discuss sponsorships, hiring drives, campus events or collaborations.
          </p>
          <a
            href="mailto:engineersataktu@gmail.com?subject=Business%20Inquiry"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#394BC4] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2938A0]"
          >
            <MailOutlined /> engineersataktu@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
};

export default Sponsorship;
