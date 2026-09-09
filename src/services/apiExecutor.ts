import type {
  ApiCandidate,
  ApiEndpoint,
  ApiParameter,
  Requirement,
  ApiExecutionResult,
  ValidationCheck,
  ValidationStatus,
} from "@/types";

/**
 * Executes a live API request and performs multi-point validation against the requirement.
 * Handles real HTTP execution, timing, headers, body parsing, CORS detection, and validation checks.
 */
export async function executeApiRequest(
  candidate: ApiCandidate,
  endpoint: ApiEndpoint,
  parameters: ApiParameter[],
  requirement: Requirement,
  customHeaders: Record<string, string> = {}
): Promise<ApiExecutionResult> {
  const startTime = performance.now();

  // 1. Resolve path parameters
  let resolvedPath = endpoint.path;
  const pathParams = parameters.filter((p) => p.type === "path");
  for (const param of pathParams) {
    resolvedPath = resolvedPath.replace(`{${param.name}}`, encodeURIComponent(param.value || ""));
  }

  // 2. Resolve query parameters
  const queryParams = parameters.filter((p) => p.type === "query" && p.value.trim() !== "");
  const searchParams = new URLSearchParams();
  for (const param of queryParams) {
    searchParams.append(param.name, param.value);
  }
  const queryString = searchParams.toString();

  // 3. Resolve request headers
  const headers: Record<string, string> = {
    Accept: "application/json",
    ...customHeaders,
  };
  const headerParams = parameters.filter((p) => p.type === "header" && p.value.trim() !== "");
  for (const param of headerParams) {
    headers[param.name] = param.value;
  }

  // 4. Construct final URL
  const baseUrlClean = candidate.base_url.replace(/\/$/, "");
  const pathClean = resolvedPath.startsWith("/") ? resolvedPath : `/${resolvedPath}`;
  const fullUrl = `${baseUrlClean}${pathClean}${queryString ? `?${queryString}` : ""}`;

  // 5. Check if mandatory authentication parameter is missing before sending
  const authParam = parameters.find((p) => p.isAuth);
  const isAuthMissing = authParam && authParam.required && !authParam.value.trim();

  // 6. Execute live fetch
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    const response = await fetch(fullUrl, {
      method: endpoint.method,
      headers,
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    const duration = Math.round(performance.now() - startTime);

    // Extract response headers
    const responseHeaders: Record<string, string> = {};
    response.headers.forEach((value, key) => {
      responseHeaders[key] = value;
    });

    // Read and parse response body
    const rawText = await response.text();
    let parsedBody: unknown = null;
    let isJson = false;

    try {
      parsedBody = JSON.parse(rawText);
      isJson = true;
    } catch {
      parsedBody = rawText;
      isJson = false;
    }

    // 7. Perform Multi-Point Validation Checks
    const validationChecks: ValidationCheck[] = [];

    // Check 1: HTTP Response
    const isSuccess = response.status >= 200 && response.status < 300;
    validationChecks.push({
      id: "http_status",
      name: "HTTP Response",
      status: isSuccess ? "PASS" : "FAIL",
      message: isSuccess
        ? `HTTP ${response.status} ${response.statusText || "OK"} received successfully.`
        : `HTTP ${response.status} ${response.statusText || "Error"} returned by remote API.`,
    });

    // Check 2: Authentication
    if (response.status === 401 || response.status === 403) {
      validationChecks.push({
        id: "authentication",
        name: "Authentication",
        status: "FAIL",
        message: "Remote server rejected the request. Missing or invalid credentials.",
      });
    } else if (candidate.authentication === "None" || candidate.authentication === "None (free tier)") {
      validationChecks.push({
        id: "authentication",
        name: "Authentication",
        status: "PASS",
        message: "Public API — no authentication credentials required.",
      });
    } else if (isSuccess) {
      validationChecks.push({
        id: "authentication",
        name: "Authentication",
        status: "PASS",
        message: "Authentication credentials accepted by remote API.",
      });
    } else {
      validationChecks.push({
        id: "authentication",
        name: "Authentication",
        status: "PARTIAL",
        message: "Authentication status unconfirmed due to response status.",
      });
    }

    // Check 3: Response Format
    validationChecks.push({
      id: "response_format",
      name: "Response Format",
      status: isJson ? "PASS" : rawText.trim() ? "PARTIAL" : "FAIL",
      message: isJson
        ? "Valid structured JSON payload received and parsed."
        : rawText.trim()
        ? "Non-JSON response format received (HTML / text / XML)."
        : "Empty response body returned by server.",
    });

    // Check 4: Required Fields
    const expectedFields = endpoint.expected_fields || [];
    let fieldsMatched = 0;
    if (isJson && parsedBody && typeof parsedBody === "object") {
      const keys = Object.keys(parsedBody as object);
      for (const field of expectedFields) {
        if (keys.includes(field) || JSON.stringify(parsedBody).includes(`"${field}"`)) {
          fieldsMatched++;
        }
      }
    }

    if (expectedFields.length === 0) {
      validationChecks.push({
        id: "required_fields",
        name: "Required Fields",
        status: isSuccess ? "PASS" : "PARTIAL",
        message: isSuccess
          ? "Standard API response received."
          : "No specific schema constraints defined for this endpoint.",
      });
    } else if (fieldsMatched === expectedFields.length) {
      validationChecks.push({
        id: "required_fields",
        name: "Required Fields",
        status: "PASS",
        message: `All ${expectedFields.length} expected fields (${expectedFields.join(", ")}) present in payload.`,
      });
    } else if (fieldsMatched > 0) {
      validationChecks.push({
        id: "required_fields",
        name: "Required Fields",
        status: "PARTIAL",
        message: `${fieldsMatched} of ${expectedFields.length} expected fields found in response.`,
      });
    } else {
      validationChecks.push({
        id: "required_fields",
        name: "Required Fields",
        status: isSuccess ? "PARTIAL" : "FAIL",
        message: `Expected fields (${expectedFields.join(", ")}) missing from response.`,
      });
    }

    // Check 5: Requirement Match
    const category = requirement.api_category.toLowerCase();
    const rawString = JSON.stringify(parsedBody || "").toLowerCase();
    const hasCategorySignal =
      rawString.includes(category) ||
      (category === "weather" && (rawString.includes("temp") || rawString.includes("weather") || rawString.includes("forecast"))) ||
      (category === "maps" && (rawString.includes("lat") || rawString.includes("lon") || rawString.includes("display_name") || rawString.includes("coordinates"))) ||
      (category === "geolocation" && (rawString.includes("country") || rawString.includes("city") || rawString.includes("lat"))) ||
      (category === "education" && (rawString.includes("docs") || rawString.includes("title") || rawString.includes("author"))) ||
      (category === "places" && (rawString.includes("places") || rawString.includes("name") || rawString.includes("location")));

    if (isSuccess && hasCategorySignal) {
      validationChecks.push({
        id: "requirement_match",
        name: "Requirement Match",
        status: "PASS",
        message: `Response payload directly provides data satisfying '${requirement.name}'.`,
      });
    } else if (isSuccess) {
      validationChecks.push({
        id: "requirement_match",
        name: "Requirement Match",
        status: "PARTIAL",
        message: `Response received, but domain data for '${requirement.name}' requires deeper parsing.`,
      });
    } else {
      validationChecks.push({
        id: "requirement_match",
        name: "Requirement Match",
        status: "FAIL",
        message: `Cannot satisfy requirement '${requirement.name}' due to request failure.`,
      });
    }

    // Determine Overall Validation Status
    let overallStatus: ValidationStatus = "FAILED";
    if (response.status === 401 || response.status === 403 || isAuthMissing) {
      overallStatus = "AUTHENTICATION REQUIRED";
    } else if (isSuccess) {
      const allPassed = validationChecks.every((c) => c.status === "PASS");
      overallStatus = allPassed ? "VALID" : "PARTIAL";
    } else {
      overallStatus = "FAILED";
    }

    return {
      status: overallStatus,
      http_status: response.status,
      status_text: response.statusText,
      response_time_ms: duration,
      headers: responseHeaders,
      response_body: parsedBody,
      raw_response: rawText,
      executed_at: new Date().toLocaleTimeString(),
      executed_url: fullUrl,
      executed_method: endpoint.method,
      executed_headers: headers,
      validation_checks: validationChecks,
    };
  } catch (err) {
    const duration = Math.round(performance.now() - startTime);
    const errorMessage = err instanceof Error ? err.message : String(err);
    const isCorsOrNetwork =
      errorMessage.toLowerCase().includes("fetch") ||
      errorMessage.toLowerCase().includes("network") ||
      errorMessage.toLowerCase().includes("aborted");

    const checks: ValidationCheck[] = [
      {
        id: "http_status",
        name: "HTTP Response",
        status: "FAIL",
        message: isCorsOrNetwork
          ? "Direct browser call was blocked by CORS policy or network connection failed."
          : `Execution failed: ${errorMessage}`,
      },
      {
        id: "authentication",
        name: "Authentication",
        status: isAuthMissing ? "FAIL" : "PARTIAL",
        message: isAuthMissing
          ? "Credentials required to execute API request."
          : "Authentication could not be verified due to network/CORS error.",
      },
      {
        id: "response_format",
        name: "Response Format",
        status: "FAIL",
        message: "No response body received from server.",
      },
      {
        id: "required_fields",
        name: "Required Fields",
        status: "FAIL",
        message: "Data structure unavailable.",
      },
      {
        id: "requirement_match",
        name: "Requirement Match",
        status: "FAIL",
        message: `Requirement '${requirement.name}' could not be validated.`,
      },
    ];

    return {
      status: isAuthMissing ? "AUTHENTICATION REQUIRED" : "FAILED",
      response_time_ms: duration,
      is_cors_or_network_error: isCorsOrNetwork,
      error_message: isCorsOrNetwork
        ? "CORS Restriction / Network Error: Direct browser call was blocked by CORS policy. In a full deployment, this third-party endpoint routes through the FastAPI backend server to bypass browser CORS."
        : errorMessage,
      executed_at: new Date().toLocaleTimeString(),
      executed_url: fullUrl,
      executed_method: endpoint.method,
      executed_headers: headers,
      validation_checks: checks,
    };
  }
}
