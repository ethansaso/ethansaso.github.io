import { RouterProvider } from "@tanstack/react-router";
import React from "react";
import ReactDOM from "react-dom/client";
import "./main.css";
import "./assets/css/site.css";
import { router } from "./router";

const container = document.getElementById("root");
if (!container) {
  throw new Error("Root container missing in index.html");
}

ReactDOM.createRoot(container).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);
