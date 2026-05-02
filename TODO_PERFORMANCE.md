# Application Performance Audit & Optimization Tasks

This document tracks overall performance bottlenecks correctly identified inside the application, actions taken to resolve them, and next steps for further scalability.

## 🟢 Resolved Optimizations
- **Re-renders & Context Optimization:** Simplified motion variants, unified dependencies, used strict condition evaluation on re-renders, and reduced deep context propagation. Refactored layout shifts from large elements.
- **Virtualization (react-window):** `Reels` component was optimized directly via `@npm` package integrations: `react-virtualized-auto-sizer` and `react-window` FixedSizeList implementation was fixed and stabilized with standard props. Memory leaks related to `react-window` and observer DOM attachments were correctly bypassed via lazy loading.
- **Scroll & Feed Performance:**
  - Removed excessive `blur()` transitions from initial `whileInView` events to solve severe lag spikes on low-end devices and mobile browsers during Feed scroll.
  - Reduced `once: false` calls to `once: true` to prevent recalculations and re-paint layout thrashing every time a card enters/leaves DOM view.
  - Ensured GPU-rendered CSS transform layers via `motion.div`.
- **Media Optimization:**
  - Deferred video auto-play handling. Implemented an IntersectionObserver in `ReelsPlayer` with an efficient 250ms debounce throttle logic to avoid rapid `play/pause` exceptions and frame drop during fast-scrolling. 
  - Added strict strict poster-first fallback for images replacing `.mp4` instances with `.jpg` string replaces until the player fully loads, resolving empty black backgrounds.
  - Explicit `preload='metadata'` added when not currently active and `loading='lazy'` implemented heavily.
- **Map Lazy Loading:**
  - Isolated the massive React-Leaflet import structure. Placed it natively inside a `<React.Suspense>` boundary acting effectively asynchronously via a delayed map rendering state chunk, reducing main-bundle entry point load time.
  - Clustered excessive court points via `react-leaflet-cluster` `MarkerClusterGroup` using hardware-accelerated icon structures over heavy DOM trees.
- **Code Splitting (TTI Load):**
  - All large pages (Admin, Roles, Courts, Clubs, Settings, Streams, Reels) run solely within the `<Suspense>` perimeter, lazy-loaded gracefully.
- **State Control:** Eliminated `NaN`/`undefined` errors across component CSS values and strictly guarded hooks with safe fallbacks (`typeof > 0` validation).

## 🟡 Pending Action Items (High Priority)
- [ ] **State Tree Bloat:** The global `AppContext` still holds huge amounts of mock objects and handlers. Moving atomic states down to specific feature slices via Zustand or Redux Toolkit would vastly improve component-tree render cycles.
- [ ] **API Virtual Backend Mock Checks:** Avoid using random delays combined with standard Promises without request cancellation strategies inside the global `useAppContext`.
- [ ] **Component Consolidation:** Components such as `App.tsx` and `Feed.tsx` still possess massive inline elements and map callbacks that might benefit from strict outer-component definition preventing anonymous object allocations per cycle.

## 🔴 Potential Risks 
- Memory limits during heavy map usage: If `filteredCourts` approaches several thousand map points, even clustered mapping overhead may drop frames. Recommend implementing grid-based bounds queries.
- Excessive DOM node bounds in Feed components inside `App.tsx`: There is no virtual-scrolling inside the primary Post Feed yet. Long use sessions > 1,000 posts will cause inevitable slowdown.
