from fastapi import APIRouter, HTTPException

from app.models.schemas import (
    UnderstandAPIRequest,
    APIUnderstanding,
    APIExecuteRequest,
    APIExecuteResponse
)

from app.services.api_parser import (
    fetch_api_spec,
    extract_api_details
)

from app.agents.understanding_agent import understand_api
from app.services.api_executor import execute_api
from app.services.api_validator import validate_response


router = APIRouter(
    prefix="/m3",
    tags=["M3 - API Understanding & Integration"]
)


@router.post("/understand-api", response_model=APIUnderstanding)
def understand_api_route(request: UnderstandAPIRequest):

    try:
        spec = fetch_api_spec(request.api_url)
        details = extract_api_details(spec)
        result = understand_api(details)

        return result

    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Unable to understand API: {str(e)}"
        )


@router.post("/execute-api", response_model=APIExecuteResponse)
def execute_api_route(request: APIExecuteRequest):

    try:
        result = execute_api(
            base_url=request.base_url,
            path=request.path,
            method=request.method,
            parameters=request.parameters,
            headers=request.headers,
            body=request.body
        )

        validation = validate_response(
            status_code=result["status_code"],
            response_body=result["response_body"],
            is_json=result["is_json"]
        )

        return {
            "status_code": result["status_code"],
            "response_time_ms": result["response_time_ms"],
            "success": result["success"],
            "response_body": result["response_body"],
            "validation": validation
        }

    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"API execution failed: {str(e)}"
        )