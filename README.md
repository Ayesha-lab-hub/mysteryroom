# MysteryRoom: Digital Detective and Mystery Investigation Game

MysteryRoom is a modern, gamified digital detective web application built for a 5th Semester Visual Programming Software Engineering university project. Players step into the shoes of a lead investigator, exploring crime scenes, discovering physical and digital evidence, interrogating suspect statements and alibis, solving logic and code puzzles, and submitting their final case accusation for real-time scoring.

---

## 1. Tech Stack

- **Backend:** Java 17/21, Spring Boot 3.2.4, Maven, Spring Web, Spring Data JPA (Hibernate), Spring Security, Spring Validation, MySQL (with H2 test profile), JUnit 5, Mockito, JJWT.
- **Frontend:** React 18, Vite, React Router 6, Axios, Framer Motion (smooth animations), Lucide React (modern iconography), React Hot Toast (glass notifications), Canvas Confetti (celebration effects), Pure CSS Design System (CSS variables & glassmorphism).
- **Authentication:** Stateless JWT with BCrypt password hashing.

---

## 2. Architecture Overview

Layered clean architecture following OOP, separation of concerns, and REST principles:

```
mysteryroom-backend/
├── src/main/java/com/mysteryroom/
│   ├── controller/      REST controllers (API boundary, no business logic)
│   ├── service/         Business logic, scoring engine, investigation flow
│   ├── repository/      Spring Data JPA database interfaces
│   ├── entity/          Domain JPA entities
│   ├── dto/             Request and Response data transfer objects
│   ├── security/        JWT authentication filter, provider, Spring Security config
│   ├── exception/       Custom domain exceptions & @RestControllerAdvice handler
│   └── config/          CORS configuration & DataSeeder for Case #001
└── src/main/resources/
    └── application.properties

mysteryroom-frontend/
├── src/
│   ├── api/             Axios HTTP client with JWT interceptor & API methods
│   ├── context/         AuthContext (login, register, logout, persistent session)
│   ├── components/      Reusable visual widgets (Navbar, Cards, Modals, Gauges)
│   ├── pages/           Flow screens (Landing, Cases, Dashboard, Accusation, Result, History)
│   └── styles/          Design system tokens, keyframes, glassmorphism CSS
```

---

## 3. Database Setup (MySQL)

Create the database in MySQL:

```sql
CREATE DATABASE mysteryroom;
```

### Environment Variables (Optional overrides)

| Variable | Description | Default |
|---|---|---|
| `DB_URL` | JDBC connection URL | `jdbc:mysql://localhost:3306/mysteryroom?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC` |
| `DB_USER` | MySQL Username | `root` |
| `DB_PASSWORD` | MySQL Password | `` (empty) |
| `JWT_SECRET` | Secret key for signing JWTs | `mysteryroomsupersecretkeythatisatleast256bitslongforsecurityreasons1234567890` |

---

## 4. Running the Application

### Backend:
```bash
cd mysteryroom-backend
mvn spring-boot:run
```
Backend runs on `http://localhost:8080`.

### Frontend:
```bash
cd mysteryroom-frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5173` with automated API proxying to port 8080.

---

## 5. Testing Command
```bash
cd mysteryroom-backend
mvn test
```

---

## 6. REST API Endpoints

### Public Endpoints
- `POST /api/auth/register` - Register a new detective account
- `POST /api/auth/login` - Authenticate and obtain JWT token

### Protected Endpoints (Requires `Authorization: Bearer <token>`)
- `GET /api/cases` - List all cases with player's status
- `GET /api/cases/{id}` - Case details, suspects, and locations
- `POST /api/investigations/start/{caseId}` - Start or resume an investigation
- `GET /api/investigations/{id}` - Dashboard data (progress, suspects, locations, evidence, puzzles)
- `GET /api/investigations/my` - Player's investigation history
- `POST /api/investigations/{id}/locations/{locationId}/investigate` - Visit location & discover evidence
- `GET /api/investigations/{id}/evidence` - All discovered evidence items
- `POST /api/investigations/{id}/puzzles/{puzzleId}/solve` - Submit answer to solve a puzzle
- `POST /api/investigations/{id}/accuse` - Submit final accusation and compute score
- `GET /api/investigations/{id}/result` - Retrieve result breakdown for completed case
