import React from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";
import "./App.css";

import { detectRenderingCapabilities } from "./lib/rendering.js";
import { RenderingProvider } from "./context/RenderingProvider.jsx";

const capabilities = detectRenderingCapabilities();

console.log("RENDERING CAPABILITIES:", capabilities);

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RenderingProvider initialCapabilities={capabilities}>
      <App />
    </RenderingProvider>
  </React.StrictMode>
);
