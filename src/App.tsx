import { BrowserRouter, MemoryRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import CaseStudy from "./pages/CaseStudy";

// Preview builds (VITE_PREVIEW=1) are hosted under an unknown sub-path, so they
// keep the route in memory instead of the address bar.
const Router = import.meta.env.VITE_PREVIEW ? MemoryRouter : BrowserRouter;

const App = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/work/:slug" element={<CaseStudy />} />
      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Router>
);

export default App;
