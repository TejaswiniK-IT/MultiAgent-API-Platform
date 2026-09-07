from typing import List
from pydantic import BaseModel, Field
from typing import Any, Optional



class ProjectInput(BaseModel):
    project_title:str

class Requirement(BaseModel):
    name:str
    description:str
    api_category:str

class ProjectAnalysis(BaseModel):
    project_title:str
    project_summary:str
    requirements:List[Requirement]

class APIRecommendation(BaseModel):
    name:str
    provider:str
    description:str
    api_category:str
    api_url:str

    relevance_score: int = Field(default=0, ge=0, le=100)
    authentication: str = "Unknown"
    protocol: str = "REST"
    documentation_available: bool = False
    integration_complexity: str = "Unknown"

class DiscoveryResult(BaseModel):
    project_title:str
    recommendations:List[APIRecommendation]


class UnderstandAPIRequest(BaseModel):
    api_url: str


class APIEndpoint(BaseModel):
    path: str
    method: str
    name: str
    description: str
    parameters: list[Any] = []


class APIUnderstanding(BaseModel):
    api_name: str
    simple_description: str
    authentication: str
    base_url: str
    endpoints: list[APIEndpoint]


class APIExecuteRequest(BaseModel):
    base_url: str
    path: str
    method: str = "GET"
    parameters: dict[str, Any] = {}
    headers: dict[str, str] = {}
    body: Optional[dict[str, Any]] = None


class ValidationResult(BaseModel):
    http_response: bool
    response_format: bool
    required_fields: bool
    requirement_match: bool


class APIExecuteResponse(BaseModel):
    status_code: int
    response_time_ms: float
    success: bool
    response_body: Any
    validation: ValidationResult