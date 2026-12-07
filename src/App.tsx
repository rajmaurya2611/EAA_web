// App.tsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Homepage from "./Pages/HomePage";
import PrivacyPolicy from "./Pages/PrivacyPolicyPage";
import NotificationPage from "./Pages/NotificationPage";
import NotificationDetailPage from "./Pages/NotificationDetailPage";
/**
 * App Component
 * Renders the main Homepage component
 */
const App: React.FC = () => {
  return (
    <>
      <Routes>
        {/* redirect old landing */}
        <Route path="/" element={<Homepage />} />
        <Route
          path="/privacypolicy"
          element={<PrivacyPolicy/>}
        />
        <Route path="/notification" element={<NotificationPage />} />
        <Route path="/notification/:id" element={<NotificationDetailPage />} />
      </Routes>
      <Analytics />
    </>
  );
};

export default App;
