import { useState } from "react";
import {
  Code,
  Copy,
  Check,
  Clock,
  Activity,
  AlertCircle,
  FileCode,
} from "lucide-react";
import type { ApiExecutionResult } from "@/types";

interface ResponseViewerProps {
  result: ApiExecutionResult | null;
  isExecuting: boolean;
}

export default function ResponseViewer({ result, isExecuting }: ResponseViewerProps) {
  const [copied, setCopied] = useState(false);

  if (isExecuting) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm flex flex-col items-center justify-center text-center space-y-3">
        <Activity className="h-8 w-8 text-blue-600 animate-pulse" />
        <h4 className="text-sm font-semibold text-gray-900">Executing API Request...</h4>
        <p className="text-xs text-gray-500 max-w-sm">
          Dispatching request to remote endpoint and capturing status, headers, and payload.
        </p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50/50 p-8 text-center">
        <Code className="h-8 w-8 text-gray-400 mx-auto mb-2" />
        <h4 className="text-sm font-medium text-gray-700">No Request Sent Yet</h4>
        <p className="text-xs text-gray-500 mt-1">
          Review the request configuration above and click "Send Request" to execute the live integration.
        </p>
      </div>
    );
  }

  const handleCopy = () => {
    const textToCopy =
      typeof result.response_body === "object"
        ? JSON.stringify(result.response_body, null, 2)
        : result.raw_response || "";
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getStatusBadge = (statusCode?: number, isCors?: boolean) => {
    if (isCors) {
      return (
        <span className="inline-flex items-center gap-1 rounded-md bg-red-100 px-2.5 py-1 text-xs font-bold text-red-700 font-mono">
          <AlertCircle className="h-3.5 w-3.5" />
          CORS / Network Error
        </span>
      );
    }
    if (!statusCode) {
      return (
        <span className="inline-flex items-center gap-1 rounded-md bg-gray-100 px-2.5 py-1 text-xs font-bold text-gray-700 font-mono">
          Status Unknown
        </span>
      );
    }
    if (statusCode >= 200 && statusCode < 300) {
      return (
        <span className="inline-flex items-center gap-1 rounded-md bg-green-100 px-2.5 py-1 text-xs font-bold text-green-800 font-mono">
          {statusCode} {result.status_text || "OK"}
        </span>
      );
    }
    if (statusCode === 401 || statusCode === 403) {
      return (
        <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800 font-mono">
          {statusCode} {result.status_text || "Unauthorized"}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-md bg-red-100 px-2.5 py-1 text-xs font-bold text-red-800 font-mono">
        {statusCode} {result.status_text || "Error"}
      </span>
    );
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-4">
      {/* Response Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-gray-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
            <FileCode className="h-4 w-4" />
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900">Live API Response</h4>
            <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
              <span>Executed at: {result.executed_at}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {getStatusBadge(result.http_status, result.is_cors_or_network_error)}

          {result.response_time_ms !== undefined && (
            <span className="inline-flex items-center gap-1 rounded-md bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-700 font-mono">
              <Clock className="h-3 w-3 text-gray-400" />
              {result.response_time_ms} ms
            </span>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-md border border-gray-200 bg-white px-2.5 py-1 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors shadow-2xs"
            title="Copy response body"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-green-600" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3 text-gray-400" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Honest CORS / Error Warning if applicable */}
      {result.error_message && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800 space-y-1">
          <div className="font-semibold flex items-center gap-1.5">
            <AlertCircle className="h-4 w-4 text-red-600 shrink-0" />
            Execution Note
          </div>
          <p className="leading-relaxed">{result.error_message}</p>
        </div>
      )}

      {/* Formatted JSON / Raw Response Body */}
      <div className="space-y-1.5">
        <span className="text-xs font-medium text-gray-500 block">Response Payload (JSON)</span>
        <div className="relative max-h-96 overflow-y-auto rounded-lg bg-gray-950 p-4 text-xs font-mono text-gray-200 border border-gray-800">
          <pre className="whitespace-pre-wrap break-all leading-relaxed">
            {typeof result.response_body === "object"
              ? JSON.stringify(result.response_body, null, 2)
              : result.raw_response || "No response body returned."}
          </pre>
        </div>
      </div>
    </div>
  );
}
