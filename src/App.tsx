import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Network } from "lucide-react";
import ProjectAnalysisPage from "@/pages/ProjectAnalysis";
import ApiDiscoveryPage from "@/pages/ApiDiscovery";
import ApiValidationPage from "@/pages/ApiValidation";

function AppLayout() {
  const location = useLocation();

  // Dynamic footer based on current route
  const moduleLabel =
    location.pathname === "/api-validation"
      ? "Module 3: API Understanding + Integration + Validation"
      : location.pathname === "/api-discovery"
      ? "Module 2: API Discovery & Recommendation"
      : "Module 1: Project Requirement Analysis";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
              <Network className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-gray-900">
                Multi-Agent API Integration & Validation Platform
              </h1>
              <p className="text-sm text-gray-500">
                Analyze project requirements, discover APIs, and validate integrations through
                intelligent multi-agent collaboration.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <Routes>
          <Route path="/" element={<ProjectAnalysisPage />} />
          <Route path="/api-discovery" element={<ApiDiscoveryPage />} />
          <Route path="/api-validation" element={<ApiValidationPage />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs text-gray-400">
            Multi-Agent API Integration & Validation Platform — {moduleLabel}
          </p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
