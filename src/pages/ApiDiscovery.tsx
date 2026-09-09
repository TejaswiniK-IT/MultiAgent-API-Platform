import { useState, useEffect, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Radar,
  CheckCircle2,
  AlertCircle,
  SlidersHorizontal,
  Award,
} from "lucide-react";
import type {
  ProjectAnalysis,
  ApiDiscoveryResult,
  SelectedApi,
  ApiCandidate,
  DiscoveryProgress,
} from "@/types";
import { discoverApis } from "@/services/api";
import DiscoveryProgressView from "@/components/DiscoveryProgress";
import RequirementApiGroup from "@/components/RequirementApiGroup";

type SortOption = "relevance" | "name";

export default function ApiDiscoveryPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // Receive Module 1 analysis and previous state from navigation
  const navState = location.state as {
    analysis?: ProjectAnalysis;
    selectedApis?: SelectedApi[];
    discoveryResults?: ApiDiscoveryResult[];
  } | null;

  const analysis = navState?.analysis ?? null;

  const [discoveryResults, setDiscoveryResults] = useState<
    ApiDiscoveryResult[]
  >(navState?.discoveryResults ?? []);
  const [selectedApis, setSelectedApis] = useState<SelectedApi[]>(
    navState?.selectedApis ?? []
  );
  const [progress, setProgress] = useState<DiscoveryProgress | null>(null);
  const [isDiscovering, setIsDiscovering] = useState(false);
  const [isComplete, setIsComplete] = useState(
    Boolean(navState?.discoveryResults && navState.discoveryResults.length > 0)
  );
  const [error, setError] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("relevance");

  // Auto-start discovery when arriving with analysis data
  const startDiscovery = useCallback(async () => {
    if (!analysis) return;

    setIsDiscovering(true);
    setIsComplete(false);
    setError("");
    setDiscoveryResults([]);
    setSelectedApis([]);

    try {
      const results = await discoverApis(
        analysis.requirements,
        (p) => setProgress(p)
      );
      setDiscoveryResults(results);
      setIsComplete(true);
    } catch {
      setError("API discovery failed. Please try again.");
    } finally {
      setIsDiscovering(false);
    }
  }, [analysis]);

  useEffect(() => {
    if (analysis && !isComplete && !isDiscovering) {
      startDiscovery();
    }
  }, [analysis, isComplete, isDiscovering, startDiscovery]);

  // Handle API selection (one per requirement)
  const handleSelectApi = (
    candidate: ApiCandidate,
    result: ApiDiscoveryResult
  ) => {
    setSelectedApis((prev) => {
      // Remove previous selection for this requirement, then add new
      const filtered = prev.filter(
        (s) => s.requirement.name !== result.requirement.name
      );
      return [...filtered, { candidate, requirement: result.requirement }];
    });
  };

  const [justConfirmed, setJustConfirmed] = useState(false);

  // Automatically select the recommended candidate for each requirement
  const selectAllRecommendedApis = () => {
    setSelectedApis((prev) => {
      const updated = [...prev];

      for (const result of discoveryResults) {
        // Edge Case 5 & 6: Preserve valid existing selections, avoid duplicates
        const isAlreadySelected = updated.some(
          (s) => s.requirement.name === result.requirement.name
        );
        if (isAlreadySelected) {
          continue;
        }

        // Edge Cases 1, 2, 3, 4: Select only the already-marked recommended candidate
        const recommendedCandidate = result.candidates.find(
          (c) => c.is_recommended || c.id === result.recommended_api_id
        );

        if (recommendedCandidate) {
          updated.push({
            candidate: recommendedCandidate,
            requirement: result.requirement,
          });
        }
      }

      return updated;
    });

    // Provide temporary visual confirmation
    setJustConfirmed(true);
    setTimeout(() => {
      setJustConfirmed(false);
    }, 2500);
  };

  // ── No analysis data ────────────────────────────────────────
  if (!analysis) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50/50 py-16 text-center">
          <AlertCircle className="mb-3 h-10 w-10 text-gray-400" />
          <h3 className="text-sm font-semibold text-gray-900">
            No requirements available
          </h3>
          <p className="mt-1 max-w-sm text-sm text-gray-500">
            Please complete Module 1 (Project Requirement Analysis) first. The
            requirements are needed to discover suitable APIs.
          </p>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Go to Project Analysis
          </button>
        </div>
      </div>
    );
  }

  const totalRequirements = analysis.requirements.length;
  const totalSelected = selectedApis.length;
  const allSelected = totalSelected === totalRequirements && totalRequirements > 0;

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="mb-2 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Project Analysis
          </button>
          <div className="flex items-center gap-2">
            <Radar className="h-6 w-6 text-blue-600" />
            <h2 className="text-xl font-bold text-gray-900">
              API Discovery & Recommendation
            </h2>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            Based on the identified project requirements, the system searches
            for suitable APIs, evaluates their capabilities, and recommends the
            most relevant options.
          </p>
        </div>

        {/* Project context chip */}
        <div className="shrink-0 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm">
          <p className="text-xs text-gray-400">Project</p>
          <p className="font-semibold text-gray-900">
            {analysis.project_title}
          </p>
        </div>
      </div>

      {/* Discovery progress */}
      {isDiscovering && <DiscoveryProgressView progress={progress} />}

      {/* Error state */}
      {error && !isDiscovering && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6">
          <p className="text-sm font-medium text-red-800">{error}</p>
          <button
            type="button"
            onClick={startDiscovery}
            className="mt-3 inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            Retry Discovery
          </button>
        </div>
      )}

      {/* Discovery results */}
      {isComplete && discoveryResults.length > 0 && (
        <>
          {/* Toolbar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
              <span className="text-sm font-medium text-gray-900">
                Discovery complete — {discoveryResults.length} requirement
                {discoveryResults.length !== 1 ? "s" : ""} analyzed
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* Selection counter */}
              <span className="text-sm text-gray-500">
                {totalSelected} of {totalRequirements} API
                {totalRequirements !== 1 ? "s" : ""} selected
              </span>

              {/* Sort control */}
              <div className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-2.5 py-1.5">
                <SlidersHorizontal className="h-3.5 w-3.5 text-gray-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="border-none bg-transparent text-xs font-medium text-gray-700 outline-none"
                >
                  <option value="relevance">Sort by Relevance</option>
                  <option value="name">Sort by Name</option>
                </select>
              </div>
            </div>
          </div>

          {/* Requirement groups */}
          <div className="space-y-6">
            {discoveryResults.map((result) => (
              <RequirementApiGroup
                key={result.requirement.name}
                result={result}
                selectedApis={selectedApis}
                onSelectApi={handleSelectApi}
                sortBy={sortBy}
              />
            ))}
          </div>

          {/* Quick Action: Select All Recommended APIs */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900">
                  Recommended API Selection
                </h4>
                <p className="text-xs text-gray-500">
                  Automatically select the highest-scoring recommended candidate for each requirement.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={selectAllRecommendedApis}
              className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/50 ${
                justConfirmed
                  ? "border border-green-200 bg-green-50 text-green-700"
                  : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-400"
              }`}
            >
              {justConfirmed ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  Recommended APIs Selected
                </>
              ) : (
                <>
                  <Award className="h-4 w-4 text-amber-600" />
                  Select All Recommended APIs
                </>
              )}
            </button>
          </div>

          {/* Selection summary & continue */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="mb-3 text-sm font-semibold text-gray-900">
              Selected APIs Summary
            </h3>
            {totalSelected === 0 ? (
              <p className="text-sm text-gray-500">
                No APIs selected yet. Select an API for each requirement to
                continue to Module 3.
              </p>
            ) : (
              <div className="mb-4 space-y-2">
                {selectedApis.map((s) => (
                  <div
                    key={s.requirement.name}
                    className="flex items-center gap-3 rounded-lg border border-gray-100 bg-gray-50/50 px-3 py-2"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-green-500" />
                    <div className="min-w-0 flex-1 text-sm">
                      <span className="font-medium text-gray-900">
                        {s.requirement.name}
                      </span>
                      <span className="text-gray-400"> → </span>
                      <span className="font-medium text-blue-700">
                        {s.candidate.name}
                      </span>
                      <span className="text-gray-400">
                        {" "}
                        ({s.candidate.relevance_score}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              disabled={!allSelected}
              onClick={() => {
                navigate("/api-validation", {
                  state: {
                    analysis,
                    selectedApis,
                    discoveryResults,
                  },
                });
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              title={
                allSelected
                  ? "Continue to API Understanding & Validation (Module 3)"
                  : `Select an API for all ${totalRequirements} requirements to continue`
              }
            >
              Continue to API Understanding
              <ArrowRight className="h-4 w-4" />
            </button>
            {!allSelected && totalSelected > 0 && (
              <p className="mt-2 text-xs text-gray-400">
                Select an API for all {totalRequirements} requirements to
                continue.
              </p>
            )}
          </div>
        </>
      )}

      {/* Empty discovery results */}
      {isComplete && discoveryResults.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50/50 py-16 text-center">
          <AlertCircle className="mb-3 h-10 w-10 text-gray-400" />
          <h3 className="text-sm font-semibold text-gray-900">
            No API candidates found
          </h3>
          <p className="mt-1 max-w-sm text-sm text-gray-500">
            The discovery agent could not find suitable APIs for the given
            requirements. Try modifying the project requirements.
          </p>
        </div>
      )}
    </div>
  );
}
