import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { SearchOutlined, CalendarOutlined, ArrowRightOutlined } from "@ant-design/icons";
import { track, getConsent } from "../lib/analytics";
import { Input } from "antd";
import Fuse from "fuse.js";
import HeaderComponent from "../components/Homepage/header";
import Footer from "../components/Homepage/footer";
import { fetchNotices, type Notice } from "../lib/noticesApi";
import { formatDate, truncate } from "../lib/format";
import { useSeo } from "../lib/useSeo";
import { SITE_URL } from "../lib/seo";

const PAGE_SIZE = 10;

type SortOrder = "desc" | "asc";

type DatePreset = "all" | "today" | "7d" | "30d" | "year";

function noticeHeading(notice: Notice): string {
  return notice.summary?.heading || notice.title || "AKTU Notice";
}

function isoDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function presetRange(preset: DatePreset): { from: string; to: string } {
  const today = new Date();
  const to = isoDate(today);
  switch (preset) {
    case "today":
      return { from: to, to };
    case "7d": {
      const from = new Date(today);
      from.setDate(from.getDate() - 6);
      return { from: isoDate(from), to };
    }
    case "30d": {
      const from = new Date(today);
      from.setDate(from.getDate() - 29);
      return { from: isoDate(from), to };
    }
    case "year":
      return { from: `${today.getFullYear()}-01-01`, to };
    default:
      return { from: "", to: "" };
  }
}

