# property-manager-api

GraphQL API for managing properties with MongoDB persistence and WeatherStack integration for US property weather data.

**Tech stack:** Node.js, TypeScript, Express, GraphQL (graphql-yoga), Mongoose, tsyringe (DI), Winston.

---

## Prerequisites

- **Node.js** 20+
- **MongoDB** (local or remote)
- **WeatherStack API key** ([weatherstack.com](https://weatherstack.com)) — required in production

---

## Running

Install dependencies:

```bash
npm ci
```

**Development** (with ts-node):

```bash
npm run dev
```

**Production** (compile then run):

```bash
npm run prod
```

By default the server listens on port **3000**. The GraphQL endpoint is **http://localhost:3000/graphql**. In dev, graphql-yoga serves a built-in GraphQL Playground at that URL so you can run queries and mutations in the browser.

---

## Environment variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | HTTP port | `3000` |
| `WEATHERSTACK_API_ACCESS_KEY` | WeatherStack API key | `abc123` (dev only; **required in production**) |
| `MONGO_HOSTNAME` | MongoDB host | `localhost` |
| `MONGO_PORT` | MongoDB port | `27017` |
| `MONGO_DBNAME` | MongoDB database name | `propertydb` |
| `NODE_ENV` | `production` enforces required API key | — |

Example `.env` (do not commit secrets):

```bash
PORT=3000
WEATHERSTACK_API_ACCESS_KEY=your-access-key
MONGO_HOSTNAME=localhost
MONGO_PORT=27017
MONGO_DBNAME=propertydb
```

---

## Testing the API

**Health check** (no DB/GraphQL):

```bash
curl http://localhost:3000/health
```

**GraphQL** — example query (list properties):

```bash
curl -X POST http://localhost:3000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"query { getProperties(page: 1, limit: 10) { total page pages properties { id city street state zipCode } } }"}'
```

Example mutation (create property; requires valid US state and zip, and WeatherStack key):

```bash
curl -X POST http://localhost:3000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"mutation { createProperty(city: \"New York\", street: \"5th Ave\", state: \"NY\", zipCode: 10002) { id city } }"}'
```

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (ts-node) |
| `npm run prod` | Build and start production server |
| `npm test` | Run unit tests |
| `npm run test:coverage` | Run tests with coverage |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint with auto-fix |
