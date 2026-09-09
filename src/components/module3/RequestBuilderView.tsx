import { useState } from "react";
import {
  Send,
  Loader2,
  Sliders,
  Eye,
  EyeOff,
  AlertTriangle,
  Info,
  Terminal,
} from "lucide-react";
import type { ApiCandidate, ApiEndpoint, ApiParameter } from "@/types";

interface RequestBuilderViewProps {
  candidate: ApiCandidate;
  endpoint: ApiEndpoint;
  parameters: ApiParameter[];
  onParameterChange: (name: string, value: string) => void;
  onSendRequest: () => void;
  isExecuting: boolean;
}

export default function RequestBuilderView({
  candidate,
  endpoint,
  parameters,
  onParameterChange,
  onSendRequest,
  isExecuting,
}: RequestBuilderViewProps) {
  const [showSecrets, setShowSecrets] = useState(false);

  // Compute live constructed URL for preview
  let resolvedPath = endpoint.path;
  for (const param of parameters.filter((p) => p.type === "path")) {
    resolvedPath = resolvedPath.replace(`{${param.name}}`, param.value || `{${param.name}}`);
  }

  const queryParams = parameters.filter((p) => p.type === "query" && p.value.trim() !== "");
  const searchParams = new URLSearchParams();
  for (const param of queryParams) {
    searchParams.append(param.name, param.value);
  }
  const queryString = searchParams.toString();
  const fullConstructedUrl = `${candidate.base_url.replace(/\/$/, "")}${resolvedPath.startsWith("/") ? resolvedPath : `/${resolvedPath}`}${queryString ? `?${queryString}` : ""}`;

  // Find auth parameter if any
  const authParam = parameters.find((p) => p.isAuth);
  const requiresAuth = Boolean(authParam && authParam.required);
  const isAuthMissing = Boolean(requiresAuth && authParam && (!authParam.value || authParam.value.trim() === ""));

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <Sliders className="h-4 w-4" />
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900">Request Configuration & Builder</h4>
            <p className="text-xs text-gray-500">
              Configure parameters, headers, and credentials before executing the request.
            </p>
          </div>
        </div>

        <span
          className={`rounded-md px-2.5 py-1 text-xs font-bold font-mono ${
            endpoint.method === "GET"
              ? "bg-green-100 text-green-700"
              : endpoint.method === "POST"
              ? "bg-blue-100 text-blue-700"
              : "bg-amber-100 text-amber-700"
          }`}
        >
          {endpoint.method}
        </span>
      </div>

      {/* Target Endpoint Display */}
      <div className="space-y-1">
        <label className="text-xs font-medium text-gray-500 block">Target Endpoint URL</label>
        <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50/80 px-3 py-2 text-xs font-mono text-gray-800 break-all select-all">
          <span className="font-bold text-blue-600 shrink-0">{endpoint.method}</span>
          <span className="text-gray-400">|</span>
          <span>{fullConstructedUrl}</span>
        </div>
      </div>

      {/* Authentication Notice / Credentials Input */}
      {requiresAuth && (
        <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-4 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-900">
              <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
              <span>Authentication Required: {candidate.authentication}</span>
            </div>
            <button
              type="button"
              onClick={() => setShowSecrets(!showSecrets)}
              className="inline-flex items-center gap-1 text-[11px] text-amber-800 hover:text-amber-900 font-medium"
            >
              {showSecrets ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {showSecrets ? "Hide Credentials" : "Show Credentials"}
            </button>
          </div>

          <p className="text-xs text-amber-700">
            {isAuthMissing
              ? "No API key entered. You may provide a valid key below to test live data, or click 'Send Request' without a key to observe the authentic 401 Unauthorized API response."
              : "API credentials entered. Credentials are used strictly for local request execution and never stored permanently."}
          </p>
        </div>
      )}

      {!requiresAuth && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-100 bg-emerald-50/40 px-3 py-2 text-xs text-emerald-800">
          <Info className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>Public API: No credentials or secret keys are required to execute this request.</span>
        </div>
      )}

      {/* Parameters Table */}
      {parameters.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-gray-700">Request Parameters</label>
            <span className="text-[11px] text-gray-400">Edit values below to test different inputs</span>
          </div>

          <div className="overflow-hidden rounded-lg border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200 text-xs">
              <thead className="bg-gray-50 text-gray-500">
                <tr>
                  <th className="px-3 py-2 text-left font-medium">Parameter</th>
                  <th className="px-3 py-2 text-left font-medium">Type</th>
                  <th className="px-3 py-2 text-left font-medium">Required</th>
                  <th className="px-3 py-2 text-left font-medium">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {parameters.map((param) => (
                  <tr key={param.name} className="hover:bg-gray-50/60">
                    <td className="px-3 py-2 font-mono font-medium text-gray-900">
                      {param.name}
                      {param.description && (
                        <span className="block font-sans text-[10px] text-gray-400 font-normal">
                          {param.description}
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2 font-mono text-gray-500 uppercase text-[10px]">
                      {param.type}
                    </td>
                    <td className="px-3 py-2">
                      {param.required ? (
                        <span className="rounded bg-red-50 px-1.5 py-0.5 text-[10px] font-semibold text-red-600">
                          Required
                        </span>
                      ) : (
                        <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[10px] text-gray-500">
                          Optional
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type={param.isAuth && !showSecrets ? "password" : "text"}
                        value={param.value}
                        onChange={(e) => onParameterChange(param.name, e.target.value)}
                        placeholder={param.isAuth ? "Enter API Key / Token" : `Enter ${param.name}`}
                        className="w-full rounded border border-gray-200 px-2 py-1 text-xs text-gray-900 font-mono outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION 6 — GENERATED REQUEST PREVIEW */}
      <div className="space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-700">
          <Terminal className="h-3.5 w-3.5 text-gray-500" />
          <span>Generated HTTP Request Preview</span>
        </div>

        <div className="rounded-lg bg-gray-900 p-4 text-xs font-mono text-gray-200 overflow-x-auto select-all">
          <div className="text-emerald-400 font-bold">
            {endpoint.method} {resolvedPath}{queryString ? `?${queryString}` : ""} HTTP/1.1
          </div>
          <div className="text-gray-400">Host: {candidate.base_url.replace(/^https?:\/\//, "")}</div>
          <div className="text-gray-400">Accept: application/json</div>
          {parameters
            .filter((p) => p.type === "header" && p.value.trim() !== "")
            .map((h) => (
              <div key={h.name} className="text-gray-400">
                {h.name}: {h.isAuth && !showSecrets ? "••••••••••••••••" : h.value}
              </div>
            ))}
        </div>
      </div>

      {/* Action: Send Request */}
      <div className="pt-2 flex items-center justify-between">
        <div className="text-xs text-gray-400">
          Executes a genuine HTTP request to the remote endpoint.
        </div>

        <button
          type="button"
          onClick={onSendRequest}
          disabled={isExecuting}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isExecuting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending Request...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Send Request</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