function NoticeCard({ notice }: { notice: Notice }) {
  const heading = noticeHeading(notice);
  const snippet = notice.summary?.summary || "AI summary is being generated for this notice — check back soon.";

  return (
    <article className="eaa-notice-card">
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
      <h2 className="eaa-notice-title">
        <Link to={`/notices/${notice.id}`} className="hover:text-[#394BC4] hover:underline">
          {heading}
        </Link>
      </h2>
      <p className="eaa-notice-excerpt">{truncate(snippet, 280)}</p>
      <div className="eaa-notice-card-actions">
        <Link to={`/notices/${notice.id}`} className="eaa-text-link">
          Read summary <ArrowRightOutlined/>
        </Link>
        {notice.pdf_url && (
          <a
            href={notice.pdf_url}
            data-analytics="notice_pdf_open" data-notice-id={notice.id}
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

export default function NoticesPage() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get("q") ?? "";
  const activeCategory = searchParams.get("category") ?? "";
  const dateFrom = searchParams.get("from") ?? "";
  const dateTo = searchParams.get("to") ?? "";
  const sort: SortOrder = searchParams.get("sort") === "asc" ? "asc" : "desc";
  const page = Math.max(1, Number.parseInt(searchParams.get("page") ?? "1", 10) || 1);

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

  const categories = useMemo(() => {
    const set = new Set<string>();
    notices.forEach((n) => {
      if (n.summary?.category) set.add(n.summary.category);
    });
    return Array.from(set).sort();
  }, [notices]);

  const fuse = useMemo(
    () =>
      new Fuse(notices, {
        keys: [
          { name: "summary.heading", weight: 0.4 },
          { name: "title", weight: 0.3 },
          { name: "summary.summary", weight: 0.2 },
          { name: "summary.category", weight: 0.1 },
        ],
        threshold: 0.38,
        ignoreLocation: true,
        minMatchCharLength: 2,
      }),
    [notices],
  );

  const filteredNotices = useMemo(() => {
    const q = query.trim();
    let base: Notice[];

    if (q) {
      base = fuse.search(q).map((result) => result.item);
    } else {
      base = [...notices].sort((a, b) => {
        const aDate = a.posted_on ?? "";
        const bDate = b.posted_on ?? "";
        return sort === "asc" ? aDate.localeCompare(bDate) : bDate.localeCompare(aDate);
      });
    }

    return base.filter((notice) => {
      if (activeCategory && notice.summary?.category !== activeCategory) return false;
      if (dateFrom || dateTo) {
        const posted = notice.posted_on;
        if (!posted) return false;
        if (dateFrom && posted < dateFrom) return false;
        if (dateTo && posted > dateTo) return false;
      }
      return true;
    });
  }, [notices, query, activeCategory, dateFrom, dateTo, sort, fuse]);

  const pageCount = Math.max(1, Math.ceil(filteredNotices.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageItems = filteredNotices.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const hasActiveFilters = Boolean(query || activeCategory || dateFrom || dateTo || sort !== "desc");

  useEffect(() => {
    if (loading || error || !query.trim() || getConsent() === 'denied') return;
    const timer = window.setTimeout(() => {
      track('notice_search', { query_length: query.trim().length, result_count: filteredNotices.length });
      if (!filteredNotices.length) track('search_no_results', { query_length: query.trim().length });
    }, 700);
    return () => window.clearTimeout(timer);
  }, [query, filteredNotices.length, loading, error]);

  function updateParams(patch: Record<string, string>, opts: { resetPage?: boolean } = { resetPage: true }) {
    if ('category' in patch) track('notice_category_select', { category: categories.includes(patch.category) ? patch.category.slice(0, 80) : 'all' });
    if ('from' in patch || 'to' in patch) track('notice_date_filter', { filter_type: patch.from || patch.to ? 'date_range' : 'all_time' });
    if ('sort' in patch) track('notice_sort', { sort_order: patch.sort });
    if ('page' in patch) track('notice_pagination', { page_number: Number(patch.page || 1) });
    const next = new URLSearchParams(searchParams);
    for (const [key, value] of Object.entries(patch)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    if (opts.resetPage !== false) next.delete("page");
    setSearchParams(next, { replace: true });
  }

  function applyDatePreset(preset: DatePreset) {
    const { from, to } = presetRange(preset);
    updateParams({ from, to });
  }

  function goToPage(next: number) {
    const clamped = Math.min(Math.max(1, next), pageCount);
    updateParams({ page: clamped === 1 ? "" : String(clamped) }, { resetPage: false });
    document.querySelector(".eaa-results-count")?.scrollIntoView({ block: "start" });
  }

  useSeo({
    title: "AKTU Notices & Circulars Today | AKTU Latest News | Engineers at AKTU",
    description:
      "Latest official AKTU (Dr. A.P.J. Abdul Kalam Technical University) notices, circulars, exam date extensions and academic updates — summarized in plain English and linked to the original PDF. Search, filter by category or date, and browse by page.",
    path: "/notices",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "AKTU Notices & Circulars",
      url: `${SITE_URL}/notices`,
      isPartOf: { "@type": "WebSite", name: "Engineers at AKTU", url: SITE_URL },
      hasPart: filteredNotices.slice(0, 20).map((notice) => ({
        "@type": "NewsArticle",
        headline: noticeHeading(notice),
        datePublished: notice.posted_on || undefined,
        url: `${SITE_URL}/notices/${notice.id}`,
      })),
    },
  });

  return (
    <div className="eaa-site eaa-notices">
      <HeaderComponent />
      <main className="eaa-container eaa-notice-main">
        <div className="eaa-notice-intro">
          <div className="eaa-kicker"><span className="eaa-status-dot"/> THE UNIVERSITY BRIEF</div>
          <h1>AKTU Notices <em>&amp; Circulars.</em></h1>
          <p>Official university updates, distilled into clear, readable summaries. Find deadlines, key points and the original circular in one place.</p>
          <div className="eaa-intro-meta"><span><CalendarOutlined/> Latest university updates</span><span>AI-assisted · Original PDF linked when available</span></div>
        </div>
        <div className="eaa-filter-panel">
          <div className="eaa-search-frame">
          <Input
            prefix={<SearchOutlined aria-hidden="true"/>}
            allowClear
            size="large"
            type="search"
            value={query}
            onChange={(e) => updateParams({ q: e.target.value })}
            placeholder="Search exams, scholarships, results…"
            aria-label="Search AKTU notices"
            className="eaa-notice-search"
          />
          </div>

          {categories.length > 0 && (
            <div className="eaa-categories" aria-label="Notice categories">
              <button
                type="button"
                aria-pressed={activeCategory === ""}
                onClick={() => updateParams({ category: "" })}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  activeCategory === ""
                    ? "border-[#394BC4] bg-[#394BC4] text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-[#394BC4]/40"
                }`}
              >
                All categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={activeCategory === cat}
                  onClick={() => updateParams({ category: cat })}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                    activeCategory === cat
                      ? "border-[#394BC4] bg-[#394BC4] text-white"
                      : "border-slate-200 bg-white text-slate-600 hover:border-[#394BC4]/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          <div className="eaa-date-filters">
            <div className="flex flex-wrap gap-1.5">
              {([
                ["all", "All time"],
                ["today", "Today"],
                ["7d", "Last 7 days"],
                ["30d", "Last 30 days"],
                ["year", "This year"],
              ] as [DatePreset, string][]).map(([preset, label]) => (
                <button
                  key={preset}
                  type="button"
                  aria-pressed={dateFrom === presetRange(preset).from && dateTo === presetRange(preset).to}
                  onClick={() => applyDatePreset(preset)}
                  className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:border-[#394BC4]/40 hover:text-[#394BC4]"
                >
                  {label}
                </button>
              ))}
            </div>

            <label className="flex flex-col text-[11px] font-semibold text-slate-500">
              From
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => updateParams({ from: e.target.value })}
                className="mt-0.5 rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-700"
              />
            </label>
            <label className="flex flex-col text-[11px] font-semibold text-slate-500">
              To
              <input
                type="date"
                value={dateTo}
                onChange={(e) => updateParams({ to: e.target.value })}
                className="mt-0.5 rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-700"
              />
            </label>

            <div className="ml-auto flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
              Sort
              <button
                type="button"
                onClick={() => updateParams({ sort: "desc" })}
                disabled={Boolean(query)}
                className={`rounded-full border px-2.5 py-1 transition ${
                  sort === "desc"
                    ? "border-[#394BC4] bg-[#394BC4] text-white"
                    : "border-slate-200 bg-slate-50 text-slate-600 hover:border-[#394BC4]/40"
                } disabled:cursor-not-allowed disabled:opacity-50`}
              >
                Newest
              </button>
              <button
                type="button"
                onClick={() => updateParams({ sort: "asc" })}
                disabled={Boolean(query)}
                className={`rounded-full border px-2.5 py-1 transition ${
                  sort === "asc"
                    ? "border-[#394BC4] bg-[#394BC4] text-white"
                    : "border-slate-200 bg-slate-50 text-slate-600 hover:border-[#394BC4]/40"
                } disabled:cursor-not-allowed disabled:opacity-50`}
              >
                Oldest
              </button>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => { track("notice_filter_clear"); setSearchParams(new URLSearchParams(), { replace: true }); }}
                className="text-[11px] font-semibold text-rose-600 hover:underline"
              >
                Clear all filters
              </button>
            )}
          </div>
        </div>

        {loading && (
          <div className="mt-8 text-center text-sm text-slate-500">Loading latest notices…</div>
        )}
        {error && (
          <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
            {error}
          </div>
        )}
        {!loading && !error && filteredNotices.length === 0 && (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
            {notices.length === 0
              ? "No notices available right now. Please check back soon."
              : "No notices match your filters. Try a different keyword, category or date range."}
          </div>
        )}

        {!loading && !error && filteredNotices.length > 0 && (
          <p className="eaa-results-count" aria-live="polite">
            Showing {(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, filteredNotices.length)} of{" "}
            {filteredNotices.length} notice{filteredNotices.length === 1 ? "" : "s"}
          </p>
        )}

        <div className="eaa-notice-list">
          {pageItems.map((notice) => (
            <NoticeCard key={notice.id} notice={notice} />
          ))}
        </div>

        {pageCount > 1 && (
          <nav aria-label="Pagination" className="mt-8 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-600 transition hover:border-[#394BC4]/40 disabled:cursor-not-allowed disabled:opacity-40"
            >
              ← Prev
            </button>
            <span className="text-sm font-semibold text-slate-600">
              Page {currentPage} of {pageCount}
            </span>
            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === pageCount}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-600 transition hover:border-[#394BC4]/40 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next →
            </button>
          </nav>
        )}
        <p className="eaa-source-note">Engineers at AKTU is independent and not affiliated with AKTU. Always verify deadlines and requirements against the original university PDF.</p>
      </main>
      <Footer />
    </div>
  );
}
