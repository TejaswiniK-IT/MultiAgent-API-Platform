import time
import httpx


def execute_api(
    base_url: str,
    path: str,
    method: str = "GET",
    parameters: dict = None,
    headers: dict = None,
    body: dict = None
):
    parameters = parameters or {}
    headers = headers or {}

    url = base_url.rstrip("/") + "/" + path.lstrip("/")

    # Replace path parameters such as /users/{id}
    for name, value in parameters.items():
        placeholder = "{" + name + "}"

        if placeholder in url:
            url = url.replace(placeholder, str(value))

    # Query parameters are sent through params.
    # Header parameters should be placed in headers.
    query_parameters = {}

    for name, value in parameters.items():

        if "{" + name + "}" in path:
            continue

        query_parameters[name] = value

    start_time = time.perf_counter()

    response = httpx.request(
        method=method.upper(),
        url=url,
        params=query_parameters,
        headers=headers,
        json=body,
        timeout=30
    )

    response_time_ms = round(
        (time.perf_counter() - start_time) * 1000,
        2
    )

    try:
        response_body = response.json()
        is_json = True
    except Exception:
        response_body = response.text
        is_json = False

    return {
        "status_code": response.status_code,
        "response_time_ms": response_time_ms,
        "success": 200 <= response.status_code < 300,
        "response_body": response_body,
        "is_json": is_json
    }