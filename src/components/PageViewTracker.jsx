import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import API from "../api";

// Fires a single fire-and-forget POST to /stats/track on every route
// change, powering the superadmin "Dashboard" tab's traffic numbers.
// Renders nothing — mounted once near the root, inside the Router (see
// App.jsx). Never blocks navigation and never surfaces an error to the
// visitor if tracking fails.
const PageViewTracker = () => {
  const location = useLocation();

  useEffect(() => {
    API.post("/stats/track", { path: location.pathname }).catch(() => {
      // Intentionally silent — a dropped page view should never be visible
      // to the person browsing the site.
    });
  }, [location.pathname]);

  return null;
};

export default PageViewTracker;
