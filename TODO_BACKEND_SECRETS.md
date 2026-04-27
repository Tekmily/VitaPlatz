# Backend/Environment Secrets Migration Roadmap

## Background
The application lacked safe environment variable resolution, leading to potential crashes and hardcoded secrets. 

## Migration Summary
1.  **Centralized Resolver:** Created `src/config/envResolver.ts` for safe access to env variables (supports both `import.meta.env` and `process.env`).
2.  **Virtual Secrets:** Created `src/config/virtualSecrets.ts` to manage application secrets structurally.
3.  **Endpoint:** Added `/api/v1/env-status` to `virtualLicenseBackend.ts` for diagnostics.

| File | Status | Issue | Fix | Migration Notes |
| :--- | :--- | :--- | :--- | :--- |
| `src/services/videoService.ts` | FIXED | Hardcoded keys / Direct `import.meta.env` | Migrated to `envResolver` | Ensure keys are properly defined in `.env.example`. |
| `src/backend/virtualLicenseBackend.ts` | FIXED | Missing environment diagnostics | Added `getEnvStatus` endpoint | Used for system audit. |
| `src/config/envResolver.ts` | NEW | Missing resolver | Centralized environment access logic | New infrastructure component. |
| `src/config/virtualSecrets.ts` | NEW | Missing secrets management | Centralized secret access | Used as application bridge. |

## Next Steps
- Define all missing keys (JWT_SECRET, VITE_API_SIGNING_KEY, ALLOWED_ORIGINS) in `.env.example`.
- Enforce secret rotation policy with backend team.
