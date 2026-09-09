import { CheckCircle2, Circle, Loader2 } from "lucide-react";
import type { DiscoveryProgress, DiscoveryStage } from "@/types";

const STAGE_LABELS: { stage: DiscoveryStage; label: string }[] = [
  { stage: "analyzing_requirements", label: "Analyzing Requirements" },
  { stage: "searching_apis", label: "Searching API Sources" },
  { stage: "evaluating_candidates", label: "Evaluating Candidates" },
  { stage: "ranking_candidates", label: "Ranking Candidates" },
  { stage: "generating_recommendations", label: "Generating Recommendations" },
];

interface DiscoveryProgressProps {
  progress: DiscoveryProgress | null;
}

function getStageStatus(
  currentStage: DiscoveryStage,
  itemStage: DiscoveryStage
): "done" | "active" | "pending" {
  const order: DiscoveryStage[] = [
    "analyzing_requirements",
    "searching_apis",
    "evaluating_candidates",
    "ranking_candidates",
    "generating_recommendations",
    "complete",
  ];
  const currentIdx = order.indexOf(currentStage);
  const itemIdx = order.indexOf(itemStage);

  if (currentIdx > itemIdx) return "done";
  if (currentIdx === itemIdx) return "active";
  return "pending";
}

export default function DiscoveryProgressView({
  progress,
}: DiscoveryProgressProps) {
  if (!progress) return null;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6 text-center">
        <h3 className="text-lg font-semibold text-gray-900">
          API Discovery in Progress
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Discovery agents are searching and evaluating APIs for your project
          requirements.
        </p>
      </div>

      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
          <span>{progress.message}</span>
          <span>{progress.percent}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-500 ease-out"
            style={{ width: `${progress.percent}%` }}
          />
        </div>
      </div>

      {/* Stage stepper */}
      <div className="space-y-3">
        {STAGE_LABELS.map(({ stage, label }) => {
          const status = getStageStatus(progress.stage, stage);
          return (
            <div key={stage} className="flex items-center gap-3">
              {status === "done" && (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-green-500" />
              )}
              {status === "active" && (
                <Loader2 className="h-5 w-5 shrink-0 animate-spin text-blue-600" />
              )}
              {status === "pending" && (
                <Circle className="h-5 w-5 shrink-0 text-gray-300" />
              )}
              <span
                className={`text-sm ${
                  status === "done"
                    ? "font-medium text-green-700"
                    : status === "active"
                    ? "font-medium text-blue-700"
                    : "text-gray-400"
                }`}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
