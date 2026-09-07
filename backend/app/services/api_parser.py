import httpx
import yaml


def fetch_api_spec(api_url: str):
    response = httpx.get(api_url, timeout=30)
    response.raise_for_status()

    content_type = response.headers.get("content-type", "")

    if "yaml" in content_type or api_url.endswith((".yaml", ".yml")):
        return yaml.safe_load(response.text)

    return response.json()


def extract_api_details(spec: dict):
    info = spec.get("info", {})

    # Extract authentication/security information
    security_schemes = (
        spec.get("components", {})
        .get("securitySchemes", {})
    )

    authentication = "Not specified"

    if security_schemes:
        auth_names = []

        for name, scheme in security_schemes.items():
            scheme_type = scheme.get("type", "")
            auth_name = scheme.get("name", "")

            if scheme_type == "apiKey":
                location = scheme.get("in", "header")
                auth_names.append(
                    f"API key ({auth_name}, {location})"
                )

            elif scheme_type == "http":
                http_scheme = scheme.get("scheme", "")
                auth_names.append(
                    f"HTTP {http_scheme}"
                )

            elif scheme_type == "oauth2":
                auth_names.append("OAuth 2.0")

            else:
                auth_names.append(scheme_type or name)

        authentication = ", ".join(auth_names)

    endpoints = []

    for path, methods in spec.get("paths", {}).items():

        for method, details in methods.items():

            if method.lower() not in [
                "get",
                "post",
                "put",
                "patch",
                "delete"
            ]:
                continue

            parameters = []

            # Parameters declared directly on the endpoint
            for parameter in details.get("parameters", []):
                parameters.append({
                    "name": parameter.get("name", ""),
                    "type": parameter.get("schema", {}).get(
                        "type", "string"
                    ),
                    "description": parameter.get(
                        "description", ""
                    ),
                    "required": parameter.get(
                        "required", False
                    ),
                    "location": parameter.get(
                        "in", "query"
                    )
                })

            endpoints.append({
                "path": path,
                "method": method.upper(),
                "summary": details.get("summary", ""),
                "description": details.get("description", ""),
                "parameters": parameters
            })

    # Server/base URL
    servers = spec.get("servers", [])

    base_url = ""

    if servers:
        base_url = servers[0].get("url", "")

    return {
        "title": info.get("title", "Unknown API"),
        "version": info.get("version", ""),
        "description": info.get("description", ""),
        "base_url": base_url,
        "authentication": authentication,
        "security_schemes": security_schemes,
        "endpoints": endpoints
    }