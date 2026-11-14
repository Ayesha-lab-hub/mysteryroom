# MysteryRoom: Project Architecture & Oral Exam Defense Guide

This document is prepared for the **5th Semester Software Engineering Visual Programming University Examination**. It provides a clear, concise, and structured explanation of the entire system architecture, the 10 core game modules, user interaction event flows, and software engineering design patterns.

---

## 1. Architectural Layers & Separation of Concerns

MysteryRoom implements a strict **layered enterprise architecture** adhering to OOP principles and REST conventions:

```
┌────────────────────────────────────────────────────────┐
│                   React Frontend (Vite)                │
│       Pages, Components, Context, State, Glassmorphism │
└───────────────────────────┬────────────────────────────┘
                            │ HTTP JSON / REST API (JWT)
┌───────────────────────────▼────────────────────────────┐
│                    Controller Layer                    │
│   (REST Controllers, Bean Validation, DTO Mapping)     │
└───────────────────────────┬────────────────────────────┘
                            │
┌───────────────────────────▼────────────────────────────┐
│                     Service Layer                      │
│   (Business Logic, Scoring Engine, Rule Enforcement)   │
└───────────────────────────┬────────────────────────────┘
                            │
┌───────────────────────────▼────────────────────────────┐
│                   Repository Layer                     │
│        (Spring Data JPA Interfaces, Custom Queries)    │
└───────────────────────────┬────────────────────────────┘
                            │ JDBC / Hibernate
┌───────────────────────────▼────────────────────────────┐
│                    Database Layer                      │
│             MySQL / In-Memory H2 Engine                │
└────────────────────────────────────────────────────────┘
```

### Layer Descriptions

1. **Controller Layer (`com.mysteryroom.controller`)**:
   - **Role:** API entry point. Handles incoming HTTP requests (`GET`, `POST`), extracts headers and body payloads, validates input formats using Bean Validation annotations (`@Valid`, `@NotBlank`, `@Email`, `@Size`), and returns standardized HTTP status codes (`200 OK`, `201 Created`, `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`).
   - **Rule:** Zero business logic. Controllers only delegate work directly to services and return DTOs.
2. **Service Layer (`com.mysteryroom.service`)**:
   - **Role:** Core business logic and rules engine. Orchestrates investigations, enforces security authorization checks (verifying the logged-in user owns the investigation), handles clue uncovering, checks puzzle answers against hashed/normalized strings, and computes the 100-point forensic score.
3. **Repository Layer (`com.mysteryroom.repository`)**:
   - **Role:** Data access abstraction. Uses Spring Data JPA to provide type-safe CRUD operations, JPQL queries (`LEFT JOIN FETCH`), and custom finder methods (`findByUsername`, `findByMysteryCaseIdAndStatus`).
4. **Database Layer**:
   - **Role:** Persistent storage with 8 relational tables (`users`, `mystery_cases`, `suspects`, `locations`, `evidence`, `puzzles`, `investigations`, `accusations`).
5. **DTOs (`com.mysteryroom.dto`) & Security Layer**:
   - **Role:** Request and Response objects ensure that sensitive database fields (`culpritSuspectId`, `correctMotive`, `isKeyEvidence`, `puzzle.answer`) are **never** exposed to the client.

---

## 2. Mapping of the 10 Modules to Source Code

