import {
  BookOpen,
  ExternalLink,
  Key,
  Layers,
  Clock,
  Code2,
} from "lucide-react";
import type { ApiCandidate, ApiEndpoint } from "@/types";

interface ApiUnderstandingViewProps {
  candidate: ApiCandidate;
  selectedEndpoint: ApiEndpoint;
  onSelectEndpoint: (ep: ApiEndpoint) => void;
}

export default function ApiUnderstandingView({
  candidate,
  selectedEndpoint,
  onSelectEndpoint,
}: ApiUnderstandingViewProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-5">
      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <BookOpen className="h-4 w-4" />
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900">API Understanding & Documentation</h4>
            <p className="text-xs text-gray-500">
              Analyzed technical specifications, protocols, endpoints, and authentication schema.
            </p>
          </div>
        </div>

        {candidate.documentation_url && (
          <a
            href={candidate.documentation_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline"
          >
            Official Documentation
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>

      {/* Understanding Attributes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Base URL */}
        <div className="rounded-lg border border-gray-100 bg-gray-50/60 p-3.5">
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider block mb-1">
            Base URL
          </span>
          <code className="text-xs font-mono font-medium text-gray-800 break-all select-all">
            {candidate.base_url || "Information unavailable."}
          </code>
        </div>

        {/* Authentication Mechanism */}
        <div className="rounded-lg border border-gray-100 bg-gray-50/60 p-3.5">
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider block mb-1">
            Authentication Scheme
          </span>
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-800">
            <Key className="h-3.5 w-3.5 text-amber-500" />
            <span>{candidate.authentication || "Information unavailable."}</span>
          </div>
        </div>

        {/* Data Formats */}
        <div className="rounded-lg border border-gray-100 bg-gray-50/60 p-3.5">
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider block mb-1">
            Request / Response Format
          </span>
          <div className="flex items-center gap-2 text-xs font-medium text-gray-800">
            <Layers className="h-3.5 w-3.5 text-blue-500" />
            <span>{candidate.request_format || "JSON"} → {candidate.response_format || "JSON"}</span>
          </div>
        </div>

        {/* Rate Limits */}
        <div className="rounded-lg border border-gray-100 bg-gray-50/60 p-3.5">
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider block mb-1">
            Rate Limit & Quota
          </span>
          <div className="flex items-center gap-2 text-xs font-medium text-gray-800">
            <Clock className="h-3.5 w-3.5 text-emerald-500" />
            <span>{candidate.rate_limit || "Information unavailable."}</span>
          </div>
        </div>
      </div>

      {/* Available Endpoints Selection */}
      <div className="pt-2">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
            <Code2 className="h-3.5 w-3.5 text-gray-500" />
            Identified Endpoints ({candidate.endpoints.length})
          </span>
          <span className="text-[11px] text-gray-400">Select an endpoint to configure and test</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {candidate.endpoints.map((ep) => {
            const isSelected = ep.path === selectedEndpoint.path && ep.method === selectedEndpoint.method;
            return (
              <button
                key={`${ep.method}-${ep.path}`}
                type="button"
                onClick={() => onSelectEndpoint(ep)}
                className={`flex items-start gap-2.5 p-3 rounded-lg border text-left transition-all ${
                  isSelected
                    ? "border-blue-500 bg-blue-50/40 ring-1 ring-blue-500"
                    : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                }`}
              >
                <span
                  className={`mt-0.5 shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                    ep.method === "GET"
                      ? "bg-green-100 text-green-700"
                      : ep.method === "POST"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {ep.method}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="text-xs font-mono font-medium text-gray-900 truncate">
                    {ep.path}
                  </div>
                  <div className="text-[11px] text-gray-500 line-clamp-1 mt-0.5">
                    {ep.description}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
