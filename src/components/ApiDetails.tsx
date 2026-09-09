import {
  X,
  Key,
  Globe,
  FileText,
  Zap,
  ExternalLink,
  CheckCircle2,
  Gauge,
  Code2,
} from "lucide-react";
import type { ApiCandidate } from "@/types";
import RecommendationBadge from "./RecommendationBadge";

interface ApiDetailsProps {
  candidate: ApiCandidate;
  isSelected: boolean;
  onSelect: (candidate: ApiCandidate) => void;
  onClose: () => void;
}

export default function ApiDetails({
  candidate,
  isSelected,
  onSelect,
  onClose,
}: ApiDetailsProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-gray-100 bg-white p-5">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-lg font-bold text-gray-900">
                {candidate.name}
              </h2>
              {candidate.is_recommended && <RecommendationBadge />}
            </div>
            <p className="mt-1 text-sm text-gray-500">{candidate.category}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-5">
          {/* Description */}
          <div>
            <h3 className="mb-1 text-sm font-semibold text-gray-900">
              Description
            </h3>
            <p className="text-sm leading-relaxed text-gray-600">
              {candidate.description}
            </p>
          </div>

          {/* Why recommended */}
          <div className="rounded-lg border border-blue-100 bg-blue-50/50 p-3">
            <h3 className="mb-1 text-sm font-semibold text-blue-900">
              Why This API?
            </h3>
            <p className="text-sm text-blue-700">
              {candidate.recommendation_reason}
            </p>
          </div>

          {/* Key metrics */}
          <div>
            <h3 className="mb-2 text-sm font-semibold text-gray-900">
              Evaluation Summary
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 rounded-lg bg-gray-50 p-3">
                <Gauge className="h-4 w-4 text-blue-600" />
                <div>
                  <p className="text-xs text-gray-500">Relevance</p>
                  <p className="text-sm font-bold text-gray-900">
                    {candidate.relevance_score}%
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-gray-50 p-3">
                <FileText className="h-4 w-4 text-blue-600" />
                <div>
                  <p className="text-xs text-gray-500">Documentation</p>
                  <p className="text-sm font-bold text-gray-900">
                    {candidate.documentation_available
                      ? "Available"
                      : "Limited"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-gray-50 p-3">
                <Key className="h-4 w-4 text-blue-600" />
                <div>
                  <p className="text-xs text-gray-500">Authentication</p>
                  <p className="text-sm font-bold text-gray-900">
                    {candidate.authentication}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-gray-50 p-3">
                <Zap className="h-4 w-4 text-blue-600" />
                <div>
                  <p className="text-xs text-gray-500">Integration</p>
                  <p className="text-sm font-bold text-gray-900">
                    {candidate.integration_difficulty}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Technical details */}
          <div>
            <h3 className="mb-2 text-sm font-semibold text-gray-900">
              Technical Details
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-gray-400" />
                <span className="text-gray-500">API Type:</span>
                <span className="font-medium text-gray-900">
                  {candidate.api_type}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ExternalLink className="h-4 w-4 text-gray-400" />
                <span className="text-gray-500">Base URL:</span>
                <code className="rounded bg-gray-100 px-1.5 py-0.5 text-xs font-mono text-gray-800">
                  {candidate.base_url}
                </code>
              </div>
            </div>
          </div>

          {/* Endpoints */}
          {candidate.endpoints.length > 0 && (
            <div>
              <h3 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-gray-900">
                <Code2 className="h-4 w-4" />
                Available Endpoints
                <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-500">
                  {candidate.endpoints.length}
                </span>
              </h3>
              <div className="space-y-2">
                {candidate.endpoints.map((ep) => (
                  <div
                    key={`${ep.method}-${ep.path}`}
                    className="flex items-start gap-2 rounded-lg border border-gray-100 bg-gray-50/50 p-2.5"
                  >
                    <span
                      className={`mt-0.5 shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                        ep.method === "GET"
                          ? "bg-green-100 text-green-700"
                          : ep.method === "POST"
                          ? "bg-blue-100 text-blue-700"
                          : ep.method === "PUT"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {ep.method}
                    </span>
                    <div className="min-w-0 flex-1">
                      <code className="block truncate text-xs font-mono text-gray-800">
                        {ep.path}
                      </code>
                      <p className="mt-0.5 text-xs text-gray-500">
                        {ep.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer action */}
        <div className="sticky bottom-0 border-t border-gray-100 bg-white p-4">
          <button
            type="button"
            onClick={() => {
              onSelect(candidate);
              onClose();
            }}
            disabled={isSelected}
            className={`flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium shadow-sm transition-colors ${
              isSelected
                ? "cursor-default border border-blue-200 bg-blue-50 text-blue-700"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            {isSelected ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                API Selected
              </>
            ) : (
              <>
                <Gauge className="h-4 w-4" />
                Select This API
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
