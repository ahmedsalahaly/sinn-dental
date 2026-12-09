import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App.jsx";
import { I18nProvider } from "./i18n.jsx";
import { BookingProvider } from "./BookingContext.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <I18nProvider>
      <HashRouter>
        <BookingProvider>
          <App />
        </BookingProvider>
      </HashRouter>
    </I18nProvider>
  </React.StrictMode>
);
