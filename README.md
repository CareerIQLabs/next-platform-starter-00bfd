# AI-Native Conversational IDE for Camunda 8

## Windows (No Docker) Quick Start

### Prerequisites
- Node.js 22+
- npm 10+
- PowerShell 7+ (recommended)

### Setup
1. Copy env file:
   - `copy .env.example .env`
2. Install dependencies:
   - `npm install`

### Run services (without Docker)
- Start API:
  - `npm run dev:api`
- Start Web:
  - `npm run dev:web`

Or use helper script:
- `npm run dev:windows`

Endpoints:
- Web: `http://localhost:4100`
- API: `http://localhost:4101`

### Optional LiteLLM on Windows
If you want provider gateway locally:
- `python -m pip install litellm`
- `litellm --config litellm.config.yaml --port 4000`

### Notes
- This mode runs fully without Docker.
- `.env.example` contains provider keys and runtime vars.


## LLM Runtime Default
- Primary model runtime is configured for **Gemini 2.5 Flash** via LiteLLM.
- Set `PRIMARY_LLM_MODEL` / `PRIMARY_LLM_PROVIDER` in `.env` for overrides.
