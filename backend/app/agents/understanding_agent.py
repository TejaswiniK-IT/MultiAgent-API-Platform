import os
import json
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=os.getenv("OPENROUTER_API_KEY")
)


def understand_api(api_details: dict):
    prompt = f"""
    You are an API understanding assistant.

    Analyze the following API information:

    {json.dumps(api_details, indent=2)}

    Return ONLY valid JSON.
    Do not use markdown.
    Do not use ```json.
    Do not add explanations outside the JSON.

    Use exactly this structure:

    {{
        "api_name": "string",
        "simple_description": "beginner-friendly explanation",
        "authentication": "string",
        "base_url": "string",
        "endpoints": [
            {{
                "path": "string",
                "method": "GET/POST/PUT/PATCH/DELETE",
                "name": "simple endpoint name",
                "description": "beginner-friendly explanation",
                "parameters": [
                    {{
                        "name": "string",
                        "type": "string",
                        "description": "string",
                        "required": true,
                        "location": "query/header/path"
                    }}
                ]
            }}
        ]
    }}

    Rules:

    1. Do not invent endpoints.
    2. Do not invent parameters.
    3. Preserve every parameter provided in the API information.
    4. Preserve the parameter name exactly.
    5. Preserve whether the parameter is required.
    6. Preserve where the parameter is located: query, header, or path.
    7. If a parameter description indicates an API key, license key,
    token, credential, or authentication value, identify it under
    the "authentication" field.
    8. If authentication is not specified, say "Not specified".
    9. Use only the information provided.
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

    print("\n--- MODEL RESPONSE ---")
    print(content)
    print("--- END RESPONSE ---\n")

    if not content:
        raise ValueError("The AI model returned an empty response.")

    # Remove markdown code fences if the model adds them
    content = content.strip()

    if content.startswith("```json"):
        content = content[7:]

    if content.startswith("```"):
        content = content[3:]

    if content.endswith("```"):
        content = content[:-3]

    content = content.strip()

    return json.loads(content)