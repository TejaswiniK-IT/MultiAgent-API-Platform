import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2, Radar } from "lucide-react";
import type { ProjectAnalysis } from "@/types";
import { analyzeProject } from "@/services/api";
import ProjectInput from "@/components/ProjectInput";
import AnalysisResult from "@/components/AnalysisResult";

export default function ProjectAnalysisPage() {
  const navigate = useNavigate();
  const [analysis, setAnalysis] = useState<ProjectAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async (title: string) => {
    setIsLoading(true);
    setError("");
    setAnalysis(null);

    try {
      const result = await analyzeProject({ project_title: title });
      setAnalysis(result);
    } catch {
      setError(
        "Failed to analyze project. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleDiscoverApis = () => {
    if (!analysis) return;
    navigate("/api-discovery", { state: { analysis } });
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Project Input Section */}
      <ProjectInput onAnalyze={handleAnalyze} isLoading={isLoading} />

      {/* Loading State */}
      {isLoading && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white py-16 shadow-sm">
          <Loader2 className="mb-4 h-10 w-10 animate-spin text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">
            Analyzing Project Requirements...
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Our AI agents are identifying the key requirements and APIs for your
            project.
          </p>
        </div>
      )}

      {/* Error State */}
      {error && !isLoading && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6">
          <p className="text-sm font-medium text-red-800">{error}</p>
        </div>
      )}

      {/* Analysis Results */}
      {analysis && !isLoading && (
        <>
          <AnalysisResult analysis={analysis} />

          {/* Transition to Module 2 */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={handleDiscoverApis}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:ring-offset-2"
            >
              <Radar className="h-4 w-4" />
              Discover Suitable APIs
            </button>
          </div>
        </>
      )}

      {/* Initial Empty State */}
      {!analysis && !isLoading && !error && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50/50 py-16 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
            <svg
              className="h-6 w-6 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
              />
            </svg>
          </div>
          <h3 className="text-sm font-semibold text-gray-900">
            No analysis yet
          </h3>
          <p className="mt-1 max-w-sm text-sm text-gray-500">
            Enter a project title above and click "Analyze Project" to get
            started. The system will identify key requirements and suggest
            relevant APIs.
          </p>
        </div>
      )}
    </div>
  );
}
