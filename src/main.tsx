import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import GardenOverview from "./GardenOverview";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
    <GardenOverview />
  </React.StrictMode>,
);
