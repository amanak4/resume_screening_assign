# 📘 Resume Screening & Recruitment API

A comprehensive backend system for managing recruitment processes, built with **Node.js**, **Express.js**, and **MongoDB** using **Domain-Driven Design (DDD)** architecture.

---

## 🏗️ Architecture

This project follows **Domain-Driven Design (DDD)** principles with a clean layered architecture:

```
src/
├── domain/              # Business logic & entities
│   ├── entities/        # Domain models (User, Candidate)
│   └── repositories/    # Data access interfaces
├── application/         # Use cases & business workflows
│   └── use-cases/       # Application services
├── infrastructure/      # External services & implementations
│   ├── external/        # Cloudinary, external APIs
│   └── middleware/      # Auth, validation middleware
├── presentation/        # API layer
│   ├── controllers/     # Request handlers
│   └── routes/          # Route definitions
└── shared/              # Shared utilities
    ├── middleware/      # Error handling
    └── utils/           # Helper functions
```

---

## 🚀 Features

- ✅ **JWT-based Authentication** with role-based access control
- ✅ **CRUD Operations** for candidates
- ✅ **Resume Upload** using Cloudinary
- ✅ **Automated Scoring** system for candidates
- ✅ **Screening & Shortlisting** functionality
- ✅ **Advanced Search & Filters** (by skills, experience, status, score)
- ✅ **Pagination** for all list endpoints
- ✅ **Analytics & Reports** (summary, monthly reports, hiring pipeline)
- ✅ **Role-based Authorization** (Recruiter, Admin)

---

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Cloudinary account (for file uploads)
- npm or yarn

---

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd niteesh_assign
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   # Server Configuration
   PORT=3000
   NODE_ENV=development

   # MongoDB Configuration
   MONGODB_URI=mongodb://localhost:27017/resume_screening
   # For production: mongodb+srv://username:password@cluster.mongodb.net/dbname

   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRE=7d

   # Cloudinary Configuration (for file uploads)
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret

   # CORS Configuration
   CORS_ORIGIN=http://localhost:3000
   ```

4. **Start the server**
   ```bash
   # Development mode (with nodemon)
   npm run dev

   # Production mode
   npm start
   ```

---

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api
```

---

### 🔐 Authentication APIs

#### 1. Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "recruiter",  // optional: "recruiter" or "admin"
  "organization": "Tech Corp"  // optional
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "recruiter"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 2. Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": { ... },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 3. Get Profile
```http
GET /api/auth/profile
Authorization: Bearer <token>
```

---

### 👥 Candidate APIs

#### 1. Create Candidate
```http
POST /api/candidates
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "Jane",
  "lastName": "Smith",
  "email": "jane@example.com",
  "phone": "+1234567890",
  "skills": ["JavaScript", "Node.js", "MongoDB"],
  "experience": 3,
  "currentPosition": "Software Engineer"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Candidate created successfully",
  "data": {
    "_id": "...",
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane@example.com",
    "skills": ["JavaScript", "Node.js", "MongoDB"],
    "experience": 3,
    "score": 60,
    "status": "applied",
    "recruiterId": { ... }
  }
}
```

#### 2. Get All Candidates (with Search, Filters & Pagination)
```http
GET /api/candidates?search=javascript&status=shortlisted&minScore=70&page=1&limit=10&sortBy=score&sortOrder=desc
Authorization: Bearer <token>
```

**Query Parameters:**
- `search` - Search in name, email, or skills
- `status` - Filter by status (applied, screening, shortlisted, interview, rejected, hired)
- `skills` - Filter by skills (comma-separated or array)
- `minExperience` - Minimum years of experience
- `minScore` - Minimum score
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `sortBy` - Sort field (default: createdAt)
- `sortOrder` - Sort order: asc or desc (default: desc)

**Response:**
```json
{
  "success": true,
  "message": "Candidates retrieved successfully",
  "data": {
    "data": [ ... ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 50,
      "pages": 5
    }
  }
}
```

#### 3. Get Candidate by ID
```http
GET /api/candidates/:id
Authorization: Bearer <token>
```

