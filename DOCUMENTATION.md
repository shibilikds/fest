# Festival Management System - Technical Documentation

## 🎯 1. Project Overview

This document outlines the architecture and design for a comprehensive **Festival Management Web Application**. The system is designed to manage arts or sports festivals (Kalolsavam), handling everything from candidate registration to live result publishing.

**Core Functionalities:**
*   **Public Facing:** Real-time leaderboards, candidate profiles, program schedules, and result checking via chest number.
*   **Judge Facing:** secure mobile interfaces for entering scores.
*   **Admin Facing:** Dashboard for data management, result verification, and report generation.

---

## 📱 2. Mobile-First Requirement

**Rationale:**
During festivals, 95% of users (judges, audience, participants, teachers) are mobile. Access to laptops is restricted to the control room. Therefore, the UI/UX must be native-app-like within a browser.

**Strategy:**
1.  **Touch Targets:** All buttons must be at least 44x44px.
2.  **Navigation:** Bottom navigation bar for primary tabs (Home, Search, Leaderboard, Programs) instead of top nav menus.
3.  **Data Density:** Use "Cards" over "Tables" for mobile views to prevent horizontal scrolling.
4.  **Sticky Elements:** Candidate name and Chest Number must remain sticky at the top when scrolling through long result lists.
5.  **Offline Tolerance:** The PWA (Progressive Web App) approach should be used to cache static assets (CSS/JS) so pages load instantly even with spotty festival ground network.

---

## 👤 3. Candidate Profile Page

**Route:** `/candidate/:id` or `/candidate/view/:chestNumber`

**UI Structure:**
1.  **Hero Section:**
    *   Profile Image (Circular).
    *   Name (H1).
    *   **Chest Number** (Large, Distinct Badge).
    *   Category (e.g., "High School - Senior").
    *   School/Team Name.
2.  **Stats Grid (2x2):**
    *   Total Points.
    *   Overall Rank.
    *   Wins (Gold/First count).
    *   Participation Count.
3.  **Programs List (Timeline Style):**
    *   Sorted by Time (Newest first) or Status.
    *   Each Item: Program Name | Status (Completed/Upcoming).
    *   **Result Indicators:**
        *   ✅ (Participated)
        *   🏆 (Winner/Grade)
        *   Score Display.

**Data Requirements:**
*   Fetch `Candidate` details.
*   Join `Results` table.
*   Calculate Aggregates (Sum of points) on the fly or fetch from a cached `Leaderboard` view.

---

## 🔍 4. Candidate Number Search Page

**Route:** `/search`

**UX Design:**
1.  **Input:** A large, center-aligned numeric input field styled like a dial-pad for quick entry.
2.  **Trigger:** Auto-search on 3+ digits or a large "GO" button.
3.  **States:**
    *   *Idle:* "Enter Chest Number".
    *   *Loading:* Spinner.
    *   *Success:* Renders a "Mini Profile Card" with a "View Full Profile" button.
    *   *Error:* "No candidate found with Chest #123".

**Logic:**
*   Frontend listens to input change.
*   `Debounce` function (300ms delay) triggers API call: `GET /candidate/search?chest={value}`.
*   Returns JSON object with summary data to render the preview card.

---

## 🏆 5. Leaderboard Page

**Route:** `/leaderboard`

**UI Layout:**
1.  **Filters (Sticky Top):** Dropdowns for Category (HS, HSS), Type (General, Arabic, Sanskrit).
2.  **Tabs:**
    *   **Top Candidates:** Individual champions.
    *   **School Ranking:** Rolling trophy status.
    *   **Program Wise:** Results per event.
3.  **List View:**
    *   Rank #1, #2, #3 highlighted with Gold/Silver/Bronze borders.
    *   Lazy loading for ranks #4 to #100.

**Update Mechanism:**
*   **Polling:** Client fetches data every 60 seconds.
*   **WebSocket (Optional):** Pushes updates immediately when Admin publishes a result.

