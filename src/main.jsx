import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import Watermark from "./components/Watermark.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
    <Watermark/>
  </React.StrictMode>
);