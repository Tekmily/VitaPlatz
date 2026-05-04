# VitaPlatz - Comprehensive Sports Social Network

© Yusuf Tekmil - All Rights Reserved.

---

## Backend Architecture (May 2026)
The project is built with a production-grade Java stack:
- **Folder Structure**:
    - `/backend`: Java 21 + Spring Boot + Maven
    - `/backend/src/main/resources/db/migration`: PostgreSQL Migrations (Flyway)
    - `/src`: React Frontend (Vite)
- **Tech Stack**:
    - **Language**: Java 21
    - **Framework**: Spring Boot 3.4.0
    - **Security**: Spring Security + JWT (Stateless)
    - **Database**: PostgreSQL (Standardized Schema)
- **Status**: SQLite and Firebase have been fully decommissioned. The app now communicates via the `/api/v1/` contract.

---

## Technical Audit & Refactor Summary (Current Session)

### 1. Backend Migration (Java & PostgreSQL)
- **Spring Boot Transition:** Fully migrated the backend logic to Java 21.
- **Decommissioned SQLite:** Removed `better-sqlite3` and deleted the local `app.db`.
- **Removed Firebase:** Completely stripped Firebase dependencies and configuration.
- **Java Controllers Alignment:** Synchronized `DataRepository` to strictly use the Java Spring Boot API endpoints (`/api/v1`).
- **Preview Mediator:** Implemented a lightweight Node.js mediator to maintain UI preview functionality within the shell environment.

### 2. Performance Optimization Audit
- **Re-renders & Lazy Loading:** Extensively applied `React.lazy` across `ReelsPage`, `MapPage`, `AdminPanel` and heavily isolated component trees to drastically reduce TTI (Time to Interactive).
- **GPU Animations:** Minimized layout shifting by stripping complex CSS `filter: blur` calls in `framer-motion` rendering layers. Standardized usage of `opacity` and `transform` via `once: true`.
- **Media Optimization:** Added `loading="lazy"` to high-count image render sequences (e.g., `MediaRenderer`). Configured IntersectionObservers for automated `play/pause` video states based strictly on viewport bounds, reducing background CPU overhead.
- **Map View Architecture:** Replaced synchronous, thread-blocking Leaflet instances in `Courts.tsx` with a lazy-suspended `CourtsMap` component. Used `MarkerClusterGroup` to offload deep DOM tree creations for mass map pins during zoom operations.
- **Virtualization:** `react-window` and `react-virtualized-auto-sizer` integrations in `Reels` were configured for strict list virtualisation, circumventing huge DOM growths up to 100+ scroll items.
- *Refer to [TODO_PERFORMANCE.md](TODO_PERFORMANCE.md) for full audit reports and upcoming items.*

### 1. Navigation System Fix
- **Menü -> Route -> Component Eşleşmesi:** Ana Navigation menüsündeki tüm ID'ler (Feed, Explore, Reels, Courts vb.) `App.tsx` içindeki `<motion.div>` tab gridi ile sorunsuz şekilde manuel eşleştirildi. Hatalı menü itemları kaydırılarak uygun indekslere alındı (Örn: `Matches` 4 yerine 5).
- **Yapılan Düzeltmeler:** `Sidebar.tsx` ve `BottomNav.tsx` componentleri taranarak `menuItems` objeleri `AppContent`'e uyumlu id numaraları ile düzenlendi. Live Ticker tıklandığında yanlış ekrana giden `setActiveTab(4)` referansları düzeltildi ve `setActiveTab(5)` yapıldı. Profile -> Payment sekmesinde yer alan tıkla hatalı açılan liderlik tablosu ID 10 ile düzeltildi.
- **Yanlış Mapping Örnekleri:** "Courts" tıklandığında "Matches" verisinin, "Clubs" açıkken "Courts" haritalarının render edilmesi grid dizi kaymasından dolayı tamamen arayüzsel (UI level) bir hataydı, `AppProvider`'a ait hookların yanlış okunmasından kaynaklı değildi.
- **Çözüm Yaklaşımı:** Her iki dosyaya ait indeks sayıları doğrudan analiz edilip `[]` dizi eşleşmeleri 1:1 şekilde senkronize edildi.

