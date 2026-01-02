# 📁 Project Structure

This document provides a detailed overview of the DDD (Domain-Driven Design) architecture used in this project.

## 🏗️ Architecture Layers

### 1. Domain Layer (`src/domain/`)
**Purpose:** Contains business logic and core entities

#### Entities (`src/domain/entities/`)
- `User.entity.js` - User model with authentication fields
- `Candidate.entity.js` - Candidate model with resume and scoring fields

#### Repositories (`src/domain/repositories/`)
- `User.repository.js` - Data access for users
- `Candidate.repository.js` - Data access for candidates with pagination and filtering

---

### 2. Application Layer (`src/application/`)
**Purpose:** Contains use cases and business workflows

#### Use Cases (`src/application/use-cases/`)
- `auth.use-cases.js` - Authentication logic (register, login, token generation)
- `candidate.use-cases.js` - Candidate management (CRUD, filtering, pagination)
- `screening.use-cases.js` - Screening logic (scoring, shortlisting)
- `report.use-cases.js` - Analytics and reporting (summary, monthly, pipeline)

---

### 3. Infrastructure Layer (`src/infrastructure/`)
**Purpose:** External services and technical implementations

#### External Services (`src/infrastructure/external/`)
- `cloudinary.service.js` - File upload service using Cloudinary

#### Middleware (`src/infrastructure/middleware/`)
- `auth.middleware.js` - JWT authentication and authorization

---

### 4. Presentation Layer (`src/presentation/`)
**Purpose:** API endpoints and request handling

#### Controllers (`src/presentation/controllers/`)
- `auth.controller.js` - Authentication endpoints
- `candidate.controller.js` - Candidate management endpoints
- `screening.controller.js` - Screening endpoints
- `report.controller.js` - Reporting endpoints
- `upload.controller.js` - File upload endpoints

#### Routes (`src/presentation/routes/`)
- `auth.routes.js` - `/api/auth/*`
- `candidate.routes.js` - `/api/candidates/*`
- `screening.routes.js` - `/api/screening/*`
- `report.routes.js` - `/api/reports/*`
- `upload.routes.js` - `/api/upload/*`

---

### 5. Shared Layer (`src/shared/`)
**Purpose:** Common utilities and middleware

#### Middleware (`src/shared/middleware/`)
- `error.middleware.js` - Global error handling

#### Utils (`src/shared/utils/`)
- `response.util.js` - Standardized API response helpers

---

## 🔄 Data Flow

```
Request → Routes → Controllers → Use Cases → Repositories → Database
                ↓
            Middleware (Auth, Validation)
                ↓
            Response ← Controllers ← Use Cases ← Repositories
```

## 📊 API Endpoints Summary

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Candidates
- `POST /api/candidates` - Create candidate
- `GET /api/candidates` - List candidates (with filters & pagination)
- `GET /api/candidates/:id` - Get candidate by ID
- `PUT /api/candidates/:id` - Update candidate
- `DELETE /api/candidates/:id` - Delete candidate
- `POST /api/candidates/:id/resume` - Upload resume

### Screening
- `POST /api/screening/:candidateId/score` - Score candidate
- `GET /api/screening/shortlist` - Get shortlisted candidates
- `POST /api/screening/:candidateId/shortlist` - Shortlist candidate

### Reports
- `GET /api/reports/summary` - Get summary statistics
- `GET /api/reports/monthly` - Get monthly report
- `GET /api/reports/hiring-pipeline` - Get hiring pipeline

### Upload
- `POST /api/upload` - Upload file to Cloudinary

---

## 🔐 Security Features

1. **JWT Authentication** - All protected routes require valid JWT token
2. **Role-Based Access** - Recruiters can only access their own candidates
3. **Password Hashing** - bcryptjs for secure password storage
4. **Input Validation** - Mongoose schema validation
5. **File Type Validation** - Only PDF, DOC, DOCX allowed for resumes

---

## 📦 Dependencies

### Core
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `dotenv` - Environment variables

### Authentication
- `jsonwebtoken` - JWT token generation
- `bcryptjs` - Password hashing

### File Upload
- `multer` - File upload middleware
- `cloudinary` - Cloud file storage

### Utilities
- `cors` - Cross-origin resource sharing
- `express-validator` - Request validation (available but not heavily used)
- `express-rate-limit` - Rate limiting (available but not configured)

---

## 🚀 Getting Started

1. Install dependencies: `npm install`
2. Configure `.env` file (see `.env.example`)
3. Start server: `npm run dev` (development) or `npm start` (production)
4. API will be available at `http://localhost:3000/api`

---

## 📝 Notes

- All timestamps are automatically managed by MongoDB
- ObjectId comparisons are handled safely with `.toString()`
- Error handling is centralized in `error.middleware.js`
- Responses follow a consistent format: `{ success, message, data }`

