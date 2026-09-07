import os
import json


from dotenv import load_dotenv
from openai import OpenAI


from app.services.api_search import search_apis
from app.models.schemas import APIRecommendation,DiscoveryResult

load_dotenv()

client=OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=os.getenv("OPENROUTER_API_KEY")
)

def discover_apis(project_title: str, api_category: str):

    candidates = search_apis(api_category, 5)

    if not candidates:
        return DiscoveryResult(
            project_title=project_title,
            recommendations=[]
        )

    candidate_text = "\n\n".join(
        [
            f"""
CANDIDATE {i + 1}
Name: {candidate.get("name", "Unknown")}
Provider: {candidate.get("provider", "Unknown")}
Description: {candidate.get("description", "Unknown")}
API URL: {candidate.get("api_url", "Unknown")}
"""
            for i, candidate in enumerate(candidates)
        ]
    )

    prompt = f"""
You are an API recommendation assistant.

Project:
{project_title}

Required API category:
{api_category}

The following APIs were found by our API search service.

IMPORTANT:
These candidate details come from the API search service.
Do NOT create new APIs.
Do NOT modify API names.
Do NOT modify API URLs.
Do NOT invent URLs.

Candidates:

{candidate_text}

Evaluate these candidates and return ONLY valid JSON.

Return exactly this structure:

{{
    "recommendations": [
        {{
            "candidate_index": 1,
            "relevance_score": 90,
            "authentication": "Unknown",
            "protocol": "REST",
            "documentation_available": false,
            "integration_complexity": "Easy"
        }}
    ]
}}

Rules:

1. candidate_index must refer to one of the candidates above.
2. relevance_score must be between 0 and 100.
3. Do not create additional candidates.
4. Do not return name, provider, description or api_url.
5. Use "Unknown" when technical information cannot be determined.
6. Return ONLY JSON.
"""

    response = client.chat.completions.create(
        model="openrouter/free",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    content = response.choices[0].message.content

    print("\n--- M2 MODEL RESPONSE ---")
    print(content)
    print("--- END M2 RESPONSE ---\n")

    if not content:
        raise ValueError(
            "M2 AI model returned an empty response."
        )

    content = content.strip()

    if content.startswith("```json"):
        content = content[7:]

    if content.startswith("```"):
        content = content[3:]

    if content.endswith("```"):
        content = content[:-3]

    content = content.strip()

    result = json.loads(content)

    recommendations = []

    for item in result.get("recommendations", []):

        index = item.get("candidate_index")

        if not isinstance(index, int):
            continue

        if index < 1 or index > len(candidates):
            continue

        candidate = candidates[index - 1]

        recommendations.append(
            APIRecommendation(
                name=candidate.get("name", "Unknown"),
                provider=candidate.get("provider", "Unknown"),
                description=candidate.get("description", "Unknown"),
                api_category=api_category,
                api_url=candidate.get("api_url", "Unknown"),
                relevance_score=item.get("relevance_score", 0),
                authentication=item.get("authentication", "Unknown"),
                protocol=item.get("protocol", "REST"),
                documentation_available=item.get(
                    "documentation_available",
                    False
                ),
                integration_complexity=item.get(
                    "integration_complexity",
                    "Unknown"
                )
            )
        )

    return DiscoveryResult(
        project_title=project_title,
        recommendations=recommendations
    )