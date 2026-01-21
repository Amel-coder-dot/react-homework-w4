import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import Weather from "./Weather";
import "bootstrap/dist/css/bootstrap.min.css";

import "./Weather.css";

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <div className="App">
      <Weather />
      <p>
        This app was{" "}
        <a href="https://github.com/Amel-coder-dot/react-homework-w4">
          open-sourced,
        </a>
        hosted on{" "}
        <a href="https://vermillion-blini-970351.netlify.app/">Netlify </a>
        and coded by{" "}
        <a href="https://github.com/Amel-coder-dot">Freya Collie</a>
      </p>
    </div>
  </StrictMode>
);