---

## 📝 6. Programs Page

**Route:** `/programs`

**Data Points:**
*   **Program Code:** (Unique ID, e.g., "GEN-01").
*   **Name:** (e.g., "Light Music").
*   **Category:** (e.g., "Junior Boys").
*   **Status:** Scheduled / On-Stage / Judged / Published.

**Detail View (`/programs/:id`):**
1.  **Info:** Rules, Time limit, Venue.
2.  **Participant List:** Order of performance (Chest Numbers).
3.  **Results Table:** Published grades and positions.

---

## 🎥 7. Media Section

**Storage Architecture:**
*   **Provider:** AWS S3 or Google Cloud Storage.
*   **Folder Structure:** `/festival-2024/{category}/{program_id}/{chest_no}/{filename}`.

**File Types:**
*   **Images:** Profile photos, Certificates.
*   **Documents:** PDF Scans of registration forms.
*   **Performance:** Short video clips (optional, heavily compressed).

**Preview Logic:**
*   Images: Use CDN optimized URLs with resizing (e.g., `?w=200`).
*   PDFs: Open in native mobile viewer or modal.

---

## ⚙️ 8. Backend API Documentation

### Candidate Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/candidate/:id` | Get full details + participation history. |
| `GET` | `/candidate/search?chest=123` | Search by chest number. Returns summary. |
| `GET` | `/candidate/:id/results` | Get specific result breakdown. |

### Leaderboard Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/leaderboard/overall` | Get top candidates sorted by total points. |
| `GET` | `/leaderboard/school` | Get school aggregates. |
| `GET` | `/leaderboard/category/:catId` | Get leaderboard filtered by category. |

