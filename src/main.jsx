import { t as translate } from "./i18n.js";
import React, { Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/manrope/latin-400.css";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/manrope/latin-600.css";
import "@fontsource/manrope/latin-700.css";
import "@fontsource/manrope/latin-800.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-600.css";
import "@fontsource/dm-sans/latin-700.css";
import App from "./App";
import "./styles.css";
import "./upgrade.css";
import "./vision.css";
import "./daily.css";
import "./journal-clock.css";
import "./pwa.css";
import "./workspace.css";
import "./refinement.css";
import "./theme.css";
import "./departments.css";
import "./theme.js";
import "./labor.css";
import "./tablet.css";
import { startPwa } from "./pwa";
startPwa();
// /operateur : saisie heure par heure pour les opérateurs, installable séparément.
const operator = /^\/operateur(\/|$)/.test(location.pathname);
const OperatorApp = lazy(() => import("./OperatorApp.jsx"));
if (operator) {
  document.querySelector('link[rel="manifest"]')?.setAttribute("href", "/operateur.webmanifest");
  document.querySelector('meta[name="apple-mobile-web-app-title"]')?.setAttribute("content", "QOS Production");
  document.title = "QOS Production · Saisie par heure";
}
class ErrorBoundary extends React.Component {
  state = {
    error: null
  };
  static getDerivedStateFromError(error) {
    return {
      error
    };
  }
  render() {
    return this.state.error ? <main className="fatal"><h1>{translate("Impossible d’ouvrir l’atelier")}</h1><p>{translate(this.state.error.message)}</p><button onClick={() => location.reload()}>{translate("Réessayer")}</button><p>{translate("Vos données enregistrées sont conservées.")}</p></main> : this.props.children;
  }
}
createRoot(document.getElementById("root")).render(<React.StrictMode><ErrorBoundary>{operator ? <Suspense fallback={null}><OperatorApp /></Suspense> : <App />}</ErrorBoundary></React.StrictMode>);
