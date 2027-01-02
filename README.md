# ⚡ AI Orchestrator
### One Platform. Multiple AI Providers. Intelligent Orchestration.

AI Orchestrator is a multi-provider AI orchestration platform designed to bring different AI services together through a unified interface.

Instead of managing multiple AI provider integrations separately, the platform provides a centralized control center to interact with AI models, manage providers, monitor usage, and build a foundation for intelligent model routing and automatic fallback.

🌐 **Live Application:** https://ai-orchestrator-eosin.vercel.app/

⚙️ **Backend API:** https://ai-orchestrator-1r2r.onrender.com/

📚 **API Documentation:** https://ai-orchestrator-1r2r.onrender.com/docs

---

## 🚀 Key Features

- **Multi-Provider Integration:** Connect and manage multiple AI providers through one platform.
- **Unified AI Playground:** Send prompts to different AI providers from a centralized interface.
- **Intelligent Orchestration:** A foundation for managing AI requests across different providers.
- **Automatic Fallback:** Support for fallback mechanisms when a primary provider fails.
- **Provider Management:** View registered providers and their default models.
- **Usage Analytics:** Track AI requests, token consumption, and response performance.
- **Centralized Dashboard:** Monitor providers, backend connectivity, and usage statistics.
- **REST API:** FastAPI-powered backend for communication between the frontend and AI services.

## 🤖 Supported AI Providers

| Provider | Integration |
|---|---|
| Groq | High-speed AI inference |
| Google Gemini | Gemini AI models |
| Mistral | Mistral AI models |
| OpenRouter | Access to models through OpenRouter |

The platform is designed to make adding and managing multiple AI providers easier through a centralized architecture.

## 🏗️ System Architecture

The application follows a frontend-backend architecture.

```text
                 USER
                  |
                  v
          React + Vite Frontend
                  |
                  v
           FastAPI Backend
                  |
                  v
          AI Orchestration Layer
                  |
        +---------+---------+
        |         |         |
       Groq     Gemini    Mistral
        |         |         |
        +---------+---------+
                  |
              OpenRouter
                  |
                  v
           AI Model Response
                  |
                  v
          Usage & Analytics
                  |
                  v
          Dashboard Display
```

### Architecture Components

**1. Frontend**
- Built with React and Vite.
- Provides the dashboard and AI Playground.
- Communicates with the backend through REST API requests.

**2. Backend**
- Built using Python and FastAPI.
- Handles API requests and provider integration.
- Manages provider registration and orchestration logic.
- Provides analytics and health-check endpoints.

**3. AI Provider Layer**
- Integrates Groq, Gemini, Mistral and OpenRouter.
- Allows interaction with different AI models through the platform.

**4. Analytics Layer**
- Records AI request information.
- Tracks token usage and response performance.
- Provides usage data to the dashboard.

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Frontend | React.js |
| Frontend Tooling | Vite |
| Backend | Python |
| API Framework | FastAPI |
| API Communication | REST |
| AI Providers | Groq, Gemini, Mistral, OpenRouter |
| Database | SQLite |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Version Control | Git & GitHub |

## 📊 Dashboard

The dashboard provides a centralized view of the platform, including:

- Total AI requests
- Tokens consumed
- Registered AI providers
- Average response latency
- Provider registration status
- Usage analytics
- Backend integration status

## 🔌 API Endpoints

The backend exposes the following API endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Application information |
| GET | `/health` | Backend health check |
| GET | `/api/v1/info` | Platform information |
| GET | `/api/v1/providers` | List registered providers |
| GET | `/api/v1/providers/metadata` | Provider metadata |
| POST | `/api/v1/chat` | Send an AI chat request |
| GET | `/api/v1/analytics/summary` | Usage analytics |
| GET | `/api/v1/analytics/providers/performance` | Provider performance analytics |

Full interactive API documentation is available through FastAPI Swagger:

https://ai-orchestrator-1r2r.onrender.com/docs

## 💻 Running Locally

### Prerequisites

- Python 3.11+
- Node.js and npm
- Git
- API credentials for the providers you want to use

### 1. Clone the Repository

```bash
git clone https://github.com/saishinde1957/AI-Orchestrator.git
```

```bash
cd AI-Orchestrator
```

### 2. Backend Setup

Create and activate a virtual environment.

**Windows:**

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure your environment variables in a `.env` file using the variable names expected by the backend configuration.

Do not commit API keys or `.env` files to GitHub.

Start the backend:

```bash
uvicorn backend.main:app --reload
```

Backend runs at:

`http://localhost:8000`

Swagger documentation:

`http://localhost:8000/docs`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:8000
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## ☁️ Deployment

The project is deployed using two hosting platforms:

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |

The frontend communicates with the deployed FastAPI backend through the configured API base URL.

- [Open Live Dashboard](https://ai-orchestrator-eosin.vercel.app/)
- [Open Backend](https://ai-orchestrator-1r2r.onrender.com/)
- [Explore API Documentation](https://ai-orchestrator-1r2r.onrender.com/docs)

**Note:** The backend uses Render's free hosting tier, which may sleep after periods of inactivity. Initial requests can take longer while the service wakes up.

## 🎯 Project Objectives

AI Orchestrator explores how multiple AI services can work together through a unified orchestration system.

The main objectives are:

- Simplify interaction with multiple AI providers.
- Build a centralized AI management interface.
- Explore intelligent provider selection and fallback strategies.
- Monitor AI usage and performance.
- Develop a scalable foundation for more advanced AI orchestration capabilities.

## 🔮 Future Improvements

- Advanced intelligent model selection.
- More AI provider integrations.
- Dynamic routing based on latency, availability and usage.
- Improved fallback and retry mechanisms.
- Detailed cost and token analytics.
- User authentication and individual workspaces.
- Provider health monitoring.
- Task-specific AI agents.
- Advanced orchestration strategies.

## 👨‍💻 Developer

**Sai Shinde**

Computer Engineering Student | AI & Backend Development Enthusiast

- GitHub: [@saishinde1957](https://github.com/saishinde1957)
- LinkedIn: [Sai Shinde](https://linkedin.com/in/sai-shinde-653801428)

---

### ⭐ Support

If you find this project interesting, consider giving the repository a star!

**AI Orchestrator — Bringing Multiple AI Providers Together Under One Platform.**
