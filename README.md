# Project Structure

This project has been reorganized to improve maintainability and scalability.

## Directory Structure

- `/src/components/ui`: Reusable UI components (e.g., Button, Card, Avatar, Input).
- `/src/components/features`: Feature-specific components.
- `/src/context`: Global state management.
- `/src/hooks`: Custom hooks.
- `/src/lib`: Utility functions and API clients.
- `/src/locales`: Translation files.
- `/src/types`: Global TypeScript types.

## How to add new components

- If it's a reusable UI component, add it to `/src/components/ui`.
- If it's a feature-specific component, add it to `/src/components/features`.
