import { ConfigProvider } from 'antd';
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import "./premium.css";
import App from "./App.tsx";
import { StrictMode } from "react";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ConfigProvider theme={{ token: { colorPrimary: "#394BC4", colorText: "#14213B", colorTextSecondary: "#53647B", borderRadius: 10, fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif", controlHeight: 40 } }}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
    </ConfigProvider>
  </StrictMode>
);
