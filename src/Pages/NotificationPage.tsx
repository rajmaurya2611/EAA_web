import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HeaderComponent from "../components/Homepage/header";
import Footer from "../components/Homepage/footer";
import { fetchNotices, type Notice } from "../lib/noticesApi";
import { formatDate, truncate } from "../lib/format";
import { useSeo } from "../lib/useSeo";
import { SITE_URL } from "../lib/seo";

function noticeHeading(notice: Notice): string {
  return notice.summary?.heading || notice.title || "AKTU Notice";
}

function NoticeCard({ notice }: { notice: Notice }) {
  const heading = noticeHeading(notice);
  const snippet = notice.summary?.summary || "AI summary is being generated for this notice — check back soon.";

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
        <time dateTime={notice.posted_on ?? undefined} className="text-slate-500">
          {formatDate(notice.posted_on)}
        </time>
        {notice.summary?.category && (
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-indigo-700">
            {notice.summary.category}
          </span>
        )}
      </div>
      <h2 className="mt-2 text-lg font-bold text-slate-900">
        <Link to={`/notification/${notice.id}`} className="hover:text-[#4A5BFD] hover:underline">
          {heading}
        </Link>
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{truncate(snippet, 220)}</p>
      <div className="mt-3 flex flex-wrap items-center gap-4 text-sm font-semibold">
        <Link to={`/notification/${notice.id}`} className="text-[#4A5BFD] hover:underline">
          Read full notice →
        </Link>
        {notice.pdf_url && (
          <a
            href={notice.pdf_url}
            target="_blank"
            rel="noreferrer"
            className="text-slate-500 hover:text-slate-700 hover:underline"
          >
            Original PDF ↗
          </a>
        )}
      </div>
    </article>
  );
}

export default function NotificationPage() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchNotices()
      .then((items) => {
        if (!cancelled) setNotices(items);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Failed to load notices");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useSeo({
    title: "AKTU Notifications & Circulars 2026 | Engineers at AKTU",
    description:
      "Latest official AKTU (Dr. A.P.J. Abdul Kalam Technical University) notifications, circulars, exam date extensions and academic notices — summarized and updated regularly.",
    path: "/notification",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "AKTU Notifications & Circulars",
      url: `${SITE_URL}/notification`,
      isPartOf: { "@type": "WebSite", name: "Engineers at AKTU", url: SITE_URL },
      hasPart: notices.slice(0, 20).map((notice) => ({
        "@type": "NewsArticle",
        headline: noticeHeading(notice),
        datePublished: notice.posted_on || undefined,
        url: `${SITE_URL}/notification/${notice.id}`,
      })),
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-montserrat">
      <HeaderComponent />
      <main className="mx-auto max-w-4xl px-4 pt-24 pb-16 sm:px-6 sm:pt-32">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">AKTU Notifications &amp; Circulars</h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Official notices and circulars from Dr. A.P.J. Abdul Kalam Technical University (AKTU),
          summarized in plain English and updated as soon as the university publishes them.
          Tap any notice below for the full summary, important dates and a link to the original PDF.
        </p>

        {loading && (
          <div className="mt-8 text-center text-sm text-slate-500">Loading latest notices…</div>
        )}
        {error && (
          <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
            {error}
          </div>
        )}
        {!loading && !error && notices.length === 0 && (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
            No notices available right now. Please check back soon.
          </div>
        )}

        <div className="mt-6 flex flex-col gap-4">
          {notices.map((notice) => (
            <NoticeCard key={notice.id} notice={notice} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