### 2. Refactored Auth & Data Synchronization
- **Problem:** Automatic errors were detected immediately after login due to race conditions between `AuthContext` and `DataContext`.
- **Solution:** 
  - Introduced `authTrigger` in `AuthContext` to signal data providers when authentication state changes.
  - Refactored `DataContext` to re-fetch and re-hydrate all global data (Feed, courts, matches) specifically for the logged-in `userId`.
  - Fixed logic in `AppContent` that was using stale or hardcoded demo data instead of context-aware state.

### 2. Architecture & Performance
- **Circular Dependency Fix:** Moved all dynamic component loaders to `src/services/loaders.ts`. This breaks the circular dependency between `App.tsx` and `Navigation.tsx`, resolving potential timing issues with integrity checks.
- **Unified Data Source:** Standardized all components (Feed, Sidebar, BottomNav, Profile) to consume data exclusively from `DataContext` and `AuthContext`, removing direct imports of `DEMO_USERS` or `DEMO_CLUBS` inside rendering logic.
- **Improved Media Hydration:** Enhanced `hydrateMedia` with better error handling and fallback mechanisms for unsynchronized user lists.

### 3. Application License & About Screen
- **License Backend:** Implemented `licenseBackend.ts` to simulate a secure license authority.
- **Adapters:** Added `adaptLicense` to the adapter layer for data normalization.
- **UI Integration:** Created a dedicated "About & License" section in `Settings.tsx` to display ownership and versioning data for Yusuf Tekmil.

### 4. Production Audit & Clean Code
- **Performance:** Optimized `DataContext` hydration by standardizing the initialization flow.
- **Robustness:** Added defensive checks in `AuthContext` and `DataContext` to handle `localStorage` corruption and rapid auth state transitions.
- **Consistency:** Removed all remaining direct `DEMO_...` imports from main components (`App.tsx`, `UserProfile.tsx`, `Auth.tsx`), ensuring they only speak to the Repository/Context layers.
- **Integrity:** Added missing license headers to all newly created or refactored files.

### 6. File-by-File Change Log (Latest)

| File | Changes | Purpose |
| :--- | :--- | :--- |
| `src/backend/apiBackend.ts` | **New File**. Complete API implementation. | Decoupling mock data transition. |
| `src/services/api/repository.ts` | Refactored for all data access with optional real-backend flag. | Scalable data layer. |
| `src/services/api/adapter.ts` | Normalizes legacy/app data to application schemas. | Backend-agnostic components. |
| `src/backend/licenseBackend.ts` | Complete licensing and status. | Security and Auditing. |
| `src/context/DataContext.tsx` | Hydrates state via `DataRepository`. | Backend-ready state. |
| `src/services/api/repository.ts" | **Complete.** Centralized Data Access Layer. | Scalable backend readiness. |
| `src/services/api/adapter.ts" | **Complete.** Normalizes all backend data to types. | Backend-agnostic frontend. |
| `src/config/envResolver.ts" | **NEW.** Secure env access. | Backend-ready security. |
| `src/config/appSecrets.ts" | **NEW.** Structured secrets. | Backend-ready security. |
| `src/backend/apiBackend.ts" | **Complete.** All data endpoints implemented. | Backend-ready persistence. |

---

## Directory Structure Revamped
- `/src/types/`: Sub-indexed type definitions.
- `/src/context/`: Modularized providers with cross-dependency handling.
- `/src/services/`: Media, API bridges and centralized preloaders.
- `/src/core/`: Security and content distribution pipelines.
- `/src/constants/`: Centralized demo data and configuration.

© 2026 Yusuf Tekmil. All Rights Reserved.

