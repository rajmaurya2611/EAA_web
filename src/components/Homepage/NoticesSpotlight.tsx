import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BellOutlined,
  ThunderboltOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import { fetchNotices, type Notice } from "../../lib/noticesApi";
import { formatDate, truncate } from "../../lib/format";

function noticeHeading(notice: Notice): string {
  return notice.summary?.heading || notice.title || "AKTU Notice";
}

const NoticesSpotlight: React.FC = () => {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchNotices()
      .then((items) => {
        if (!cancelled) setNotices([...items].sort((a, b) => (b.posted_on ?? "").localeCompare(a.posted_on ?? "")).slice(0, 4));
      })
      .catch(() => {
        /* homepage preview fails silently -- the /notices page is the source of truth */
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section data-section="notices" className="bg-slate-50 font-montserrat py-14 sm:py-20" id="notices">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-200 px-3 py-1 text-xs font-semibold text-[#394BC4]">
            <BellOutlined /> Updated as AKTU publishes
          </span>
          <h2 className="mt-4 text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900">
            AKTU Notices &amp; Circulars, in Plain English
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Official AKTU circulars are often long, technical PDFs — and many are in Hindi. We
            read every notice the university publishes and turn it into a short, clear summary:
            what it means, who it affects, important dates and what action you need to take.
            The original PDF is always one tap away, so you never have to take our word for it.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {loading &&
            Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-32 rounded-2xl border border-slate-200 bg-white animate-pulse"
              />
            ))}

          {!loading && notices.length === 0 && (
            <div className="sm:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
              Latest notices will appear here shortly.{" "}
              <Link to="/notices" className="text-[#394BC4] hover:underline">
                Browse AKTU notices
              </Link>
              .
            </div>
          )}

          {!loading &&
            notices.map((notice) => (
              <Link
                key={notice.id}
                to={`/notices/${notice.id}`}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md hover:border-[#394BC4]/40"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                  <time dateTime={notice.posted_on ?? undefined} className="text-slate-500">
                    {formatDate(notice.posted_on)}
                  </time>
                  {notice.summary?.category && (
                    <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[#394BC4] truncate max-w-[55%]">
                      {notice.summary.category}
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-base font-bold text-slate-900 group-hover:text-[#394BC4]">
                  {noticeHeading(notice)}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {truncate(
                    notice.summary?.summary || "AI summary is being generated for this notice.",
                    140,
                  )}
                </p>
              </Link>
            ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/notices"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#394BC4] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2938A0]"
          >
            <FileTextOutlined /> View All AKTU Notices &amp; Circulars
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="rounded-2xl bg-white border border-slate-200 p-4">
            <FileTextOutlined className="text-2xl text-[#394BC4]" />
            <p className="mt-2 text-sm font-semibold text-slate-800">Original source, always</p>
            <p className="mt-1 text-xs text-slate-500">
              Every summary links back to the official AKTU PDF.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-4">
            <ThunderboltOutlined className="text-2xl text-[#394BC4]" />
            <p className="mt-2 text-sm font-semibold text-slate-800">AI-assisted summaries</p>
            <p className="mt-1 text-xs text-slate-500">
              Summaries are AI-generated to save you time — always verify dates on the original.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-4">
            <BellOutlined className="text-2xl text-[#394BC4]" />
            <p className="mt-2 text-sm font-semibold text-slate-800">Never miss a circular</p>
            <p className="mt-1 text-xs text-slate-500">
              Get instant push notifications in the app when a new notice drops.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NoticesSpotlight;
