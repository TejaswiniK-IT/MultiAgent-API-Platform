import os
import json

from dotenv import load_dotenv
from openai import OpenAI

from app.models.schemas import ProjectAnalysis

load_dotenv()

client=OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=os.getenv("OPENROUTER_API_KEY")
)



def analyze_project_requirements(project_title:str):

    if not isinstance(project_title,str):
        raise TypeError("project_title must be a string")

    if not project_title.strip():
        raise ValueError("project_title cannot be empty")

    response = client.chat.completions.create(
        model="openrouter/free",
        response_format={"type": "json_object"},
        messages=[
            {
                "role": "system",
                "content": """
You are a software requirements analysis agent.

Analyze a software project title and identify the external API requirements
needed by the project.

Return ONLY valid JSON with exactly this structure:

{
  "project_title": "string",
  "project_summary": "string",
  "requirements": [
    {
      "name": "string",
      "description": "string",
      "api_category": "string"
    }
  ]
}

Do not return Markdown.
Do not return explanations outside the JSON.
"""
            },
            {
                "role": "user",
                "content": f"Project title: {project_title}"
            }
        ]
    )

    result = json.loads(response.choices[0].message.content)

    return ProjectAnalysis.model_validate(result)