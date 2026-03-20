# BuyerForesight - Backend Engineer Assessment

A RESTful User Management API built with Node.js and Express.

## Tech Stack

- Node.js
- Express
- In-memory data store

## Project Structure

```
src/
  app.js
  server.js
  controllers/
  data/
  middlewares/
  routes/
  services/
  utils/
```

## Setup and Run

### 1. Install dependencies

```bash
npm install
```

### 2. Start the API

```bash
npm start
```

Server runs on:

```text
http://localhost:3000
```

## API Endpoints

### GET /users

List users with optional filters:

- `?search=<keyword>`: matches name or email (case-insensitive)
- `?sort=name&order=asc|desc`

Example:

```text
GET /users?search=avery&sort=name&order=asc
```

### GET /users/:id

Get user details by id.

### POST /users

Create user.

Sample body:

```json
{
  "name": "Liam Brooks",
  "email": "liam.brooks@example.com",
  "age": 29
}
```

### PUT /users/:id

Update an existing user (full payload expected).

Sample body:

```json
{
  "name": "Liam Brooks",
  "email": "liam.brooks.updated@example.com",
  "age": 30
}
```

### DELETE /users/:id

Delete a user by id.

## Assumptions and Notes

- Data is stored in-memory and resets when the server restarts.
- IDs are generated sequentially as strings.
- Validation is implemented manually without external validation libraries.
- `PUT /users/:id` expects all required fields (`name`, `email`, `age`).
- Email must be unique across users.

## Assessment Questions

### How did you structure your API?

I used a layered structure to keep responsibilities clear:

- `routes`: maps HTTP endpoints to handlers
- `controllers`: handles request/response flow
- `services`: contains business logic and validation coordination
- `data`: encapsulates data access for the in-memory store
- `middlewares`: centralized error and not-found handlers
- `utils`: shared utilities like custom errors and validators

This keeps the code maintainable and makes it easier to scale or swap the persistence layer later.

### How did you handle validation?

Validation is centralized in `src/utils/validators.js` and enforced in the service layer.

- `POST /users`: validates required fields, email format, and positive integer age
- `PUT /users/:id`: uses full-payload validation
- Email uniqueness is checked before create/update

Invalid inputs return `400`, and uniqueness conflicts return `409`.

### How did you manage errors?

I used a custom `AppError` class and centralized middleware:

- Service layer throws operational errors (`404`, `400`, `409`)
- `notFoundHandler` catches unknown routes
- `errorHandler` returns a consistent JSON error shape

Response format:

```json
{
  "success": false,
  "error": {
    "message": "...",
    "statusCode": 400
  }
}
```

### How would you scale this API?

To scale this API in production, I would:

- Replace in-memory storage with PostgreSQL (or another persistent DB)
- Add a repository/ORM layer for data abstraction
- Add request schema validation with Joi or Zod
- Add authentication and role-based authorization
- Add pagination and indexes for list endpoints
- Add caching (Redis) for read-heavy traffic
- Add structured logging, metrics, and tracing
- Containerize and deploy behind a load balancer
- Add test coverage (unit + integration) and CI pipelines

## GitHub Repository Link

After pushing this project to GitHub, add your public repository link here.

Example:

```text
https://github.com/rajat-k-27/buyerforesight-assignment
```
