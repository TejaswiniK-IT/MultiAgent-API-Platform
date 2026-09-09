import { CheckCircle2, Shield, Globe, FileText, Gauge } from "lucide-react";
import type { SelectedApi } from "@/types";

interface SelectedApiOverviewProps {
  selectedApi: SelectedApi;
}

export default function SelectedApiOverview({ selectedApi }: SelectedApiOverviewProps) {
  const { candidate, requirement } = selectedApi;

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600 bg-green-50 border-green-200";
    if (score >= 80) return "text-blue-600 bg-blue-50 border-blue-200";
    return "text-amber-600 bg-amber-50 border-amber-200";
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700">
              {requirement.api_category.toUpperCase()}
            </span>
            <span className="text-xs text-gray-400">•</span>
            <span className="text-xs font-medium text-gray-500">Requirement:</span>
            <span className="text-xs font-semibold text-gray-800">{requirement.name}</span>
          </div>

          <h3 className="text-xl font-bold text-gray-900 mt-1">{candidate.name}</h3>
          <p className="text-sm text-gray-600 max-w-2xl">{candidate.description}</p>
        </div>

        {/* Relevance Score directly from Module 2 */}
        <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
          <div className="text-right">
            <div className="text-xs text-gray-400 font-medium">Module 2 Relevance</div>
            <div className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border font-bold text-base mt-0.5 ${getScoreColor(candidate.relevance_score)}`}>
              <Gauge className="h-4 w-4" />
              {candidate.relevance_score}%
            </div>
          </div>

          <div className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 ring-1 ring-blue-200 mt-1">
            <CheckCircle2 className="h-3 w-3" />
            Selected API
          </div>
        </div>
      </div>

      {/* Metadata Grid */}
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-gray-100">
        <div className="rounded-lg bg-gray-50 p-3">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Globe className="h-3.5 w-3.5 text-gray-400" />
            Protocol
          </div>
          <p className="text-sm font-semibold text-gray-900 mt-0.5">{candidate.api_type}</p>
        </div>

        <div className="rounded-lg bg-gray-50 p-3">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Shield className="h-3.5 w-3.5 text-gray-400" />
            Authentication
          </div>
          <p className="text-sm font-semibold text-gray-900 mt-0.5 truncate" title={candidate.authentication}>
            {candidate.authentication}
          </p>
        </div>

        <div className="rounded-lg bg-gray-50 p-3">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <FileText className="h-3.5 w-3.5 text-gray-400" />
            Documentation
          </div>
          <p className="text-sm font-semibold text-gray-900 mt-0.5">
            {candidate.documentation_available ? "Available" : "Limited"}
          </p>
        </div>

        <div className="rounded-lg bg-gray-50 p-3">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <CheckCircle2 className="h-3.5 w-3.5 text-gray-400" />
            Integration Complexity
          </div>
          <p className="text-sm font-semibold text-gray-900 mt-0.5">{candidate.integration_difficulty}</p>
        </div>
      </div>
    </div>
  );
}
