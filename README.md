# Mission 4 - AI Insurance Consultant

This project is an AI Insurance Consultation chatbot .
The user chooses to opt in and answers questions from the AI which then gets followed by a recommendation on what type of vehicle insurance the user should get and why.

## Demo

A live demo will be done in a presentation for the class, and more info will be submitted with a word document.

## Features

- Start an Insurance consultation after opt in.
- Submit answers and receive the next question.
- Enforce specific info to be obtained before completion.
- Return final feedback with suggestions to which insurance would be best for user.
- Reset and restart consultation from the UI.
- Light and Dark mode toggle
- Health endpoint for quick backend status checks.

## Tech Stack

- Frontend: React 19, Vite, CSS
- Backend: Node.js, Express, CORS, dotenv
- AI SDK: @anthropic-ai/sdk
- Testing (backend): Jest, Supertest

## Repository Structure

- frontend: React client app
- backend: Express API + Anthropic integration
- MISSION.md: mission brief
- Dockerfile: to dockerise the backend
- Dockerfile.frontend: to dockerise the frontend

## Prerequisites

- Node.js
- npm
- Anthropic claude API key

## Setup

1. Clone this repository.
2. Install backend dependencies:

```bash
cd backend
npm install
```

3. Create backend/.env:

```env
PORT=3000
FRONTEND_ORIGIN=http://localhost:5173
ANTHROPIC_API_KEY=your_anthropic_api_key
CLAUDE_MODEL=claude-sonnet-4-5
```

4. Install frontend dependencies:

```bash
cd ../frontend
npm install
```

5. Create frontend/.env

```env
VITE_API_BASE_URL=http://localhost:3000
```

## Run Locally

Start backend:

```bash
cd backend
npm run dev
```

Start frontend in a second terminal:

```bash
cd frontend
npm run dev
```

App URL: http://localhost:5173
Backend URL: http://localhost:3000

## Backend API

### GET /api/health

Returns API status and configured model.

### POST /api/consultation/start

Start a consultation session.

**Request body:**

```json
{ "optIn": "yes" }
```

### POST /api/consultation/respond

Send user answers and receive the next consultant response.

**Request body:**

```json
{
  "optIn": "yes",
  "allMessages": [
    { "role": "consultant", "content": "..." },
    { "role": "user", "content": "..." }
  ],
  "answeredQuestionCount": 1
}
```

## Scripts

Backend (backend):

- npm run dev: start backend with watch mode
- npm run start: start backend once
- npm run test: run Jest tests
- npm run test:watch: run tests in watch mode

Frontend (frontend):

- npm run dev: start Vite dev server
- npm run build: create production build
- npm run preview: preview production build
- npm run lint: run ESLint

## Notes

- Keep .env files out of version control.
