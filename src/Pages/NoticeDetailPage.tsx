import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import HeaderComponent from "../components/Homepage/header";
import Footer from "../components/Homepage/footer";
import { fetchNotice, fetchNotices, noticePdfEmbedUrl, type Notice } from "../lib/noticesApi";
import { formatDate, truncate } from "../lib/format";
import { useSeo } from "../lib/useSeo";
import { SITE_URL } from "../lib/seo";

function noticeHeading(notice: Notice): string {
  return notice.summary?.heading || notice.title || "AKTU Notice";
}

function Field({ label, value }: { label: string; value?: string | null }) {
  if (!value) return null;
  return (
    <div className="rounded-2xl bg-slate-50 p-3">
      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">{label}</div>
      <div className="mt-1 text-sm text-slate-900">{value}</div>
    </div>
  );
}

export default function NoticeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [notice, setNotice] = useState<Notice | null>(null);
  const [relatedNotices, setRelatedNotices] = useState<Notice[]>([]);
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

  useEffect(() => {
    if (!notice) return;
    let cancelled = false;
    fetchNotices()
      .then((items) => {
        if (cancelled) return;
        const category = notice.summary?.category;
        const related = items
          .filter((n) => n.id !== notice.id && (!category || n.summary?.category === category))
          .slice(0, 3);
        setRelatedNotices(related);
      })
      .catch(() => {
        /* related notices are a nice-to-have -- fail silently */
      });
    return () => {
      cancelled = true;
    };
  }, [notice]);

  const heading = notice ? notice.summary?.heading || notice.title || "AKTU Notice" : "AKTU Notice";
  const description = notice
    ? truncate(
        notice.summary?.summary || `Official AKTU notice posted on ${formatDate(notice.posted_on)}.`,
        160,
      )
    : "AKTU notice details.";

  useSeo({
    title: notice ? `${heading} | AKTU Notice | Engineers at AKTU` : "AKTU Notice | Engineers at AKTU",
    description,
    path: `/notices/${id ?? ""}`,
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
              url: `${SITE_URL}/notices/${notice.id}`,
              publisher: { "@type": "Organization", name: "Engineers at AKTU", url: SITE_URL },
              mainEntityOfPage: `${SITE_URL}/notices/${notice.id}`,
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                { "@type": "ListItem", position: 2, name: "AKTU Notices", item: `${SITE_URL}/notices` },
                { "@type": "ListItem", position: 3, name: heading, item: `${SITE_URL}/notices/${notice.id}` },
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
          <Link to="/notices" className="hover:underline">AKTU Notices</Link>
          <span className="mx-1.5">/</span>
          <span className="text-slate-700">{loading ? "Loading…" : heading}</span>
        </nav>

        {loading && <div className="text-sm text-slate-500">Loading notice…</div>}
        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</div>
        )}
        {!loading && !error && !notice && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
            This notice could not be found. <Link to="/notices" className="text-[#4A5BFD] hover:underline">
              Browse all AKTU notices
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
              <>
                <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">{notice.summary.summary}</p>
                <p className="mt-2 text-xs text-slate-400">
                  This summary is AI-generated to save you reading time. Always verify dates and
                  requirements against the original AKTU PDF before acting on them.
                </p>
              </>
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
                This notice is long — the summary above covers the key points, not every line. Read
                the full notice below for complete details.
              </div>
            )}

            {notice.pdf_url && (
              <div className="mt-6">
                <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500">
                  Read the Full Notice
                </h2>
                <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  <iframe
                    src={noticePdfEmbedUrl(notice.id)}
                    title={`${heading} — full AKTU circular PDF`}
                    className="h-[70vh] w-full"
                    loading="lazy"
                  />
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                  <span>Preview not loading? It may take a moment, or your browser may block it.</span>
                  <a
                    href={notice.pdf_url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#4A5BFD] hover:underline"
                  >
                    Open original PDF in a new tab ↗
                  </a>
                </div>
              </div>
            )}
          </article>
        )}

        {relatedNotices.length > 0 && (
          <div className="mt-8">
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500">
              Related AKTU Notices
            </h2>
            <div className="mt-3 flex flex-col gap-3">
              {relatedNotices.map((related) => (
                <Link
                  key={related.id}
                  to={`/notices/${related.id}`}
                  className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-[#4A5BFD]/40 hover:shadow-sm"
                >
                  <time dateTime={related.posted_on ?? undefined} className="text-xs font-semibold text-slate-500">
                    {formatDate(related.posted_on)}
                  </time>
                  <p className="mt-1 text-sm font-semibold text-slate-900">{noticeHeading(related)}</p>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 rounded-2xl border border-indigo-100 bg-indigo-50 p-4 text-center text-sm text-indigo-800">
          Get notices like this pushed to your phone the moment they're published.{" "}
          <a
            href="https://play.google.com/store/apps/details?id=com.bestofluck.engineersataktu"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline"
          >
            Download Engineers at AKTU
          </a>
          .
        </div>

        <div className="mt-6">
          <Link to="/notices" className="text-sm font-semibold text-[#4A5BFD] hover:underline">
            ← Back to all AKTU notices
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
