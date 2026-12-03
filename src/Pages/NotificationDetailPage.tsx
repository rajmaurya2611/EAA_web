import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import HeaderComponent from "../components/Homepage/header";
import Footer from "../components/Homepage/footer";
import { fetchNotice, type Notice } from "../lib/noticesApi";
import { formatDate, truncate } from "../lib/format";
import { useSeo } from "../lib/useSeo";
import { SITE_URL } from "../lib/seo";

function Field({ label, value }: { label: string; value?: string | null }) {
  if (!value) return null;
  return (
    <div className="rounded-2xl bg-slate-50 p-3">
      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">{label}</div>
      <div className="mt-1 text-sm text-slate-900">{value}</div>
    </div>
  );
}

export default function NotificationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [notice, setNotice] = useState<Notice | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchNotice(id)
      .then((result) => {
        if (!cancelled) setNotice(result);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Failed to load notice");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  const heading = notice ? notice.summary?.heading || notice.title || "AKTU Notice" : "AKTU Notice";
  const description = notice
    ? truncate(
        notice.summary?.summary || `Official AKTU notice posted on ${formatDate(notice.posted_on)}.`,
        160,
      )
    : "AKTU notice details.";

  useSeo({
    title: notice ? `${heading} | AKTU Notification | Engineers at AKTU` : "AKTU Notification | Engineers at AKTU",
    description,
    path: `/notification/${id ?? ""}`,
    type: "article",
    noindex: !loading && !notice,
    jsonLd:
      notice
        ? [
            {
              "@context": "https://schema.org",
              "@type": "NewsArticle",
              headline: heading,
              description,
              datePublished: notice.posted_on || undefined,
              url: `${SITE_URL}/notification/${notice.id}`,
              publisher: { "@type": "Organization", name: "Engineers at AKTU", url: SITE_URL },
              mainEntityOfPage: `${SITE_URL}/notification/${notice.id}`,
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                { "@type": "ListItem", position: 2, name: "AKTU Notifications", item: `${SITE_URL}/notification` },
                { "@type": "ListItem", position: 3, name: heading, item: `${SITE_URL}/notification/${notice.id}` },
              ],
            },
          ]
        : undefined,
  });

  return (
    <div className="min-h-screen bg-gray-50 font-montserrat">
      <HeaderComponent />
      <main className="mx-auto max-w-3xl px-4 pt-24 pb-16 sm:px-6 sm:pt-32">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-500">
          <Link to="/notification" className="hover:underline">AKTU Notifications</Link>
          <span className="mx-1.5">/</span>
          <span className="text-slate-700">{loading ? "Loading…" : heading}</span>
        </nav>

        {loading && <div className="text-sm text-slate-500">Loading notice…</div>}
        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</div>
        )}
        {!loading && !error && !notice && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
            This notice could not be found. <Link to="/notification" className="text-[#4A5BFD] hover:underline">
              Browse all AKTU notifications
            </Link>.
          </div>
        )}

        {notice && (
          <article className="rounded-[20px] border border-slate-200 bg-white p-6 shadow-sm">
            {notice.summary?.category && (
              <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                {notice.summary.category}
              </span>
            )}
            <h1 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">{heading}</h1>
            <time dateTime={notice.posted_on ?? undefined} className="mt-1 block text-sm font-semibold text-slate-500">
              📅 Posted {formatDate(notice.posted_on)}
            </time>

            {notice.summary?.summary && (
              <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">{notice.summary.summary}</p>
            )}
            {!notice.summary?.summary && (
              <p className="mt-4 text-sm text-slate-500">
                An AI summary isn't available for this notice yet. Open the original PDF below for full details.
              </p>
            )}

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field label="Audience" value={notice.summary?.audience} />
              <Field label="Action required" value={notice.summary?.action_required} />
              {!!notice.summary?.important_dates?.length && (
                <div className="rounded-2xl bg-slate-50 p-3 sm:col-span-2">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                    Important dates
                  </div>
                  <ul className="mt-1 list-inside list-disc text-sm text-slate-900">
                    {notice.summary.important_dates.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>
              )}
              {!!notice.summary?.key_points?.length && (
                <div className="rounded-2xl bg-slate-50 p-3 sm:col-span-2">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                    Key points
                  </div>
                  <ul className="mt-1 list-inside list-disc text-sm text-slate-900">
                    {notice.summary.key_points.map((k, i) => (
                      <li key={i}>{k}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {notice.summary?.truncated && (
              <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                This notice is long — the summary above covers the key points, not every line. Open the
                original PDF for full details.
              </div>
            )}

            {notice.pdf_url && (
              <a
                href={notice.pdf_url}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 rounded-xl bg-[#4A5BFD] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#3a49d1]"
              >
                View original PDF ↗
              </a>
            )}
          </article>
        )}

        <div className="mt-6">
          <Link to="/notification" className="text-sm font-semibold text-[#4A5BFD] hover:underline">
            ← Back to all AKTU notifications
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
