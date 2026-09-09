import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  HelpCircle,
  ShieldAlert,
  ClipboardCheck,
} from "lucide-react";
import type { ApiExecutionResult, ValidationStatus } from "@/types";

interface ValidationResultViewProps {
  result: ApiExecutionResult | null;
  requirementName: string;
}

export default function ValidationResultView({
  result,
  requirementName,
}: ValidationResultViewProps) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50/50 p-6 text-center">
        <ClipboardCheck className="h-7 w-7 text-gray-400 mx-auto mb-1.5" />
        <h4 className="text-sm font-medium text-gray-700">Awaiting Validation Execution</h4>
        <p className="text-xs text-gray-400 mt-0.5">
          Validation criteria will evaluate automatically after sending the API request.
        </p>
      </div>
    );
  }

  const getOverallStatusBadge = (status: ValidationStatus) => {
    switch (status) {
      case "VALID":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-green-100 px-3 py-1 text-xs font-bold text-green-800 border border-green-200">
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            VALID
          </span>
        );
      case "PARTIAL":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800 border border-amber-200">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            PARTIAL
          </span>
        );
      case "AUTHENTICATION REQUIRED":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-purple-100 px-3 py-1 text-xs font-bold text-purple-800 border border-purple-200">
            <ShieldAlert className="h-4 w-4 text-purple-600" />
            AUTHENTICATION REQUIRED
          </span>
        );
      case "FAILED":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-red-100 px-3 py-1 text-xs font-bold text-red-800 border border-red-200">
            <XCircle className="h-4 w-4 text-red-600" />
            FAILED
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-gray-100 px-3 py-1 text-xs font-bold text-gray-700 border border-gray-200">
            <HelpCircle className="h-4 w-4 text-gray-500" />
            NOT TESTED
          </span>
        );
    }
  };

  const getCheckIcon = (status: string) => {
    switch (status) {
      case "PASS":
        return <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" />;
      case "PARTIAL":
        return <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />;
      case "FAIL":
        return <XCircle className="h-4 w-4 text-red-600 shrink-0" />;
      default:
        return <HelpCircle className="h-4 w-4 text-gray-400 shrink-0" />;
    }
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
            <ClipboardCheck className="h-4 w-4" />
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900">API Validation Engine</h4>
            <p className="text-xs text-gray-500">
              Evaluated against requirement: <span className="font-medium text-gray-700">{requirementName}</span>
            </p>
          </div>
        </div>

        <div>{getOverallStatusBadge(result.status)}</div>
      </div>

      {/* Validation Checklist Items */}
      <div className="space-y-2.5">
        {result.validation_checks.map((check) => (
          <div
            key={check.id}
            className={`flex items-start justify-between gap-3 p-3 rounded-lg border text-xs transition-colors ${
              check.status === "PASS"
                ? "border-green-100 bg-green-50/40"
                : check.status === "PARTIAL"
                ? "border-amber-100 bg-amber-50/40"
                : "border-red-100 bg-red-50/40"
            }`}
          >
            <div className="flex items-start gap-2.5 min-w-0 flex-1">
              {getCheckIcon(check.status)}
              <div>
                <span className="font-semibold text-gray-900 block">{check.name}</span>
                <span className="text-gray-600 leading-relaxed block mt-0.5">{check.message}</span>
              </div>
            </div>

            <span
              className={`shrink-0 rounded px-2 py-0.5 font-bold font-mono text-[10px] uppercase ${
                check.status === "PASS"
                  ? "bg-green-100 text-green-700"
                  : check.status === "PARTIAL"
                  ? "bg-amber-100 text-amber-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {check.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
