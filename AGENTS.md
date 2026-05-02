# FULL-STACK INTEGRATION & AUTO-SYNC RULES

Every time a new module, entity, or feature is created, the system **MUST** ensure end-to-end integration across Backend, Database, and Frontend. 

**NO ORPHANED CODE ALLOWED.**

## 1. AUTOMATIC INTEGRATION RULE
When building a new module (e.g. `Tournament`):
- **Backend:** Create entity, repository, service, controller, DTOs, migrations, validation, mapper, and REST endpoints.
- **Frontend:** Create `repository.ts`, hook (`useFeature.ts`), integrate with `dataProvider`, map API endpoints, handle state/loading/error, and bind to UI components.
- **Database:** Outline/create tables, relations, indexes, and constraints.

## 2. FRONTEND INTEGRATION RULE
Every backend endpoint MUST be automatically connected to the frontend.
Example (Backend `GET /api/v1/clubs` -> Frontend `clubRepository.getClubs()` -> `useClubs()` -> Component).

## 3. API CONTRACT SYNCHRONIZATION
DTO fields MUST perfectly match Frontend Models. Field mismatch is strictly forbidden.

## 4. DATABASE SYNCHRONIZATION
When creating a new entity, ensure:
- Migrations exist.
- Foreign keys, relations, unique constraints, and indexes are defined.

## 5. FRONTEND DATA FLOW STANDARD
`Component -> Hook -> Repository -> dataProvider -> API endpoint`
**Direct `fetch` calls in components are FORBIDDEN.**

## 6. AUTO ROUTING
When creating a new page/feature:
- Add route.
- Update navigation config.
- Update sidebar/navbar.
- Define permissions.

## 7. AUTO README UPDATE
Always update relevant docs (`README.md`, `BACKEND_ROADMAP.md`, `TODO_*.md`) when a module is fully generated.

## 8. AUTO VALIDATION
Implement backend validation, frontend validation, error handling, loading states, empty states, and fallback states automatically.

## 9. AUTO SECURITY
New endpoints must automatically include auth checks, role checks, ownership checks, DTO sanitization, and validation.

## 10. AUTO PERFORMANCE
Include pagination, lazy loading, query optimizations, DTO projections, caching strategies, and React memoization.

## 11. AUTO DOCUMENTATION
Every new module must be documented in Turkish (endpoint details, req/res examples, database relations, frontend usage).

## 12. FINAL SYSTEM GOAL
Zero orphaned structures. All layers (backend, frontend, DB, routing, state, docs, security, perf) MUST sync.
