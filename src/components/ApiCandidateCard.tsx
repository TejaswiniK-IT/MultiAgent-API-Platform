import { useState } from "react";
import {
  ExternalLink,
  FileText,
  Key,
  Gauge,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Globe,
} from "lucide-react";
import type { ApiCandidate } from "@/types";
import RecommendationBadge from "./RecommendationBadge";

interface ApiCandidateCardProps {
  candidate: ApiCandidate;
  isSelected: boolean;
  onSelect: (candidate: ApiCandidate) => void;
  onViewDetails: (candidate: ApiCandidate) => void;
}

function getDifficultyColor(difficulty: string): string {
  switch (difficulty) {
    case "Easy":
      return "text-green-700 bg-green-50 border-green-200";
    case "Moderate":
      return "text-amber-700 bg-amber-50 border-amber-200";
    case "Complex":
      return "text-red-700 bg-red-50 border-red-200";
    default:
      return "text-gray-700 bg-gray-50 border-gray-200";
  }
}

function getScoreColor(score: number): string {
  if (score >= 90) return "text-green-600";
  if (score >= 80) return "text-blue-600";
  if (score >= 70) return "text-amber-600";
  return "text-gray-600";
}

export default function ApiCandidateCard({
  candidate,
  isSelected,
  onSelect,
  onViewDetails,
}: ApiCandidateCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className={`flex flex-col justify-between rounded-xl border bg-white shadow-sm transition-all duration-200 ${
        isSelected
          ? "border-blue-400 ring-2 ring-blue-100 bg-blue-50/10"
          : candidate.is_recommended
          ? "border-amber-200 hover:border-amber-300"
          : "border-gray-200 hover:border-gray-300"
      }`}
    >
      <div className="p-4 flex flex-col flex-1">
        {/* Header: Name + Score */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h4 className="font-semibold text-gray-900 text-sm sm:text-base leading-snug truncate" title={candidate.name}>
              {candidate.name}
            </h4>

            {/* Badges: Recommended & Selected */}
            {(candidate.is_recommended || isSelected) && (
              <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                {candidate.is_recommended && <RecommendationBadge />}
                {isSelected && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 ring-1 ring-blue-200">
                    <CheckCircle2 className="h-3 w-3" />
                    Selected
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Relevance score */}
          <div className="shrink-0 text-right">
            <div
              className={`text-lg font-bold leading-tight ${getScoreColor(
                candidate.relevance_score
              )}`}
            >
              {candidate.relevance_score}%
            </div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
              Relevance
            </div>
          </div>
        </div>

        {/* 3 Key Metadata Badges */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span
            className="inline-flex items-center gap-1 rounded-md bg-gray-50 px-2 py-1 text-xs text-gray-600 border border-gray-100"
            title={`Authentication: ${candidate.authentication}`}
          >
            <Key className="h-3 w-3 text-gray-400" />
            <span className="truncate max-w-[110px]">{candidate.authentication}</span>
          </span>
          <span
            className="inline-flex items-center gap-1 rounded-md bg-gray-50 px-2 py-1 text-xs text-gray-600 border border-gray-100"
            title={`Protocol: ${candidate.api_type}`}
          >
            <Globe className="h-3 w-3 text-gray-400" />
            {candidate.api_type}
          </span>
          <span
            className="inline-flex items-center gap-1 rounded-md bg-gray-50 px-2 py-1 text-xs text-gray-600 border border-gray-100"
            title={candidate.documentation_available ? "Documentation Available" : "No Documentation"}
          >
            <FileText className="h-3 w-3 text-gray-400" />
            {candidate.documentation_available ? "Docs Available" : "No Docs"}
          </span>
        </div>

        {/* Expanded Content */}
        {isExpanded && (
          <div className="mt-3.5 space-y-3 border-t border-gray-100 pt-3">
            {/* Description */}
            <div>
              <h5 className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-1">
                Description
              </h5>
              <p className="text-xs leading-relaxed text-gray-600">
                {candidate.description}
              </p>
            </div>

            {/* Why Recommended */}
            {candidate.recommendation_reason && (
              <div className="rounded-lg border border-amber-100 bg-amber-50/60 p-2.5 text-xs text-amber-900">
                <span className="font-semibold">Why Recommended: </span>
                {candidate.recommendation_reason}
              </div>
            )}

            {/* Evaluation Details */}
            <div>
              <h5 className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-1.5">
                Evaluation Details
              </h5>
              <div className="rounded-lg border border-gray-100 bg-gray-50/70 p-2.5">
                <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Relevance</span>
                    <span className="font-semibold text-gray-900">
                      {candidate.relevance_score}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Documentation</span>
                    <span className="font-medium text-gray-900">
                      {candidate.documentation_available ? "Good" : "Limited"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Authentication</span>
                    <span
                      className="font-medium text-gray-900 truncate max-w-[100px]"
                      title={candidate.authentication}
                    >
                      {candidate.authentication}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Integration</span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-medium border ${getDifficultyColor(
                        candidate.integration_difficulty
                      )}`}
                    >
                      {candidate.integration_difficulty}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Endpoints</span>
                    <span className="font-medium text-gray-900">
                      {candidate.endpoints.length} available
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">API Type</span>
                    <span className="font-medium text-gray-900">
                      {candidate.api_type}
                    </span>
                  </div>
                </div>

                {/* Suitability score bar */}
                <div className="mt-2.5 pt-2 border-t border-gray-200/60">
                  <div className="flex items-center justify-between text-[10px] text-gray-400 mb-1">
                    <span>Suitability Score</span>
                    <span>{candidate.relevance_score}/100</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
                    <div
                      className={`h-full rounded-full transition-all ${
                        candidate.relevance_score >= 90
                          ? "bg-green-500"
                          : candidate.relevance_score >= 80
                          ? "bg-blue-500"
                          : "bg-amber-500"
                      }`}
                      style={{ width: `${candidate.relevance_score}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* View Details modal link */}
            <div>
              <button
                type="button"
                onClick={() => onViewDetails(candidate)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:text-blue-800 transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                View Full Technical Specs & Endpoints ({candidate.endpoints.length})
              </button>
            </div>
          </div>
        )}

        {/* Footer Actions: Show More/Less toggle + Select API */}
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-gray-100 pt-3">
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-gray-800 transition-colors"
            aria-expanded={isExpanded}
          >
            {isExpanded ? (
              <>
                <ChevronUp className="h-3.5 w-3.5" />
                Show Less
              </>
            ) : (
              <>
                <ChevronDown className="h-3.5 w-3.5" />
                Show More
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onSelect(candidate)}
            disabled={isSelected}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium shadow-sm transition-colors ${
              isSelected
                ? "cursor-default border border-blue-200 bg-blue-50 text-blue-700"
                : "border border-transparent bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            {isSelected ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                Selected
              </>
            ) : (
              <>
                <Gauge className="h-3.5 w-3.5" />
                Select API
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
