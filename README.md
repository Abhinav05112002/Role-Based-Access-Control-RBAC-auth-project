# Full Stack Authentication & RBAC System

A full-stack web application implementing JWT-based authentication and Role-Based Access Control (RBAC) using **Spring Boot** (backend) and **React + TypeScript** (frontend).

---

## Tech Stack

### Backend

- Java 17
- Spring Boot 3.2
- Spring Security + JWT (jjwt 0.11.5)
- Spring Data JPA + Hibernate
- H2 In-Memory Database
- MapStruct
- Lombok
- Maven
- Swagger / OpenAPI (springdoc 2.3.0)

### Frontend

- React 18 + TypeScript
- Vite
- React Router DOM
- TanStack React Query
- Axios
- React Hook Form
- TailwindCSS

---

## Project Structure

```
project-root/
├── backend/
│   └── src/main/java/com/auth/rbacbackend/
│       ├── config/         # JWT, Security, Swagger configs
│       ├── controller/     # Auth & API controllers
│       ├── dto/            # Request/Response DTOs
│       ├── entity/         # User entity & Role enum
│       ├── mapper/         # MapStruct mapper
│       ├── repository/     # JPA repository
│       └── service/        # Business logic
└── frontend/
    └── src/
        ├── api/            # Axios + API functions
        ├── pages/          # Login, Register, Dashboard
        ├── routes/         # ProtectedRoute component
        ├── types/          # TypeScript interfaces
        └── utils/          # Auth helper (localStorage)
```

---

## Setup & Run Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd <repo-folder>
```

---

### 2. Run the Backend

```bash
cd backend
./mvnw spring-boot:run
```

> On Windows use: `mvnw.cmd spring-boot:run`

The backend will start at: **http://localhost:8080**

#### Verify Backend is Running:

- Swagger UI: http://localhost:8080/swagger-ui.html
- H2 Console: http://localhost:8080/h2-console
  - JDBC URL: `jdbc:h2:mem:authdb`
  - Username: `abhinav`
  - Password: `root`

---

### 3. Run the Frontend

Open a **new terminal**:

```bash
cd frontend
npm install
npm run dev
```

The frontend will start at: **http://localhost:5173**

---

## API Endpoints

| Method | Endpoint             | Access      | Description                 |
| ------ | -------------------- | ----------- | --------------------------- |
| POST   | `/api/auth/register` | Public      | Register a new user         |
| POST   | `/api/auth/login`    | Public      | Login and receive JWT token |
| GET    | `/api/public`        | Public      | Public content              |
| GET    | `/api/user`          | USER, ADMIN | User-level content          |
| GET    | `/api/admin`         | ADMIN only  | Admin-level content         |

---

## How to Use the App

### Register

1. Go to http://localhost:5173/register
2. Fill in Name, Email, Password
3. Select Role: **USER** or **ADMIN**
4. Click Register

### Login

1. Go to http://localhost:5173/login
2. Enter your email and password
3. On success, you're redirected to the Dashboard

### Dashboard

- **USER role**: Sees only the User Content card
- **ADMIN role**: Sees both User Content and Admin Content cards
- Click **Logout** to clear session and return to login

---

## Authentication Flow

```
Register → POST /api/auth/register → User saved with hashed password
Login    → POST /api/auth/login    → JWT token returned
Dashboard → Token sent in Authorization: Bearer <token> header
Backend  → JWT filter validates token → grants access based on role
```

---

## Environment Configuration

Backend config is in `backend/src/main/resources/application.properties`:

```properties
jwt.secret=mySuperSecretKeyForJWTGenerationThatIsLongEnough12345
jwt.expiration=86400000   # 24 hours in milliseconds
```

Frontend API base URL is set in `frontend/src/api/axios.ts`:

```ts
baseURL: "http://localhost:8080";
```

---

## Screenshots

> ![Login](<Screenshot 2026-03-11 003309.png>) ![User_Dashboard](<Screenshot 2026-03-11 002754.png>) ![Admin_Dashboard](<Screenshot 2026-03-11 003025.png>) ![Register](<Screenshot 2026-03-11 003108.png>)

---

## Notes

- The H2 database resets on every backend restart (in-memory). This is intentional for development/demo purposes.
- JWT tokens are stored in `localStorage` on the frontend.
- CORS is configured to allow requests from `http://localhost:5173`.
