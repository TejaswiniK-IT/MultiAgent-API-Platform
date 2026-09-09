import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Network,
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ShieldAlert,
  Clock,
  Layers,
} from "lucide-react";
import type {
  ProjectAnalysis,
  SelectedApi,
  ApiDiscoveryResult,
  ApiEndpoint,
  ApiParameter,
  ApiExecutionResult,
} from "@/types";
import { executeApiRequest } from "@/services/apiExecutor";
import SelectedApiOverview from "@/components/module3/SelectedApiOverview";
import ApiUnderstandingView from "@/components/module3/ApiUnderstandingView";
import RequestBuilderView from "@/components/module3/RequestBuilderView";
import ResponseViewer from "@/components/module3/ResponseViewer";
import ValidationResultView from "@/components/module3/ValidationResultView";
import ValidationSummaryTable from "@/components/module3/ValidationSummaryTable";

export default function ApiValidationPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const navState = location.state as {
    analysis?: ProjectAnalysis;
    selectedApis?: SelectedApi[];
    discoveryResults?: ApiDiscoveryResult[];
  } | null;

  const analysis = navState?.analysis ?? null;
  const selectedApis = navState?.selectedApis ?? [];
  const discoveryResults = navState?.discoveryResults ?? [];

  // Active Selected API tab index
  const [activeApiIndex, setActiveApiIndex] = useState(0);

  // Per-API endpoint selection state: keyed by requirement name
  const [selectedEndpoints, setSelectedEndpoints] = useState<Record<string, ApiEndpoint>>({});

  // Per-API parameter state: keyed by requirement name
  const [apiParameters, setApiParameters] = useState<Record<string, ApiParameter[]>>({});

  // Per-API live execution results: keyed by requirement name
  const [executionResults, setExecutionResults] = useState<Record<string, ApiExecutionResult>>({});

  // Execution loading state
  const [isExecuting, setIsExecuting] = useState(false);

  // Initialize active endpoints and parameters from candidate defaults
  useEffect(() => {
    if (selectedApis.length === 0) return;

    const initialEndpoints: Record<string, ApiEndpoint> = {};
    const initialParams: Record<string, ApiParameter[]> = {};

    for (const item of selectedApis) {
      const reqKey = item.requirement.name;
      const defaultEndpoint = item.candidate.endpoints[0] || {
        method: "GET",
        path: "/",
        description: "Default endpoint",
        parameters: [],
      };

      initialEndpoints[reqKey] = defaultEndpoint;
      initialParams[reqKey] = defaultEndpoint.parameters
        ? defaultEndpoint.parameters.map((p) => ({ ...p }))
        : [];
    }

    setSelectedEndpoints(initialEndpoints);
    setApiParameters(initialParams);
  }, [selectedApis]);

  // Navigate back to Module 2 preserving analysis and selections
  const handleBackToDiscovery = () => {
    navigate("/api-discovery", {
      state: {
        analysis,
        selectedApis,
        discoveryResults,
      },
    });
  };

  // ── No Selected APIs Guard ──────────────────────────────────
  if (!analysis || selectedApis.length === 0) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50/50 py-16 text-center">
          <AlertCircle className="mb-3 h-10 w-10 text-gray-400" />
          <h3 className="text-sm font-semibold text-gray-900">
            No Selected APIs Available for Validation
          </h3>
          <p className="mt-1 max-w-sm text-sm text-gray-500">
            Please complete Module 1 and select APIs in Module 2 first. The selected APIs are required for understanding, integration, and validation.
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

  const activeSelected = selectedApis[activeApiIndex] || selectedApis[0];
  const activeReqKey = activeSelected.requirement.name;

  const currentEndpoint =
    selectedEndpoints[activeReqKey] ||
    activeSelected.candidate.endpoints[0] || {
      method: "GET",
      path: "/",
      description: "Default endpoint",
      parameters: [],
    };

  const currentParameters = apiParameters[activeReqKey] || currentEndpoint.parameters || [];
  const currentExecutionResult = executionResults[activeReqKey] || null;

  // Handle endpoint change within active API
  const handleSelectEndpoint = (endpoint: ApiEndpoint) => {
    setSelectedEndpoints((prev) => ({
      ...prev,
      [activeReqKey]: endpoint,
    }));

    // Reset parameters to the selected endpoint's default parameters
    setApiParameters((prev) => ({
      ...prev,
      [activeReqKey]: endpoint.parameters ? endpoint.parameters.map((p) => ({ ...p })) : [],
    }));
  };

  // Handle parameter value change in request builder
  const handleParameterChange = (name: string, value: string) => {
    setApiParameters((prev) => {
      const current = prev[activeReqKey] || [];
      const updated = current.map((p) => (p.name === name ? { ...p, value } : p));
      return {
        ...prev,
        [activeReqKey]: updated,
      };
    });
  };

  // Execute live API request
  const handleSendRequest = async () => {
    setIsExecuting(true);
    try {
      const result = await executeApiRequest(
        activeSelected.candidate,
        currentEndpoint,
        currentParameters,
        activeSelected.requirement
      );

      setExecutionResults((prev) => ({
        ...prev,
        [activeReqKey]: result,
      }));
    } finally {
      setIsExecuting(false);
    }
  };

  const getTabStatusIcon = (reqName: string) => {
    const res = executionResults[reqName];
    if (!res) return <Clock className="h-3.5 w-3.5 text-gray-400" />;
    if (res.status === "VALID") return <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />;
    if (res.status === "PARTIAL") return <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />;
    if (res.status === "AUTHENTICATION REQUIRED") return <ShieldAlert className="h-3.5 w-3.5 text-purple-600" />;
    return <XCircle className="h-3.5 w-3.5 text-red-600" />;
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <button
            type="button"
            onClick={handleBackToDiscovery}
            className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to API Discovery
          </button>
          <div className="flex items-center gap-2">
            <Network className="h-6 w-6 text-blue-600" />
            <h2 className="text-xl font-bold text-gray-900">
              API Understanding & Validation
            </h2>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            Understand, integrate, and validate the APIs selected for your project requirements.
          </p>
        </div>

        {/* Project Context Chip */}
        <div className="shrink-0 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-right">
          <p className="text-xs text-gray-400">Project</p>
          <p className="font-semibold text-gray-900">{analysis.project_title}</p>
          <p className="text-[11px] text-gray-500 mt-0.5 font-medium">
            Selected APIs: {selectedApis.length} of {analysis.requirements.length}
          </p>
        </div>
      </div>

      {/* API Selector Navigation Tabs */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-gray-500" />
            Selected APIs ({selectedApis.length})
          </span>
          <span className="text-[11px] text-gray-400">Click a tab to configure and test each API</span>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
          {selectedApis.map((item, idx) => {
            const isActive = idx === activeApiIndex;
            return (
              <button
                key={item.requirement.name}
                type="button"
                onClick={() => setActiveApiIndex(idx)}
                className={`flex shrink-0 items-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-medium transition-all ${
                  isActive
                    ? "border-blue-600 bg-blue-50/50 text-blue-900 shadow-2xs ring-1 ring-blue-600"
                    : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50"
                }`}
              >
                {getTabStatusIcon(item.requirement.name)}
                <div className="text-left">
                  <div className="font-bold truncate max-w-[140px] sm:max-w-[180px]">
                    {item.candidate.name}
                  </div>
                  <div className="text-[10px] text-gray-400 font-normal truncate max-w-[140px] sm:max-w-[180px]">
                    {item.requirement.name}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 1 — SELECTED API OVERVIEW */}
      <SelectedApiOverview selectedApi={activeSelected} />

      {/* SECTION 2 & 3 — API UNDERSTANDING & ENDPOINT INFORMATION */}
      <ApiUnderstandingView
        candidate={activeSelected.candidate}
        selectedEndpoint={currentEndpoint}
        onSelectEndpoint={handleSelectEndpoint}
      />

      {/* SECTION 4, 5, 6 & 7 — REQUEST BUILDER & EXECUTION TRIGGER */}
      <RequestBuilderView
        candidate={activeSelected.candidate}
        endpoint={currentEndpoint}
        parameters={currentParameters}
        onParameterChange={handleParameterChange}
        onSendRequest={handleSendRequest}
        isExecuting={isExecuting}
      />

      {/* SECTION 7, 9 — LIVE RESPONSE VIEWER */}
      <ResponseViewer result={currentExecutionResult} isExecuting={isExecuting} />

      {/* SECTION 8 — VALIDATION RESULT ENGINE */}
      <ValidationResultView
        result={currentExecutionResult}
        requirementName={activeSelected.requirement.name}
      />

      {/* SECTION 10 & 11 — VALIDATION SUMMARY & OVERALL PROJECT STATUS */}
      <ValidationSummaryTable
        selectedApis={selectedApis}
        executionResults={executionResults}
      />
    </div>
  );
}
