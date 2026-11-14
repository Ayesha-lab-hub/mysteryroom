# MysteryRoom: Digital Detective and Mystery Investigation Game

MysteryRoom is a modern, gamified digital detective web application designed for a 5th-Semester Software Engineering **Visual Programming** university semester project. The project showcases modern UI/UX design (glassmorphism, vibrant neon gradients, Framer Motion animations), clean layered object-oriented architecture, RESTful API design, JWT security, custom exception handling, seed data automation, and 100% passing automated test suites.

---

## 1. Tech Stack

- **Backend:**
  - Java 17/21
  - Spring Boot 3.2.4 (Spring Web, Spring Data JPA, Spring Security, Spring Validation)
  - Maven
  - MySQL (with H2 in-memory dev/test profiles)
  - JJWT (JSON Web Token 0.11.5)
  - JUnit 5 & Mockito (16 automated unit & integration tests)
- **Frontend:**
  - React 18 (JavaScript) + Vite
  - React Router 6
  - Axios (with automatic JWT authorization bearer interceptors & 401 handling)
  - Framer Motion (page transitions, card hover physics, and shake animations)
  - Lucide React (modern cyber & detective iconography)
  - React Hot Toast (dark glassmorphism notifications)
  - Canvas Confetti (celebratory confetti on successful case solves)
  - Pure CSS Design System (CSS variables, glassmorphism, responsive flex/grid layouts)

---

## 2. Text Architecture Diagram

```
                     +---------------------------------------+
                     |    React 18 Frontend (Vite @ 5173)   |
                     |  AuthContext / Pages / Components     |
                     +-------------------+-------------------+
                                         |
                       Axios JSON API    | Authorization: Bearer <JWT>
                       (Proxy /api)      |
                                         v
                     +---------------------------------------+
                     |  Spring Boot 3.2.4 Backend (@ 8080)   |
                     |  SecurityConfig / JwtAuthFilter       |
                     +-------------------+-------------------+
                                         |
          +------------------------------+------------------------------+
          |                              |                              |
          v                              v                              v
+--------------------+         +--------------------+         +--------------------+
|   AuthController   |         |   CaseController   |         | InvestigationCtrl  |
+---------+----------+         +---------+----------+         +---------+----------+
          |                              |                              |
          v                              v                              v
+--------------------+         +--------------------+         +--------------------+
|    AuthService     |         |    CaseService     |         |InvestigationService|
+---------+----------+         +---------+----------+         |   ScoringService   |
          |                              |                    | AccusationService  |
          |                              |                    +---------+----------+
          +------------------------------+------------------------------+
                                         |
                                         v
                     +---------------------------------------+
                     |    Spring Data JPA Repositories       |
                     |  User, Case, Suspect, Location,       |
                     |  Evidence, Puzzle, Investigation,     |
                     |  Accusation                           |
                     +-------------------+-------------------+
                                         |
                                         v
                     +---------------------------------------+
                     |    Database (MySQL / H2 In-Memory)    |
                     +---------------------------------------+
```

---

## 3. Database Setup (MySQL)

Start your MySQL server (e.g. via MySQL Workbench, XAMPP, or Docker) and execute:

```sql
CREATE DATABASE mysteryroom;
```

### Environment Variables (Optional Overrides)

The application automatically reads configuration from environment variables with sensible defaults:

| Variable | Description | Default |
|---|---|---|
| `DB_URL` | MySQL JDBC URL | `jdbc:mysql://localhost:3306/mysteryroom?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC` |
| `DB_USER` | MySQL Username | `root` |
| `DB_PASSWORD` | MySQL Password | *(empty)* |
| `JWT_SECRET` | 256-bit signing key | `mysteryroomsupersecretkeythatisatleast256bitslongforsecurityreasons1234567890` |

> **Note for Evaluators without MySQL:**
> You can run the backend with the zero-configuration in-memory H2 database profile simply by adding `--spring.profiles.active=dev`:
> ```bash
> mvn spring-boot:run -Dspring-boot.run.profiles=dev
> ```

---

## 4. How to Run the Application