#### 4. Update Candidate
```http
PUT /api/candidates/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "Jane",
  "status": "shortlisted",
  "skills": ["JavaScript", "Node.js", "MongoDB", "Express"]
}
```

#### 5. Delete Candidate
```http
DELETE /api/candidates/:id
Authorization: Bearer <token>
```

#### 6. Upload Resume
```http
POST /api/candidates/:id/resume
Authorization: Bearer <token>
Content-Type: multipart/form-data

file: <resume.pdf>
```

**Accepted formats:** PDF, DOC, DOCX (max 5MB)

**Response:**
```json
{
  "success": true,
  "message": "Resume uploaded successfully",
  "data": {
    "_id": "...",
    "resumeUrl": "https://res.cloudinary.com/.../resume.pdf",
    "score": 80  // Score recalculated after resume upload
  }
}
```

---

### 📊 Screening APIs

#### 1. Score Candidate
```http
POST /api/screening/:candidateId/score
Authorization: Bearer <token>
Content-Type: application/json

{
  "score": 85,
  "assessmentNotes": "Strong technical skills, good communication"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Candidate scored successfully",
  "data": {
    "_id": "...",
    "score": 85,
    "assessmentNotes": "Strong technical skills, good communication",
    "status": "screening"  // Auto-updated if score >= 70
  }
}
```

#### 2. Get Shortlisted Candidates
```http
GET /api/screening/shortlist?page=1&limit=10&minScore=70
Authorization: Bearer <token>
```

**Query Parameters:** Same as Get All Candidates

#### 3. Shortlist Candidate
```http
POST /api/screening/:candidateId/shortlist
Authorization: Bearer <token>
```

---

### 📈 Reports & Analytics APIs

#### 1. Get Summary
```http
GET /api/reports/summary
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Summary retrieved successfully",
  "data": {
    "total": 100,
    "averageScore": 72.5,
    "byStatus": {
      "applied": { "count": 30, "avgScore": 65.2 },
      "screening": { "count": 25, "avgScore": 72.1 },
      "shortlisted": { "count": 20, "avgScore": 85.3 },
      "interview": { "count": 15, "avgScore": 88.5 },
      "hired": { "count": 10, "avgScore": 92.1 }
    }
  }
}
```

#### 2. Get Monthly Report
```http
GET /api/reports/monthly
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Monthly report retrieved successfully",
  "data": [
    {
      "_id": { "year": 2024, "month": 1 },
      "count": 25,
      "shortlisted": 10,
      "hired": 5,
      "avgScore": 75.2
    },
    ...
  ]
}
```

#### 3. Get Hiring Pipeline
```http
GET /api/reports/hiring-pipeline
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Hiring pipeline retrieved successfully",
  "data": {
    "applied": {
      "count": 30,
      "candidates": [ ... ]
    },
    "screening": {
      "count": 25,
      "candidates": [ ... ]
    },
    "shortlisted": {
      "count": 20,
      "candidates": [ ... ]
    },
    "interview": {
      "count": 15,
      "candidates": [ ... ]
    },
    "rejected": {
      "count": 5,
      "candidates": [ ... ]
    },
    "hired": {
      "count": 10,
      "candidates": [ ... ]
    }
  }
}
```

---

### ☁️ File Upload API

#### Upload File
```http
POST /api/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data

file: <any-file>
```

**Response:**
```json
{
  "success": true,
  "message": "File uploaded successfully",
  "data": {
    "url": "https://res.cloudinary.com/.../file.pdf",
    "publicId": "resume-screening/resumes/xyz123"
  }
}
```

---

## 🔒 Authentication & Authorization

All protected routes require a JWT token in the Authorization header:

```http
Authorization: Bearer <your-jwt-token>
```

### Roles:
- **recruiter**: Can manage their own candidates
- **admin**: Can manage all candidates

---

## 📊 Candidate Status Flow

```
applied → screening → shortlisted → interview → hired
                              ↓
                          rejected
```

