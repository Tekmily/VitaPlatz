# TODO_SECURITY.md

## Security Configuration Roadmap & Implementation

### Objective
Provide a flexible security mechanism that allows development-mode bypassing of sensitive checks (JWT, API Signing) while maintaining a production-ready structure for future activation.

### Implementation Summary
1.  **Centralized Security Policy:** Created `src/config/securityConfig.ts` to manage bypass logic based on `import.meta.env.MODE`.
2.  **Structured Secrets:** Updated `src/config/virtualSecrets.ts` to consume `securityConfig`.
3.  **Environment Resolver:** Maintained `src/config/envResolver.ts` as the underlying source for production values.

### File/Line Change Log

| File | Status | Issue | Fix | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `src/config/securityConfig.ts` | NEW | Missing central security control | Implemented bypass logic | Core security policy file. |
| `src/config/virtualSecrets.ts` | UPDATED | Direct `env` dependency | Switched to `securityConfig` | Secure structure bridge. |

### Backend Migration Notes
- **Development:** Security is currently bypassed.
- **Production Readiness:** Ensure valid values for `JWT_SECRET`, `API_SIGNING_KEY` and `ALLOWED_ORIGINS` are injected via environment variables in production.
- **Activation:** Set `isSecurityEnabled` to `true` on production builds.