| Module # | Module Name | Backend Implementation Files | Frontend Screens & Components |
|---|---|---|---|
| **1** | **User Authentication** | `AuthController.java`<br>`AuthService.java`<br>`JwtUtils.java`<br>`SecurityConfig.java` | `pages/Landing.jsx`<br>`context/AuthContext.jsx`<br>`components/ProtectedRoute.jsx` |
| **2** | **Case Management** | `CaseController.java`<br>`CaseService.java`<br>`MysteryCaseRepository.java` | `pages/Cases.jsx`<br>`components/CaseCard.jsx` |
| **3** | **Investigation Dashboard** | `InvestigationController.java`<br>`InvestigationService.java` | `pages/Dashboard.jsx`<br>`components/ProgressBar.jsx` |
| **4** | **Location Investigation** | `InvestigationService.java` (`investigateLocation`)<br>`LocationRepository.java` | `components/LocationCard.jsx` (Radar scan) |
| **5** | **Evidence Management** | `EvidenceRepository.java`<br>`InvestigationService.java` (`getDiscoveredEvidence`) | `components/EvidenceCard.jsx`<br>`components/Modal.jsx` |
| **6** | **Suspect Investigation** | `SuspectRepository.java`<br>`CaseService.java` | `components/SuspectCard.jsx` (Statement & Alibi) |
| **7** | **Puzzles & Ciphers** | `PuzzleRepository.java`<br>`InvestigationService.java` (`solvePuzzle`) | `components/PuzzleCard.jsx` (Shake on wrong answer, hint toggle) |
| **8** | **Accusation Chamber** | `AccusationService.java` (`submitAccusation`)<br>`AccusationRepository.java` | `pages/Accusation.jsx` (4-step wizard & confirm modal) |
| **9** | **Scoring and Results** | `ScoringService.java`<br>`AccusationService.java` (`getResult`) | `pages/Result.jsx`<br>`components/ScoreGauge.jsx` (SVG gauge & confetti) |
| **10** | **Progress and History** | `InvestigationRepository.java`<br>`AccusationService.java` (`getMyHistory`) | `pages/History.jsx`<br>`components/Navbar.jsx` |

---

## 3. Main User Interaction Events & What Happens

### Event 1: User Registration / Login Submit
- **User Action:** Types callsign and password, clicks "Sign In" or "Issue Badge" on the Landing page.
- **Frontend:** Validates inputs locally, sends `POST /api/auth/login` or `register` via Axios.
- **Backend:** `AuthController` validates constraints -> `AuthService` verifies credentials or creates user with BCrypt password hash -> `JwtUtils` signs a HMAC-SHA256 token -> Returns token and user payload.
- **Outcome:** Frontend saves token to `localStorage`, updates `AuthContext`, shows greeting toast, and navigates to `/cases`.

### Event 2: Start / Resume Investigation Click
- **User Action:** Clicks "Accept Case" or "Resume Investigation" on a Case Card.
- **Frontend:** Dispatches `POST /api/investigations/start/{caseId}`.
- **Backend:** `InvestigationService` checks if an active `IN_PROGRESS` investigation already exists for this user and case. If found, returns existing dashboard; if not, instantiates a new `Investigation` entity.
- **Outcome:** Player is routed to `/dashboard/:id` with real-time case state.

### Event 3: "Investigate Scene" Location Click
- **User Action:** Clicks "Investigate Scene" on a Location card.
- **Frontend:** Triggers a radar sweep animation on the button and calls `POST /api/investigations/{id}/locations/{locationId}/investigate`.
- **Backend:** Checks that investigation belongs to user and is in progress. Marks location as visited. Queries all evidence at that location **where `lockedByPuzzle` is null**. Filters out already-discovered items, adds new items to `investigation.discoveredEvidence`, and saves.
- **Outcome:** Location changes status to "SURVEYED", newly uncovered evidence appears in the Evidence tab, and a success notification announces how many clues were discovered.

### Event 4: Inspect Forensic Evidence Card Click
- **User Action:** Clicks an uncovered evidence card.
- **Frontend:** Opens an animated glass modal showing the full forensic transcript, source location, and evidence type badge (ACCESS_LOG, CCTV, RECEIPT, etc.).

