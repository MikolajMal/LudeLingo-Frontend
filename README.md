# 🌍 LudeLingo Frontend

<p>
  <img src="https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white" alt="Angular" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Nginx-009639?style=for-the-badge&logo=nginx&logoColor=white" alt="Nginx" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
</p>
<p>
  <a href="https://github.com/MikolajMal/LudeLingo-Frontend/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/MikolajMal/LudeLingo-Frontend/ci.yml?branch=main&label=build" alt="CI status" /></a>
</p>

## 📖 About

LudeLingo is a language-learning application. This repository contains its **frontend**: an Angular single-page app that fetches vocabulary quizzes from the [LudeLingo API](https://github.com/MikolajMal/LudeLingo) (ASP.NET Core) and guides the user through them.

The project is in an early stage. The quiz flow is complete end to end, and more learning features are planned.

## ✨ Features

- 🏁 **Start screen**: a clean landing page with a single entry point into the quiz
- 🧠 **Vocabulary quiz**: 10 questions presented one at a time, each with 4 answer options
- 📊 **Result summary**: the final score is shown after the last question
- 🔁 **Retry**: start a new quiz straight from the result screen
- ⚡ **Reactive data loading**: quizzes are fetched from the API with Angular signals and `httpResource`
- 🐳 **Production-ready Docker image**: multi-stage build served by Nginx, which also proxies API calls

## 💻 Tech Stack

- **Angular 21**: single-page application
- **TypeScript**
- **Angular signals and `httpResource`**: reactive data fetching from the API
- **Nginx**: serves the production build in Docker and proxies `/api` to the backend
- **Docker**: multi-stage build (Node for building, Nginx for serving)

## 🚀 Getting Started

### Run the whole application (recommended)

The quickest way to try LudeLingo is the Docker Compose setup in the [LudeLingo](https://github.com/MikolajMal/LudeLingo) repository. It builds the frontend, the API and the database and starts them with one command, so nothing else needs to be installed.


The frontend needs the LudeLingo backend to load quizzes. The backend is expected on `http://localhost:5175`, the port used by its [Docker Compose setup](https://github.com/MikolajMal/LudeLingo#readme).

### Run locally (development)

**Prerequisites:** [Node.js](https://nodejs.org/) 22 and npm, and the backend running on `http://localhost:5175`.

```bash
npm install
npm start
```

Open <http://localhost:4200>. The dev server forwards every request to `/api` to the backend (see `proxy.config.json`), so no CORS configuration is needed.

### Production build

```bash
npm run build
```

The output is created in `dist/LudeLingo-Frontend/browser`.

### Run with Docker

```bash
docker build -t ludelingo-frontend .
```

The image serves the built app with Nginx on port 80. The Nginx configuration (`nginx.conf`) forwards requests to `/api/` to a host named `api` on port 8080, so the container must run in the same Docker network as the backend container, whose Compose service is called `api`. Any other path falls back to `index.html`, so Angular handles routing.

## 🗂️ Project Structure

```
├── src/                 # Angular application source
├── proxy.config.json    # Dev server proxy: /api -> backend
├── nginx.conf           # Nginx config used in the Docker image
├── Dockerfile           # Multi-stage build: Node -> Nginx
└── .dockerignore
```

## 🔗 Related Repositories

- **Run everything with Docker Compose:** [MikolajMal/LudeLingo](https://github.com/MikolajMal/LudeLingo)
- **Backend (ASP.NET Core Web API):** [MikolajMal/LudeLingo-Api](https://github.com/MikolajMal/LudeLingo-Api)
