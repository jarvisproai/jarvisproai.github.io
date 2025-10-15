import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css";
import SuperTokens, { SuperTokensWrapper } from "supertokens-auth-react";
import EmailPassword from "supertokens-auth-react/recipe/emailpassword";
import Session from "supertokens-auth-react/recipe/session";

// SuperTokens frontend initialization
const isLocalhost = typeof window !== "undefined" && /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);
const apiDomain = isLocalhost ? "http://localhost:9090" : "https://YOUR-PROD-API-DOMAIN";

SuperTokens.init({
  appInfo: {
    appName: "Jarvis Pro",
    apiDomain,
    websiteDomain: typeof window !== "undefined" ? window.location.origin : "",
    apiBasePath: "/auth",
    websiteBasePath: "/auth",
  },
  recipeList: [EmailPassword.init(), Session.init()],
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <SuperTokensWrapper>
      <App />
    </SuperTokensWrapper>
  </React.StrictMode>
);