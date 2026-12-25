import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

const container = document.getElementById("root");
const root = createRoot(container);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    try {
      const swUrl = new URL("./sw.js", window.location.href).href;
      navigator.serviceWorker.register(swUrl).catch(() => {});
    } catch (e) {}
  });
}
