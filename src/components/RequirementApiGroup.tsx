import { useState } from "react";
import {
  Cloud,
  MapPin,
  Landmark,
  Shield,
  CreditCard,
  Globe,
  Navigation,
  UtensilsCrossed,
  GraduationCap,
  HeartPulse,
  CalendarDays,
  Bell,
  Database,
  type LucideIcon,
} from "lucide-react";
import type { ApiDiscoveryResult, ApiCandidate, SelectedApi } from "@/types";
import ApiCandidateCard from "./ApiCandidateCard";
import ApiDetails from "./ApiDetails";
import RecommendationBadge from "./RecommendationBadge";

// Reuse the same icon/color mapping from RequirementCard, extended for more categories
const categoryIconMap: Record<string, LucideIcon> = {
  weather: Cloud,
  maps: MapPin,
  places: Landmark,
  auth: Shield,
  payments: CreditCard,
  database: Database,
  geolocation: Navigation,
  transportation: Navigation,
  food: UtensilsCrossed,
  education: GraduationCap,
  healthcare: HeartPulse,
  events: CalendarDays,
  notifications: Bell,
};

const categoryColorMap: Record<string, string> = {
  weather: "bg-sky-100 text-sky-700",
  maps: "bg-emerald-100 text-emerald-700",
  places: "bg-amber-100 text-amber-700",
  auth: "bg-violet-100 text-violet-700",
  payments: "bg-rose-100 text-rose-700",
  database: "bg-slate-100 text-slate-700",
  geolocation: "bg-teal-100 text-teal-700",
  transportation: "bg-cyan-100 text-cyan-700",
  food: "bg-orange-100 text-orange-700",
  education: "bg-indigo-100 text-indigo-700",
  healthcare: "bg-pink-100 text-pink-700",
  events: "bg-purple-100 text-purple-700",
  notifications: "bg-yellow-100 text-yellow-700",
};

interface RequirementApiGroupProps {
  result: ApiDiscoveryResult;
  selectedApis: SelectedApi[];
  onSelectApi: (candidate: ApiCandidate, result: ApiDiscoveryResult) => void;
  sortBy: "relevance" | "name";
}

export default function RequirementApiGroup({
  result,
  selectedApis,
  onSelectApi,
  sortBy,
}: RequirementApiGroupProps) {
  const [detailCandidate, setDetailCandidate] = useState<ApiCandidate | null>(
    null
  );

  const category = result.requirement.api_category.toLowerCase();
  const Icon = categoryIconMap[category] || Globe;
  const badgeColor = categoryColorMap[category] || "bg-gray-100 text-gray-700";

  // Get the recommended candidate
  const recommended = result.candidates.find(
    (c) => c.id === result.recommended_api_id
  );

  // Sort candidates
  const sortedCandidates = [...result.candidates].sort((a, b) => {
    if (sortBy === "relevance") return b.relevance_score - a.relevance_score;
    return a.name.localeCompare(b.name);
  });

  // Check if a candidate is selected for this requirement
  const selectedForThisReq = selectedApis.find(
    (s) => s.requirement.name === result.requirement.name
  );

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
      {/* Group header */}
      <div className="border-b border-gray-100 p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <Icon className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-gray-900">
              {result.requirement.name}
            </h3>
            <p className="mt-0.5 text-sm text-gray-500">
              {result.requirement.description}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeColor}`}
              >
                {result.requirement.api_category}
              </span>
              <span className="text-xs text-gray-400">
                {result.candidates.length} candidate
                {result.candidates.length !== 1 ? "s" : ""} found
              </span>
            </div>
          </div>
        </div>

        {/* Recommended highlight */}
        {recommended && (
          <div className="mt-3 flex items-center gap-2 rounded-lg border border-amber-100 bg-amber-50/50 px-3 py-2">
            <RecommendationBadge />
            <span className="text-sm text-gray-700">
              <span className="font-semibold">{recommended.name}</span>
              <span className="text-gray-500">
                {" "}
                — {recommended.relevance_score}% relevance
              </span>
            </span>
          </div>
        )}
      </div>

      {/* Candidate cards */}
      <div className="grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3 items-start">
        {sortedCandidates.map((candidate) => (
          <ApiCandidateCard
            key={candidate.id}
            candidate={candidate}
            isSelected={selectedForThisReq?.candidate.id === candidate.id}
            onSelect={(c) => onSelectApi(c, result)}
            onViewDetails={setDetailCandidate}
          />
        ))}
      </div>

      {/* Detail modal */}
      {detailCandidate && (
        <ApiDetails
          candidate={detailCandidate}
          isSelected={selectedForThisReq?.candidate.id === detailCandidate.id}
          onSelect={(c) => onSelectApi(c, result)}
          onClose={() => setDetailCandidate(null)}
        />
      )}
    </div>
  );
}
