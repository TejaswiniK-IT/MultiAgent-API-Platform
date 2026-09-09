import { FileText, CheckCircle2 } from "lucide-react";
import type { ProjectAnalysis } from "@/types";
import RequirementCard from "./RequirementCard";

interface AnalysisResultProps {
  analysis: ProjectAnalysis;
}

export default function AnalysisResult({ analysis }: AnalysisResultProps) {
  return (
    <div className="space-y-6">
      {/* Project Overview Card */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <h3 className="text-lg font-semibold text-gray-900">
            Analysis Complete
          </h3>
        </div>

        <div className="space-y-3">
          <div>
            <p className="text-sm font-medium text-gray-500">Project Title</p>
            <p className="text-base font-semibold text-gray-900">
              {analysis.project_title}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Project Summary</p>
            <p className="text-sm leading-relaxed text-gray-700">
              {analysis.project_summary}
            </p>
          </div>
        </div>
      </div>

      {/* Requirements Section */}
      <div>
        <div className="mb-4 flex items-center gap-2">
          <FileText className="h-5 w-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">
            Identified Requirements
          </h3>
          <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-700">
            {analysis.requirements.length}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {analysis.requirements.map((req, index) => (
            <RequirementCard
              key={`${req.api_category}-${index}`}
              requirement={req}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
