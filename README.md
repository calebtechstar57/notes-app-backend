# Notes App Backend

A RESTful Notes API built with Node.js, Express, MongoDB, and JWT authentication.

Users can:

- Register accounts
- Log in securely
- Create notes
- Update notes
- Delete notes
- Search and filter notes
- View note statistics

Authentication is handled using JWT tokens stored in HttpOnly cookies.

## Features

- User registration
- User login
- User logout
- Protected routes
- JWT authentication
- HttpOnly cookie storage
- Note CRUD operations
- Search notes
- Filter notes
- User note statistics

## Tech Stack

### Backend

- Node.js
- Express.js

### Database

- MongoDB Atlas
- Mongoose

### Authentication

- JWT (jsonwebtoken)
- bcryptjs

### Middleware

- cookie-parser
- cors

### Development Tools

- nodemon

## Manual API Testing

During backend development, API endpoints were manually tested using a lightweight HTML page located in:

testing/Api-test.html

This file was used to verify:

- Authentication flows
- Cookie handling
- Protected routes
- CRUD operations
- CORS configuration

before the React frontend was implemented.

## Architecture Decisions

- Authentication Strategy:

JWT authentication was chosen because it provides a stateless authentication mechanism that works well with REST APIs.

Tokens are stored in HttpOnly cookies to reduce exposure to client-side JavaScript and improve security compared to localStorage.

- Database Choice:

MongoDB was chosen because notes are document-oriented data and fit naturally into a document database model.

Mongoose was used to provide schema validation and a cleaner developer experience.

- Middleware Design

Authentication logic was separated into middleware to avoid duplicating authorization checks across multiple routes.

Protected routes use a shared authentication middleware that verifies the JWT and attaches the authenticated user to the request object.

- Configuration Management

Sensitive values such as database connection strings and JWT secrets are stored in environment variables instead of source code.

This allows different configurations for development and production environments while keeping secrets out of version control.

## Project Structure

src/
│
├── controllers/
│ ├── auth.controller.js
│ └── note.controller.js
│
├── middleware/
│ ├── auth.middleware.js
│ └── error.middleware.js
│
├── models/
│ ├── user.model.js
│ └── note.model.js
│
├── routes/
│ ├── auth.routes.js
│ └── note.routes.js
│
├── utils/
│ ├── generateToken.js
│ ├── hashPassword.js
│ └── comparePassword.js
│
├── db.js
├── app.js
└── server.js

## Future Improvements

- Email verification
- Password reset flow
- Refresh tokens
- Rate limiting
- Request validation middleware
- Note sharing between users
- Pagination
- Docker support
- Automated tests
