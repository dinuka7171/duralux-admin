// src/main.tsx
import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <div style={{ padding: 40, background: "#f3f4f6" }}>
      <h1 style={{ color: "#111827" }}>
        Hello — if you see this, React is rendering
      </h1>
      <p>Check console/network for errors if page still blank with your app.</p>
    </div>
  </React.StrictMode>
);
