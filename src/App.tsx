// App.tsx
import React, { Suspense, lazy } from "react";
import { Routes, Route, Navigate, useParams } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";

const Homepage = lazy(() => import("./Pages/HomePage"));
const PrivacyPolicy = lazy(() => import("./Pages/PrivacyPolicyPage"));
const NoticesPage = lazy(() => import("./Pages/NoticesPage"));
const NoticeDetailPage = lazy(() => import("./Pages/NoticeDetailPage"));

// /notification was the old route name; keep a client-side fallback redirect
// in case these links are still shared/indexed anywhere (vercel.json handles
// the real 301 in production).
function RedirectNoticeDetail() {
  const { id } = useParams<{ id: string }>();
  return <Navigate to={`/notices/${id ?? ""}`} replace />;
}

/**
 * App Component
 * Renders the main Homepage component
 */
const App: React.FC = () => {
  return (
    <>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/privacypolicy" element={<PrivacyPolicy />} />
          <Route path="/notices" element={<NoticesPage />} />
          <Route path="/notices/:id" element={<NoticeDetailPage />} />
          {/* legacy redirects -- see vercel.json for the server-side 301 */}
          <Route path="/notification" element={<Navigate to="/notices" replace />} />
          <Route path="/notification/:id" element={<RedirectNoticeDetail />} />
        </Routes>
      </Suspense>
      <Analytics />
    </>
  );
};

export default App;
