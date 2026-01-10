import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter as Router } from "react-router-dom";
import { AuthProvider, MovieProvider } from "./context";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <MovieProvider>
        <Router>
          <App />
        </Router>
      </MovieProvider>
    </AuthProvider>
  </StrictMode>
);
