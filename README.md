# 🤖 Multi-Agent API Integration and Validation Platform

An AI-powered platform that leverages a **multi-agent architecture** to automate API discovery, documentation analysis, integration, and response validation based on user requirements.

## 📌 Overview

This project uses **five specialized AI agents** coordinated through **LangGraph** to simplify the API integration process. Each agent performs a specific task, working together through a shared workflow to identify suitable APIs, understand their documentation, execute requests, and validate responses.

## ✨ Key Features

- 📝 **Requirement Analysis** – Analyzes user requirements and identifies the required API functionality.
- 🔍 **API Discovery** – Discovers relevant APIs using the APIs.guru repository.
- 📖 **Documentation Understanding** – Extracts endpoints, HTTP methods, parameters, and authentication details from OpenAPI specifications.
- ⚙️ **API Integration** – Automates API request preparation and execution.
- ✅ **Response Validation** – Validates API responses against expected requirements and schemas.

## 🔄 System Workflow & Technology Stack

The platform follows a sequential multi-agent workflow, with each agent using specific technologies to perform its task.

```mermaid
flowchart TD
    A(["👤 User Input<br/>API Requirements"])

    subgraph AI["🤖 Multi-Agent Workflow — LangGraph"]
        B["📝 Requirement Agent<br/>Analyze Requirements"]
        C["🔍 Discovery Agent<br/>Find Relevant APIs"]
        D["📖 Understanding Agent<br/>Parse OpenAPI Specifications"]
        E["⚙️ Integration Agent<br/>Prepare & Execute API Requests"]
        F["✅ Validation Agent<br/>Validate API Responses"]

        B --> C --> D --> E --> F
    end

    G(["📊 Validated API Results"])

    A --> B
    F --> G

    H["🐍 Python + FastAPI<br/>Backend"]
    I["✨ Google Gemini API<br/>AI Processing"]
    J["🌐 APIs.guru<br/>API Discovery"]
    K["📄 OpenAPI / Swagger<br/>API Documentation"]
    L["⚡ HTTPX<br/>API Execution"]
    M["✔️ JSON Schema<br/>Response Validation"]

    H -.-> B
    I -.-> B
    J -.-> C
    K -.-> D
    L -.-> E
    M -.-> F

    style A fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style G fill:#dcfce7,stroke:#16a34a,color:#14532d
    style AI fill:#f3e8ff,stroke:#9333ea,color:#581c87
```

## 🛠️ Technology Stack

| Component | Technologies |
|---|---|
| AI Orchestration | LangGraph |
| Backend | Python, FastAPI |
| AI Model | Google Gemini API |
| API Discovery | APIs.guru |
| API Execution | HTTPX |
| API Documentation | OpenAPI / Swagger |
| Response Validation | JSON Schema |

## 🚧 Project Status

**Work in Progress** – The platform is currently under development, with ongoing improvements to API discovery, integration, and response validation.

## 👩‍💻 Developed By

**Tejaswini K**  
**Siva Sruthy VGP**