### Event 5: Solving a Puzzle / Cipher Submit
- **User Action:** Types answer into a cipher input (e.g. `2409` or `falcon2024`) and clicks "Decrypt".
- **Frontend:** Calls `POST /api/investigations/{id}/puzzles/{puzzleId}/solve`.
- **Backend:** Normalizes input (trims whitespace, converts to lowercase) and compares with stored answer.
  - *If incorrect:* returns `{ correct: false, message: "..." }`.
  - *If correct:* adds puzzle to `investigation.solvedPuzzles`, queries any evidence locked by that puzzle (`lockedByPuzzle.id == puzzleId`), adds it to `investigation.discoveredEvidence`, and returns unlocked evidence.
- **Outcome:**
  - *If wrong:* The card executes an animated CSS shake with an error toast.
  - *If correct:* The card pulses emerald green, unlocks the clue, and updates the progress bar.

### Event 6: Accusation 4-Step Wizard Flow
- **User Action:** Navigates through Step 1 (Select Culprit) -> Step 2 (Select Motive from dropdown) -> Step 3 (Select Supporting Evidence items) -> Step 4 (Confirm dialog).
- **Frontend:** Validates each step, highlights selected cards with electric neon rings, and opens a confirmation dialog.
- **Backend on Submit:**
  1. Validates that the suspect belongs to the case.
  2. Ensures player only submitted evidence they actually uncovered.
  3. Evaluates if accused suspect matches hidden `culpritSuspectId` and motive matches hidden `correctMotive`.
  4. Calls `ScoringService.calculateScore(...)`.
  5. Records `Accusation` entity, marks investigation status as `COMPLETED`, records completion timestamp, and seals the case.
- **Outcome:** User is redirected to `/result/:id`.

### Event 7: Result Screen Celebration & Solution Post-Mortem
- **User Action:** Arrives at Result screen.
- **Frontend:** Fires confetti (`canvas-confetti`) if the culprit was caught, animates the circular SVG `ScoreGauge` from 0 to final score, displays breakdown bars for all 5 score components, and reveals the official culprit, motive, chronological crime chain, and key evidence items.

---

## 4. CSI 100-Point Scoring Algorithm

MysteryRoom features an exact, deterministic scoring matrix implemented in `ScoringService.java`:

$$\text{Total Score} = \text{Culprit (40)} + \text{Motive (20)} + \text{Evidence (20)} + \text{Discovery (10)} + \text{Puzzles (10)}$$

1. **Culprit Identification (40 Points):** 40 points if accused suspect matches real culprit; 0 otherwise.
2. **Criminal Motive (20 Points):** 20 points if motive matches real motive; 0 otherwise.
3. **Key Supporting Evidence (Up to 20 Points):**
   - Proportional base: $\text{round}\left(\frac{\text{Selected Key Items}}{\text{Total Key Items}} \times 20\right)$
   - Penalty: $-2$ points for each non-key / incorrect evidence item selected.
   - Floor: Minimum 0 points (never negative).
4. **Scene Discovery Rate (Up to 10 Points):** $\text{round}\left(\frac{\text{Discovered Evidence}}{\text{Total Evidence}} \times 10\right)$
5. **Decryption Mastery (Up to 10 Points):** $\text{round}\left(\frac{\text{Solved Puzzles}}{\text{Total Puzzles}} \times 10\right)$

---

## 5. Security & Protection Against Cheating

1. **Information Concealment:** The true culprit (`culpritSuspectId`), correct motive (`correctMotive`), key evidence flags (`isKeyEvidence`), and cipher solutions (`puzzle.answer`) are stored strictly on the server and are stripped by DTO mappers before JSON serialization.
2. **Stateless JWT Authorization:** Every request after login must carry a valid Bearer token. Requests without tokens are intercepted by `JwtAuthenticationFilter` and rejected with `401 Unauthorized`.
3. **Ownership Validation:** `InvestigationService.getInvestigationAndValidateOwner` prevents user A from peeking at or modifying user B's investigations (`403 Forbidden`).
4. **Anti-Exploit Rules:** Players cannot submit accusations twice or investigate scenes once a case is completed (`InvalidActionException`).
