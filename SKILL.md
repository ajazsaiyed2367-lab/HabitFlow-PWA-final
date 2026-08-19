# HabitFlow Skill Guide

This file describes how an AI coding agent should work on HabitFlow.

## Goal
Make small, safe changes that preserve the PWA's offline-first behavior, privacy model, responsive mobile UI, and local data persistence.

## Standard workflow
1. Inspect the existing files before changing architecture.
2. Prefer vanilla browser APIs already used by the project.
3. Make the smallest change that satisfies the requirement.
4. Update documentation when behavior or setup changes.
5. Increment the service-worker cache version whenever cached application assets change.
6. Run a local HTTP server and test the application in a browser.
7. Test both online and offline states.
8. Confirm the manifest icons resolve and the app can be installed over HTTPS.

## Documentation/MCP workflow
When researching an API, browser feature, hosting platform, or framework:
- Prefer official documentation.
- If an MCP documentation server is available in the coding environment, use it to search/read the relevant documentation instead of relying on memory.
- MCP is a development-time convenience only; it is not required to run or deploy HabitFlow.
- Never place MCP credentials or tokens in this repository.

## Do not do
- Do not add authentication or cloud storage to the core MVP without a requirement.
- Do not add tracking/analytics without an explicit product decision.
- Do not hard-code environment secrets.
- Do not replace relative PWA paths with absolute root paths unless the deployment is intentionally root-only.