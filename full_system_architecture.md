# AEC Full System Architecture & Functional Plan

This document outlines the technical blueprint to transition the **Alternate Ending Creator (AEC)** from a premium UI prototype to a fully functional, data-driven platform.

## 1. Functional Engine & Interactivity Map

Every visual element currently on the site will be mapped to a specific backend logic flow.

### A. Narrative Discovery (Home & Search)
- **Role**: Dynamic filtering and SEO-optimized retrieval.
- **Logic**: 
    - The **Search Bar** will trigger debounce queries to the `stories` table.
    - **Trending/Recent toggles** will switch the SQL order by `vote_count` or `created_at`.
    - **Discovery Batch** will implement a "Weighted Random" selection from stories with < 100 views to ensure visibility for new authors.

### B. The Branching Engine (Story Details)
- **Node Interaction**: Clicking a node in the **Narrative Tree** will fetch the specific `ending_id` and update the **Comparison View** side-by-side.
- **Divergence Logic**: The "Inscribe Branch" button will pass the `parent_id` to the **Writing Studio**, ensuring the new entry is correctly linked in the DAG (Directed Acyclic Graph).

### C. Authentication & Identity
- **Magic Link Flow**: Supabase Auth handles the session. Upon login, the `profiles` table is checked. If new, a default "Scribe" badge is awarded.
- **Session Persistence**: React Context or Next.js Middleware will protect the `/profile` and `/admin` routes.

---

## 2. Database Schema (PostgreSQL / Supabase)

To support a "vast and expensive" feel, the schema is designed for deep relational complexity.

```mermaid
erDiagram
    PROFILES ||--o{ ENDINGS : writes
    STORIES ||--|{ ENDINGS : contains
    ENDINGS ||--o{ ENDINGS : branches_into
    ENDINGS ||--o{ VOTES : receives
    PROFILES ||--o{ BADGES : earns

    PROFILES {
        uuid id PK
        string username
        int reputation_points
        string bio
        timestamp last_active
    }
    STORIES {
        uuid id PK
        string title
        string author_canon
        text canon_summary
        string genre
    }
    ENDINGS {
        uuid id PK
        uuid story_id FK
        uuid parent_id FK "Null if root"
        uuid author_id FK
        string title
        text content
        string spark_note
        int vote_count
    }
```

---

## 3. Expansive Mock Database Design (The "Active Week" Simulation)

To make the website look like it has been active for a week with high engagement, we will seed it with the following "Vast" data volume.

### **A. Core Stories (The Foundation)**
- **20+ Literary Masterpieces**: Including *The Great Gatsby*, *Moby Dick*, *Pride & Prejudice*, *Frankenstein*, and *The Odyssey*.
- **Data Detail**: Each story will have a professionally written 500-word canon summary.

### **B. Endings & Branches (The "Multiverse")**
- **150+ Alternate Endings**: 
    - Distributed across the stories.
    - **Deep Branching**: Some threads will be 5-6 levels deep (e.g., a branch of a branch of a branch) to showcase the tree's power.
- **Vibrant Metadata**: Each ending will have "Spark Notes" like: *"What if Ishmael was the one who went mad?"* or *"What if Darcy never wrote the letter?"*

### **C. User Interaction (The "Social Proof")**
- **50+ Mock User Profiles**: Diversified names (e.g., `QuillMaster7`, `BardsGhost`, `NeonScribe`).
- **1,200+ Simulated Votes**: Distributed using a "Power Law" (a few endings are highly popular, many have 5-10 votes).
- **80+ Discussion Comments**: Nested threads discussing the logic of the divergences.
- **Badge Distribution**: High-activity users will already "own" badges like *Architect of Fate* or *Master Divergent*.

---

## 4. Execution Strategy (Next Steps)

1. **Phase 1: Database Seeding (The Seed Script)**: Create a `seed.ts` script that uses `faker.js` or a curated JSON set to inject the 1,000+ rows of data into Supabase.
2. **Phase 2: API Integration**: Replace the `SAMPLE_STORIES` constants in `page.tsx` and `StoryPage` with `async` calls to the Supabase client.
3. **Phase 3: Interactive Wiring**:
    - Build the `POST` request for the Writing Studio.
    - Implement the `RPC` (Remote Procedure Call) for incrementing votes without race conditions.
    - Add real-time listeners for the "Gilded Feather" point updates.

> [!IMPORTANT]
> This plan ensures that when we finally "turn on the engine," the user is met with a living, breathing ecosystem rather than an empty shell.
