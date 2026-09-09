import {
  BarChart3,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ShieldAlert,
  Clock,
  Sparkles,
} from "lucide-react";
import type { SelectedApi, ApiExecutionResult, ValidationStatus } from "@/types";

interface ValidationSummaryTableProps {
  selectedApis: SelectedApi[];
  executionResults: Record<string, ApiExecutionResult>;
}

export default function ValidationSummaryTable({
  selectedApis,
  executionResults,
}: ValidationSummaryTableProps) {
  const totalApis = selectedApis.length;

  let validatedCount = 0;
  let partialCount = 0;
  let failedCount = 0;
  let authRequiredCount = 0;
  let untestedCount = 0;

  for (const api of selectedApis) {
    const res = executionResults[api.requirement.name];
    if (!res) {
      untestedCount++;
    } else if (res.status === "VALID") {
      validatedCount++;
    } else if (res.status === "PARTIAL") {
      partialCount++;
    } else if (res.status === "AUTHENTICATION REQUIRED") {
      authRequiredCount++;
    } else if (res.status === "FAILED") {
      failedCount++;
    } else {
      untestedCount++;
    }
  }

  // Determine overall project integration status
  let overallProjectStatus:
    | "Integration Complete"
    | "Integration Partially Complete"
    | "Validation Failed"
    | "Authentication Required"
    | "Not Yet Validated" = "Not Yet Validated";

  let statusColor = "bg-gray-100 text-gray-800 border-gray-200";
  let statusIcon = <Clock className="h-4 w-4" />;
  let statusSummaryMessage = "Not all selected APIs have been executed and tested yet.";

  if (untestedCount === 0 && totalApis > 0) {
    if (validatedCount === totalApis) {
      overallProjectStatus = "Integration Complete";
      statusColor = "bg-green-100 text-green-900 border-green-300";
      statusIcon = <CheckCircle2 className="h-4 w-4 text-green-600" />;
      statusSummaryMessage = `All ${totalApis} selected APIs successfully tested and validated for the project requirements.`;
    } else if (validatedCount > 0 || partialCount > 0) {
      overallProjectStatus = "Integration Partially Complete";
      statusColor = "bg-amber-100 text-amber-900 border-amber-300";
      statusIcon = <AlertTriangle className="h-4 w-4 text-amber-600" />;
      statusSummaryMessage = `${validatedCount} of ${totalApis} selected APIs successfully validated. Some endpoints require credentials or parameter refinement.`;
    } else if (authRequiredCount > 0) {
      overallProjectStatus = "Authentication Required";
      statusColor = "bg-purple-100 text-purple-900 border-purple-300";
      statusIcon = <ShieldAlert className="h-4 w-4 text-purple-600" />;
      statusSummaryMessage = "Selected APIs require valid production API credentials to complete integration.";
    } else {
      overallProjectStatus = "Validation Failed";
      statusColor = "bg-red-100 text-red-900 border-red-300";
      statusIcon = <XCircle className="h-4 w-4 text-red-600" />;
      statusSummaryMessage = "One or more API executions failed. Review individual error messages above.";
    }
  } else if (validatedCount > 0) {
    overallProjectStatus = "Integration Partially Complete";
    statusColor = "bg-blue-100 text-blue-900 border-blue-300";
    statusIcon = <Sparkles className="h-4 w-4 text-blue-600" />;
    statusSummaryMessage = `${validatedCount} of ${totalApis} selected APIs validated. Continue testing remaining endpoints.`;
  }

  const getStatusBadge = (status: ValidationStatus | "NOT TESTED") => {
    switch (status) {
      case "VALID":
        return (
          <span className="inline-flex items-center gap-1 rounded bg-green-100 px-2 py-0.5 text-[10px] font-bold text-green-800">
            <CheckCircle2 className="h-3 w-3 text-green-600" />
            VALID
          </span>
        );
      case "PARTIAL":
        return (
          <span className="inline-flex items-center gap-1 rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
            <AlertTriangle className="h-3 w-3 text-amber-600" />
            PARTIAL
          </span>
        );
      case "AUTHENTICATION REQUIRED":
        return (
          <span className="inline-flex items-center gap-1 rounded bg-purple-100 px-2 py-0.5 text-[10px] font-bold text-purple-800">
            <ShieldAlert className="h-3 w-3 text-purple-600" />
            AUTH REQ
          </span>
        );
      case "FAILED":
        return (
          <span className="inline-flex items-center gap-1 rounded bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-800">
            <XCircle className="h-3 w-3 text-red-600" />
            FAILED
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded bg-gray-100 px-2 py-0.5 text-[10px] font-bold text-gray-600">
            <Clock className="h-3 w-3 text-gray-400" />
            NOT TESTED
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* SECTION 10 — VALIDATION SUMMARY STATS */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
          <BarChart3 className="h-5 w-5 text-blue-600" />
          <h4 className="text-base font-semibold text-gray-900">Validation Summary</h4>
        </div>

        {/* Counter cards */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
          <div className="rounded-lg bg-gray-50 p-3 border border-gray-100">
            <div className="text-2xl font-bold text-gray-900">{totalApis}</div>
            <div className="text-xs text-gray-500 mt-0.5">Total APIs</div>
          </div>
          <div className="rounded-lg bg-green-50 p-3 border border-green-100">
            <div className="text-2xl font-bold text-green-700">{validatedCount}</div>
            <div className="text-xs text-green-600 mt-0.5">Valid</div>
          </div>
          <div className="rounded-lg bg-amber-50 p-3 border border-amber-100">
            <div className="text-2xl font-bold text-amber-700">{partialCount}</div>
            <div className="text-xs text-amber-600 mt-0.5">Partial</div>
          </div>
          <div className="rounded-lg bg-purple-50 p-3 border border-purple-100">
            <div className="text-2xl font-bold text-purple-700">{authRequiredCount}</div>
            <div className="text-xs text-purple-600 mt-0.5">Auth Required</div>
          </div>
          <div className="rounded-lg bg-red-50 p-3 border border-red-100">
            <div className="text-2xl font-bold text-red-700">{failedCount}</div>
            <div className="text-xs text-red-600 mt-0.5">Failed</div>
          </div>
        </div>

        {/* Execution Results Table */}
        <div className="overflow-hidden rounded-lg border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200 text-xs">
            <thead className="bg-gray-50 text-gray-600 font-semibold">
              <tr>
                <th className="px-4 py-2.5 text-left">Requirement</th>
                <th className="px-4 py-2.5 text-left">Selected API</th>
                <th className="px-4 py-2.5 text-left">Status</th>
                <th className="px-4 py-2.5 text-left">HTTP Code</th>
                <th className="px-4 py-2.5 text-left">Response Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {selectedApis.map((api) => {
                const res = executionResults[api.requirement.name];
                return (
                  <tr key={api.requirement.name} className="hover:bg-gray-50/70">
                    <td className="px-4 py-3 font-medium text-gray-900">
                      {api.requirement.name}
                    </td>
                    <td className="px-4 py-3 text-blue-700 font-semibold">
                      {api.candidate.name}
                    </td>
                    <td className="px-4 py-3">
                      {getStatusBadge(res?.status || "NOT TESTED")}
                    </td>
                    <td className="px-4 py-3 font-mono text-gray-600">
                      {res?.http_status ? `${res.http_status}` : res?.is_cors_or_network_error ? "CORS/Net" : "—"}
                    </td>
                    <td className="px-4 py-3 font-mono text-gray-600">
                      {res?.response_time_ms !== undefined ? `${res.response_time_ms} ms` : "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* SECTION 11 — FINAL PROJECT INTEGRATION STATUS */}
      <div className={`rounded-xl border p-5 shadow-sm ${statusColor}`}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/80 shadow-2xs">
              {statusIcon}
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider opacity-80">
                Final Project Integration Status
              </div>
              <h3 className="text-lg font-bold mt-0.5">{overallProjectStatus}</h3>
            </div>
          </div>

          <div className="text-xs sm:text-right max-w-md opacity-90">
            {statusSummaryMessage}
          </div>
        </div>
      </div>
    </div>
  );
}