### Scores & Programs
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/programs` | List all programs with status. |
| `GET` | `/programs/:id` | Get specific program details + participant list. |
| `POST` | `/score/entry` | (Judge/Admin) Submit a score for a candidate. |

---

## 🗄️ 9. Database Schema

### `candidates`
*   `id` (PK, UUID)
*   `name` (VARCHAR)
*   `chest_number` (INT, Unique, Indexed)
*   `school_id` (FK)
*   `category_id` (FK)
*   `avatar_url` (VARCHAR)

### `programs` (Competitions)
*   `id` (PK, UUID)
*   `program_code` (VARCHAR, Unique)
*   `name` (VARCHAR)
*   `type` (ENUM: 'Individual', 'Group')
*   `max_score` (INT)

### `schools`
*   `id` (PK)
*   `name` (VARCHAR)
*   `total_points` (INT, Cached)

### `participations` (The central link)
*   `id` (PK)
*   `candidate_id` (FK)
*   `program_id` (FK)
*   `chest_number_alias` (INT, for Group items)
*   `grade` (ENUM: 'A', 'B', 'C', 'None')
*   `position` (INT: 1, 2, 3)
*   `total_score` (FLOAT)
*   `status` (ENUM: 'Registered', 'Participated', 'Absent')

### `judge_scores` (Raw data)
*   `id` (PK)
*   `participation_id` (FK)
*   `judge_id` (FK)
*   `criteria_json` (JSONB: { "rhythm": 10, "pitch": 10 })
*   `total` (FLOAT)

---

## 🔢 10. Ranking and Scoring Logic

**Formulas:**

1.  **Program Score:** Average of all `judge_scores` for that participation entry.
2.  **Grade Calculation:**
    *   Score >= 80% -> **A Grade** (5 Points)
    *   Score >= 70% -> **B Grade** (3 Points)
    *   Score >= 60% -> **C Grade** (1 Point)
3.  **Position Points:**
    *   1st Place -> +5 Bonus Points
    *   2nd Place -> +3 Bonus Points
    *   3rd Place -> +1 Bonus Point
4.  **Candidate Total:** Sum(Grade Points) + Sum(Position Points).
5.  **School Total:** Sum of all candidates belonging to the school.

---

## 🧩 11. System Architecture

**Diagram Description:**

1.  **Frontend (Client):** React 18 SPA + Tailwind CSS. Hosted on Vercel/Netlify.
2.  **API Gateway / Backend:** Node.js (Express) or Python (FastAPI). Handles Business Logic.
3.  **Authentication:** JWT based auth. Roles: `Admin`, `Judge`, `Public` (No Auth).
4.  **Database:** PostgreSQL (Relation data). Redis (Leaderboard Caching).
5.  **Storage:** S3 Bucket for Media.

**Data Flow:**
*   Judge submits score -> Backend -> DB (Raw) -> Calculation Trigger -> Update `participations` -> Update `schools` cache -> Redis Cache Invalidated -> Frontend fetches new Leaderboard.

---

## 🗂️ 12. Admin Dashboard Features

1.  **Registration Desk:** Add/Edit Candidates, Generate Chest Numbers.
2.  **Program Scheduler:** Assign venues and times to programs.
3.  **Tabulation Desk (Score Entry):**
    *   Manual entry form for paper-based judging.
    *   Conflict resolution (if judges differ significantly).
4.  **Result Publisher:**
    *   "Publish" button to make results visible on the public site.
    *   PDF Generation for notice boards.
5.  **User Management:** Create accounts for Judges.

---

## 🇮🇳 13. Malayalam Explanation Section

### വെബ്സൈറ്റ് പ്രവർത്തനം (How it works)
ഈ വെബ്സൈറ്റ് കലോത്സവങ്ങളുടെ പൂർണ്ണമായ നടത്തിപ്പിനായി നിർമ്മിച്ചതാണ്. മത്സരാർത്ഥികൾക്കും അധ്യാപകർക്കും പൊതുജനങ്ങൾക്കും മൊബൈൽ ഫോണിലൂടെ എളുപ്പത്തിൽ മത്സരഫലങ്ങൾ അറിയാൻ ഇത് സഹായിക്കുന്നു.

### മത്സരാർത്ഥികളുടെ പേജ് (Candidate Page)
ഓരോ കുട്ടിക്കും പ്രത്യേക പ്രൊഫൈൽ പേജ് ഉണ്ടായിരിക്കും. ഇതിൽ കുട്ടിയുടെ ഫോട്ടോ, ചെസ്റ്റ് നമ്പർ, സ്കൂൾ, പങ്കെടുത്ത ഇനങ്ങൾ, ലഭിച്ച ഗ്രേഡുകൾ, പോയിന്റുകൾ എന്നിവ കാണാം.

### ചെസ്റ്റ് നമ്പർ സേർച്ച് (Search)
പ്രധാന പേജിലെ സേർച്ച് ബോക്സിൽ ചെസ്റ്റ് നമ്പർ നൽകിയാൽ ഉടൻ തന്നെ ആ കുട്ടിയുടെ വിവരങ്ങളും ഫലങ്ങളും ലഭിക്കും.

### ലീഡർബോർഡ് (Leaderboard)
ഏറ്റവും കൂടുതൽ പോയിന്റ് നേടിയ കുട്ടികൾ, സ്കൂളുകൾ എന്നിവയുടെ പട്ടിക ഇവിടെ തത്സമയം കാണാം. കാറ്റഗറി തിരിച്ചു (HS, HSS) ഫലങ്ങൾ കാണാനും സാധിക്കും.

### അഡ്മിൻ പാനൽ (Admin)
വിധികർത്താക്കൾ നൽകുന്ന മാർക്കുകൾ കമ്പ്യൂട്ടറിൽ രേഖപ്പെടുത്താനും, ഫലങ്ങൾ ഔദ്യോഗികമായി വെബ്സൈറ്റിൽ പ്രസിദ്ധീകരിക്കാനും അഡ്മിൻ പാനൽ ഉപയോഗിക്കുന്നു.
