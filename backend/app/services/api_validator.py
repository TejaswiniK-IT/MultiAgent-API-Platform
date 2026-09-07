def validate_response(
    status_code: int,
    response_body,
    is_json: bool
):
    http_response = 200 <= status_code < 300

    response_format = is_json

    required_fields = (
        isinstance(response_body, dict)
        or isinstance(response_body, list)
    )

    requirement_match = http_response

    return {
        "http_response": http_response,
        "response_format": response_format,
        "required_fields": required_fields,
        "requirement_match": requirement_match
    }