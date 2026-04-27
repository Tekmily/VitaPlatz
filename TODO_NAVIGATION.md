# Navigation System Fix

## Issues Identified
- Navigation IDs in `Sidebar` and `BottomNav` were misaligned with the actual component tab array in `App.tsx`.
- `SportsCenter` was taking up index 4 in the component array but index 4 was assigned to `Matches` in the menu items.
- As a result, clicking "Matches" opened `SportsCenter`, "Courts" opened "Matches", etc.
- Also, `setActiveTab(9)` was hardcoded for Payment but `Payment` was index `10`.

## Solutions Implemented
- Created `src/config/navigationConfig.ts` with standard configuration arrays (`NAVIGATION` and `ADMIN_NAVIGATION`) aligning names and indexes properl:
  - 0: Feed, 1: Explore, 2: Reels, 3: Live
  - 4: SportsCenter (Manually inserted into menu configuration)
  - 5: Matches, 6: Courts, 7: Clubs, 8: FanHubs, 9: Leaderboard, 10: Payment, 11: Tournaments
  - Admin Tabs offset updated from starting at 11 to 12.
- Cleaned up `<Sidebar>` mapping by removing hardcoded buttons for "SportsCenter" and relying directly on the aligned `menuItems` array.
- Cleaned up `<BottomNav>` dynamically aligning `navItems` with the 12 tabs properly.
- Updated `setActiveTab` references throughout `Navigation.tsx` (Topber ticker matches from `4` to `5`, User panel Payment shortcut from `9` to `10`).
- Updated `App.tsx` total tab count to `17` for admins and `12` for standard to match the new explicit arrays.

## Still to Ensure
- Verify the individual pages do not use incorrect global states (e.g., Maps pulling feed data vs map data).
