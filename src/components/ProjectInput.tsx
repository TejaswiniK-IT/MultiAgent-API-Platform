import { useState } from "react";
import { Search, Loader2 } from "lucide-react";

interface ProjectInputProps {
  onAnalyze: (title: string) => void;
  isLoading: boolean;
}

export default function ProjectInput({
  onAnalyze,
  isLoading,
}: ProjectInputProps) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Please enter a project title to analyze.");
      return;
    }

    setError("");
    onAnalyze(title.trim());
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
    if (error) setError("");
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-900">
          Project Analysis
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Enter your project title below. Our AI agents will analyze it and
          identify the key requirements and API integrations needed.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="project-title"
            className="mb-1.5 block text-sm font-medium text-gray-700"
          >
            Project Title
          </label>
          <input
            id="project-title"
            type="text"
            value={title}
            onChange={handleChange}
            placeholder="e.g. Smart Travel Planner"
            disabled={isLoading}
            className={`w-full rounded-lg border px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500 ${
              error
                ? "border-red-300 focus:border-red-500 focus:ring-red-500/20"
                : "border-gray-300"
            }`}
          />
          {error && <p className="mt-1.5 text-sm text-red-600">{error}</p>}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Search className="h-4 w-4" />
              Analyze Project
            </>
          )}
        </button>
      </form>
    </div>
  );
}
