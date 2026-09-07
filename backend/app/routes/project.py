from fastapi import APIRouter
from app.models.schemas import ProjectInput,ProjectAnalysis
from app.agents.requirement_agent import analyze_project_requirements
from app.agents.discovery_agent import discover_apis


router=APIRouter()

@router.post("/analyze-project",response_model=ProjectAnalysis)
def analyze_project(project:ProjectInput):
    result=analyze_project_requirements(project.project_title)
    return result
    # return {
    #     "project_title":project.project_title,
    #     "project_summary":"A travel planning system",
    #     "requirements":[]
    # }

@router.post("/discover-apis")
def discover_api_endpoint(project_title: str, api_category: str):
    return discover_apis(project_title, api_category)