- **applied**: Initial status when candidate is created
- **screening**: Candidate is being evaluated (auto-set when score >= 70)
- **shortlisted**: Candidate has been shortlisted for interview
- **interview**: Candidate is in interview process
- **rejected**: Candidate has been rejected
- **hired**: Candidate has been hired

---

## 🎯 Scoring Algorithm

The automated scoring system calculates scores based on:

- **Experience** (max 40 points):
  - 5+ years: 40 points
  - 3-5 years: 30 points
  - 1-3 years: 20 points
  - <1 year: 10 points

- **Skills** (max 40 points):
  - 5+ skills: 40 points
  - 3-5 skills: 30 points
  - 2-3 skills: 20 points
  - 1 skill: 10 points

- **Resume** (20 points):
  - Resume uploaded: 20 points

**Total: 100 points**

---

## 🚀 Deployment

### Deploy to Render/Railway

1. **Push code to GitHub**

2. **Create new service** on Render/Railway

3. **Configure environment variables:**
   - `MONGODB_URI` - Your MongoDB Atlas connection string
   - `JWT_SECRET` - A strong secret key
   - `CLOUDINARY_CLOUD_NAME` - Your Cloudinary cloud name
   - `CLOUDINARY_API_KEY` - Your Cloudinary API key
   - `CLOUDINARY_API_SECRET` - Your Cloudinary API secret
   - `NODE_ENV` - production
   - `PORT` - Usually auto-set by platform

4. **Build Command:** `npm install`
5. **Start Command:** `npm start`

6. **Your API will be live at:** `https://your-app.onrender.com/api`

---

## 🧪 Testing the API

### Using cURL:

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'

# Create Candidate (replace TOKEN with actual token)
curl -X POST http://localhost:3000/api/candidates \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Jane","lastName":"Smith","email":"jane@example.com","skills":["JavaScript"],"experience":3}'
```

### Using Postman:

1. Import the API endpoints
2. Set up environment variables for `base_url` and `token`
3. Use the token from login response in Authorization header

---

## 📁 Project Structure

```
niteesh_assign/
├── src/
│   ├── domain/
│   │   ├── entities/
│   │   │   ├── User.entity.js
│   │   │   └── Candidate.entity.js
│   │   └── repositories/
│   │       ├── User.repository.js
│   │       └── Candidate.repository.js
│   ├── application/
│   │   └── use-cases/
│   │       ├── auth.use-cases.js
│   │       ├── candidate.use-cases.js
│   │       ├── screening.use-cases.js
│   │       └── report.use-cases.js
│   ├── infrastructure/
│   │   ├── external/
│   │   │   └── cloudinary.service.js
│   │   └── middleware/
│   │       └── auth.middleware.js
│   ├── presentation/
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   ├── candidate.controller.js
│   │   │   ├── screening.controller.js
│   │   │   ├── report.controller.js
│   │   │   └── upload.controller.js
│   │   └── routes/
│   │       ├── auth.routes.js
│   │       ├── candidate.routes.js
│   │       ├── screening.routes.js
│   │       ├── report.routes.js
│   │       └── upload.routes.js
│   ├── shared/
│   │   ├── middleware/
│   │   │   └── error.middleware.js
│   │   └── utils/
│   │       └── response.util.js
│   └── index.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## 🐛 Error Handling

All errors are handled consistently:

```json
{
  "success": false,
  "message": "Error message here"
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

---

## 📝 Notes

- All timestamps are automatically managed by MongoDB
- Passwords are hashed using bcryptjs before storage
- JWT tokens expire in 7 days (configurable)
- File uploads are limited to 5MB
- Only PDF, DOC, and DOCX files are accepted for resumes
- Recruiters can only access their own candidates (unless admin)

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

---

## 📄 License

ISC

---

## 👨‍💻 Author

Built as part of a backend assignment demonstrating DDD architecture and RESTful API design.

---

## 🔗 Useful Links

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Cloudinary Documentation](https://cloudinary.com/documentation)
- [JWT Documentation](https://jwt.io/)

---

**Happy Coding! 🚀**

