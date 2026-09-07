import httpx


APIS_GURU_URL = "https://api.apis.guru/v2/list.json"


def search_apis(category: str, limit: int = 5):

    response = httpx.get(
        APIS_GURU_URL,
        timeout=30
    )

    response.raise_for_status()

    data = response.json()

    category = category.lower()

    candidates = []

    for api_key, api_data in data.items():

        # Example api_key:
        # visualcrossing.com:weather

        versions = api_data.get("versions", {})

        if not versions:
            continue

        preferred_version = api_data.get("preferred")

        if preferred_version in versions:
            version_data = versions[preferred_version]
        else:
            version_data = next(iter(versions.values()))

        info = version_data.get("info", {})

        name = info.get("title", "")
        description = info.get("description", "")

        swagger_url = version_data.get("swaggerUrl", "")

        provider = api_key.split(":")[0]

        searchable_text = (
            f"{api_key} "
            f"{name} "
            f"{description}"
        ).lower()

        if category in searchable_text:

            candidates.append({
                "name": name,
                "provider": provider,
                "description": description,
                "api_url": swagger_url
            })

        if len(candidates) >= limit:
            break

    return candidates