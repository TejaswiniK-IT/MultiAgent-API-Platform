// Types for Module 1: Project Requirement Analysis

export interface Requirement {
  name: string;
  description: string;
  api_category: string;
}

export interface ProjectAnalysis {
  project_title: string;
  project_summary: string;
  requirements: Requirement[];
}

export interface ProjectInput {
  project_title: string;
}

// =============================================================
// Types for Module 2: API Discovery & Recommendation
// =============================================================

export interface ApiParameter {
  name: string;
  value: string;
  type: "query" | "header" | "path";
  required: boolean;
  description: string;
  isAuth?: boolean;
}

export interface ApiEndpoint {
  method: string;
  path: string;
  description: string;
  parameters?: ApiParameter[];
  expected_fields?: string[];
  example_request?: string;
}

export interface ApiCandidate {
  id: string;
  name: string;
  description: string;
  category: string;
  relevance_score: number;
  documentation_available: boolean;
  authentication: string;
  api_type: string;
  endpoints: ApiEndpoint[];
  integration_difficulty: "Easy" | "Moderate" | "Complex";
  base_url: string;
  is_recommended: boolean;
  recommendation_reason: string;
  documentation_url?: string;
  rate_limit?: string;
  request_format?: string;
  response_format?: string;
}

export interface ApiDiscoveryResult {
  requirement: Requirement;
  candidates: ApiCandidate[];
  recommended_api_id: string;
}

export interface SelectedApi {
  candidate: ApiCandidate;
  requirement: Requirement;
}

export type DiscoveryStage =
  | "idle"
  | "analyzing_requirements"
  | "searching_apis"
  | "evaluating_candidates"
  | "ranking_candidates"
  | "generating_recommendations"
  | "complete"
  | "error";

export interface DiscoveryProgress {
  stage: DiscoveryStage;
  message: string;
  percent: number;
}

// =============================================================
// Types for Module 3: API Understanding, Integration & Validation
// =============================================================

export type ValidationStatus =
  | "VALID"
  | "PARTIAL"
  | "FAILED"
  | "AUTHENTICATION REQUIRED"
  | "NOT TESTED";

export interface ValidationCheck {
  id: string;
  name: string;
  status: "PASS" | "PARTIAL" | "FAIL" | "PENDING";
  message: string;
}

export interface ApiExecutionResult {
  status: ValidationStatus;
  http_status?: number;
  status_text?: string;
  response_time_ms?: number;
  headers?: Record<string, string>;
  response_body?: unknown;
  raw_response?: string;
  error_message?: string;
  is_cors_or_network_error?: boolean;
  executed_at?: string;
  executed_url?: string;
  executed_method?: string;
  executed_headers?: Record<string, string>;
  validation_checks: ValidationCheck[];
}

export interface FinalProjectStatus {
  overall_status:
    | "Integration Complete"
    | "Integration Partially Complete"
    | "Validation Failed"
    | "Authentication Required"
    | "Not Yet Validated";
  total_apis: number;
  validated_count: number;
  partial_count: number;
  failed_count: number;
  auth_required_count: number;
  untested_count: number;
  summary_message: string;
}
