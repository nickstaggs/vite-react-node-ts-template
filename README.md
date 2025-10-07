# Vite React Node TypeScript Monorepo Template

## Summary
This repo encapsulates a full stack, TypeScript based web application monorepo starter template that is simple and lightweight, but includes a number of sensible defaults that make it easy to take into production. The frontend is in React and the backend is in node/express. Vite/Vitest is used to run, test and package both frontend and backend projects. 

## Motivations

### Single Language
A single language helps simplify the tooling needed for the projects as well as reduces the mental overhead for switching between projects because only one language's syntax needs to be remembered.

### HMR
Both projects have hot module reload(HMR) to allow for fast, iterative development without the need for full builds.

### Take home assignments/Use your own environment interviews
With the rise of take-home assignments and 'use your own environment' interviews having a good starting place is quite nice and this template includes sample tests for both projects as well as a sample route so you dont have to try to figure out those mid interview.

### Monorepo
Uses NPM workspaces to manage the monorepo. Monorepos allow for simpler code reuse.

## Project Structure

```
vite-react-node-ts-template/
├── packages/
│ ├── backend/ # Express + TypeScript backend
│ └── frontend/ # React + TypeScript frontend 
├── package.json # Root workspace config
├── LICENSE
└── README.md
```

This template uses an npm workspaces–based monorepo. Both the frontend and backend live under the `packages` directory:

- `packages/backend` contains the Node/Express server.  
- `packages/frontend` contains the React app with Vite.  

## How to Run

To get this application up and running, follow these steps (all commands to be made from project root unless otherwise specified):

### Prerequisites

*   Node.js (v18 or higher recommended)
*   npm (Node Package Manager)

### Setup

1.  **Clone the repository**:
    ```bash
    git clone <repository_url>
    cd vite-react-node-ts-template
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```

### Running the Application

1.  **Start the Backend Server**:
    ```bash
    npm run dev -w backend
    ```
    The API will be running at `http://localhost:8081`.

2.  **Start the Frontend Development Server**:
    In a new terminal, start the frontend:
    ```bash
    npm run dev -w frontend
    ```
    The frontend application will be available at `http://localhost:5173`.

### Building the application

1.  **Building the Backend**:
    ```bash
    npm run build -w backend
    ```

2.  **Building the Frontend**:
    ```bash
    npm run build -w frontend
    ```

### Testing the application

1.  **Testing the Backend project**:
    ```bash
    npm run test -w backend
    ```

2.  **Testing the Frontend project**:
    ```bash
    npm run test -w frontend
    ```

## Sensible Defaults (Production-Adjacent)

The backend ships with practical defaults so you can get close to production quickly:

- **Security headers** via `helmet`
- **CORS** with env-configurable allowlist (`CORS_ORIGIN`), `credentials: true`
- **Compression** (`compression`) for smaller payloads
- **Body limits** (`express.json({ limit: REQUEST_LIMIT || "1mb" })`)
- **Rate limiting** (`express-rate-limit`) — 100 req/min by default
- **Structured logging** (`winston`) with JSON console transport
- **Health check** at `GET /api/health` (returns `{ status: "ok", uptime }`)
- **12-factor config** via environment variables (`dotenv`)

A few things are **intentionally not included**, so you can choose what fits your stack:
- **Auth** (JWT, session, passkeys/WebAuthn, OAuth) — add your preferred solution
- **Database** (Prisma/Drizzle/TypeORM, Postgres/MySQL/SQLite) — bring your own schema & migrations

---

## Environment Variables

The backend can be configured through the following environment variables:

| Variable         | Default     | Description |
|------------------|-------------|-------------|
| `PORT`           | `8081`      | Port the backend server listens on (used in production mode). |
| `NODE_ENV`       | `development` | Environment (`development`, `production`, `test`). |
| `REQUEST_LIMIT`  | `1mb`       | Max request body size for JSON payloads. |
| `CORS_ORIGIN`    | `http://localhost:5173,http://localhost:8081` | Comma-separated list of allowed origins for CORS. |

---

## License
MIT — see [LICENSE](./LICENSE) for details.