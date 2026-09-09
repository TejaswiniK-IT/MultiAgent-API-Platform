import { Award } from "lucide-react";

interface RecommendationBadgeProps {
  className?: string;
}

export default function RecommendationBadge({
  className = "",
}: RecommendationBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 ring-1 ring-amber-200 ${className}`}
    >
      <Award className="h-3 w-3" />
      Recommended
    </span>
  );
}
