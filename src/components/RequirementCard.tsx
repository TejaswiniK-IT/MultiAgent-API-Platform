import {
  Cloud,
  MapPin,
  Landmark,
  Shield,
  CreditCard,
  Database,
  Globe,
  type LucideIcon,
} from "lucide-react";
import type { Requirement } from "@/types";

// Map API categories to appropriate Lucide icons
const categoryIconMap: Record<string, LucideIcon> = {
  weather: Cloud,
  maps: MapPin,
  places: Landmark,
  auth: Shield,
  payments: CreditCard,
  database: Database,
};

// Category badge color mapping
const categoryColorMap: Record<string, string> = {
  weather: "bg-sky-100 text-sky-700",
  maps: "bg-emerald-100 text-emerald-700",
  places: "bg-amber-100 text-amber-700",
  auth: "bg-violet-100 text-violet-700",
  payments: "bg-rose-100 text-rose-700",
  database: "bg-slate-100 text-slate-700",
};

interface RequirementCardProps {
  requirement: Requirement;
  index: number;
}

export default function RequirementCard({
  requirement,
  index,
}: RequirementCardProps) {
  const Icon = categoryIconMap[requirement.api_category] || Globe;
  const badgeColor =
    categoryColorMap[requirement.api_category] || "bg-gray-100 text-gray-700";

  return (
    <div
      className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="mb-3 flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="font-semibold text-gray-900">{requirement.name}</h4>
          <p className="mt-1 text-sm leading-relaxed text-gray-600">
            {requirement.description}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeColor}`}
        >
          {requirement.api_category}
        </span>
      </div>
    </div>
  );
}