### 1. Start the Backend
```bash
cd mysteryroom-backend
mvn spring-boot:run
```
*The backend starts on `http://localhost:8080`. On first run, the idempotent `DataSeeder` automatically inserts Case #001: "The Missing Prototype" along with all suspects, locations, evidence, and ciphers.*

### 2. Start the Frontend
```bash
cd mysteryroom-frontend
npm install
npm run dev
```
*The frontend starts on `http://localhost:5173`. Open your web browser and visit `http://localhost:5173`.*

---

## 5. Automated Testing Command

Run the complete JUnit 5 and Mockito test suite:

```bash
cd mysteryroom-backend
mvn test
```

Test coverage includes:
- **`ScoringServiceTest`**: 100-point forensic algorithm, penalty deductions (-2 per wrong evidence), zero-point floors, and edge cases.
- **`InvestigationServiceTest`**: Puzzle solving verification, encrypted evidence protection, duplicate solve prevention, and completed case safeguards.
- **`AccusationServiceTest`**: Prevention of duplicate accusations and modifications on sealed cases.
- **`AuthControllerTest`**: WebMvc MockMvc tests for user registration, input validation, and login.
- **`ProtectedEndpointSecurityTest`**: Verification of 401 Unauthorized responses when unauthenticated requests access protected endpoints.

---

## 6. Complete REST API Endpoint Reference

### Public Authentication Endpoints
- `POST /api/auth/register` - Create detective account and receive JWT (`{ username, email, password }`)
- `POST /api/auth/login` - Authenticate detective credentials and receive JWT (`{ username, password }`)

### Protected Game Endpoints (Header: `Authorization: Bearer <token>`)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/cases` | List all cases with the current user's progress status |
| `GET` | `/api/cases/{id}` | Detailed case dossier, suspects, and locations (no spoilers) |
| `POST` | `/api/investigations/start/{caseId}` | Start or resume an active case investigation |
| `GET` | `/api/investigations/{id}` | Complete dashboard state (progress %, suspects, locations, discovered evidence, puzzles) |
| `GET` | `/api/investigations/my` | History log of user's past investigations |
| `POST` | `/api/investigations/{id}/locations/{locationId}/investigate` | Survey location and collect unlocked evidence clues |
| `GET` | `/api/investigations/{id}/evidence` | List of all evidence items uncovered so far |
| `POST` | `/api/investigations/{id}/puzzles/{puzzleId}/solve` | Submit cipher/puzzle solution (`{ "answer": "..." }`) |
| `POST` | `/api/investigations/{id}/accuse` | Submit final accusation wizard payload and score case |
| `GET` | `/api/investigations/{id}/result` | Detailed forensic verdict, score breakdown, and case post-mortem |

---

## 7. Sample Case #001 Walkthrough ("The Missing Prototype")

- **Crime:** On Friday night, student Ayesha Malik's encrypted SmartAttend USB drive was stolen from Computer Lab 3.
- **Locations to Visit:**
  1. *Computer Lab 3:* Find "Lab 3 Electronic Access Log" (Hamza entered at 21:47 PM) and "Whiteboard Photo" (clues: Demo Day `24/09` and pet `falcon`).
  2. *Parking Area:* Find "Parking Area CCTV Footage" (Hamza's car leaving at 21:58 PM with a backpack).
  3. *Campus Café:* Find "Campus Café Receipt" (Hamza bought 2 coffees at 22:10 PM).
- **Puzzles to Crack:**
  1. *Drawer PIN (CODE):* Answer is `2409` (from demo day whiteboard clue). Unlocks Evidence #4: "Encrypted Meeting Note".
  2. *Mailbox Password (PASSWORD):* Answer is `falcon2024` (pet `falcon` + year `2024`). Unlocks Evidence #8: "TechNova Acquisition Email".
- **The Accusation:**
  - *Culprit:* **Hamza Raza** (Lab Assistant).
  - *Motive:* **Money / selling to a rival** ($15,000 corporate bounty from TechNova).
  - *Supporting Evidence:* Attach the 4 Key Clues (Access Log, CCTV Report, Encrypted Meeting Note, TechNova Email).
  - *Result:* **100/100 Master Detective Grade** with celebratory confetti!
