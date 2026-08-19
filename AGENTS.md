AGENTS.md — HabitFlow PWA

1. Project Overview

HabitFlow is a Progressive Web App (PWA) designed to help users create, track, and maintain daily habits.

The application was developed using an AI-Driven Development workflow. AI assistants were used for ideation, research, planning, UX decisions, implementation, debugging, documentation, and PWA configuration.

The application is intentionally lightweight and uses web standards rather than requiring a complex backend.

Core technologies:
- Semantic HTML5
- Standard CSS3
- Vanilla JavaScript
- Browser Local Storage API
- Web App Manifest
- Service Worker
- PNG PWA icons
- Git/GitHub
- Vercel for HTTPS hosting
- MCP documentation tools during development

---

2. AI-Driven Development Configuration

The AI assistant was instructed to:

1. Follow the project requirements provided by the instructor.
2. Build a functional Progressive Web App.
3. Keep the implementation simple and maintainable.
4. Prefer Vanilla JavaScript, semantic HTML, and standard CSS.
5. Avoid unnecessary frameworks and dependencies.
6. Implement responsive/mobile-first design.
7. Include PWA requirements:
   - manifest.json
   - sw.js
   - PNG icons
   - offline caching
8. Use Local Storage for client-side persistence.
9. Never expose API keys, passwords, credentials, or private information.
10. Create documentation explaining the project and development process.
11. Follow accessibility best practices.
12. Test the application before deployment.
13. Make the application suitable for HTTPS hosting.
14. Keep private configuration and secrets outside the public GitHub repository.

---

3. AI Prompts Used During Development

The following prompts represent the main prompts used during the AI-driven development process.

Prompt 1 — Project Ideation
"I need to create a Progressive Web App for a final project using AI-Driven Development. Help me generate a simple but useful PWA idea that can be implemented without a complicated backend. The project must support a Web App Manifest, Service Worker, PNG mobile icons, responsive design, offline functionality, and secure HTTPS hosting. Recommend an idea that can demonstrate meaningful UX and functionality while remaining achievable within the project requirements."

Result:
The HabitFlow habit-tracking application was selected.

---

4. Prompt 2 — Project Planning

"Create a complete development plan for a simple habit-tracking Progressive Web App called HabitFlow. The app should allow users to create habits, track completion, view streaks and progress, manage habits, and view useful insights. Use semantic HTML, standard CSS, and Vanilla JavaScript where possible. Use Local Storage for persistence. Include the required PWA manifest, Service Worker, PNG icons, responsive mobile design, offline functionality, accessibility considerations, testing, GitHub deployment, and HTTPS hosting."

Result:
The project was organized around:
- Habit creation
- Habit completion
- Habit editing
- Habit archiving
- Streak tracking
- Progress/insights
- Local data persistence
- Responsive interface
- Theme support
- Import/export functionality
- PWA installation
- Offline support

---

5. Prompt 3 — UX and Research

"Act as a UX researcher and product designer. Research the common problems users experience when trying to maintain daily habits and identify useful features for a simple habit-tracking application. Define user goals, potential pain points, usability considerations, accessibility requirements, and design recommendations. Keep the recommendations realistic for a lightweight PWA."

Result:
The research informed the structure of HabitFlow, particularly:
- Simple habit creation
- Clear completion states
- Visible progress
- Streak feedback
- Minimal navigation
- Mobile-friendly controls
- Clear visual hierarchy
- Accessible interaction patterns
- Persistent user data

The research and planning notes are documented separately in Research.md.

---

6. Prompt 4 — Application Architecture

"Design the technical architecture for HabitFlow as a lightweight Progressive Web App. Use semantic HTML, CSS, and Vanilla JavaScript. Do not introduce a backend unless it is necessary. Store user habit data using Local Storage. Separate the application into maintainable HTML, CSS, and JavaScript files. Include a manifest and Service Worker and make sure the application can operate when offline after the required resources have been cached."

Result:
The project uses:
index.html
styles.css
app.js
manifest.json
sw.js

Local Storage is used for client-side persistence.

---

7. Prompt 5 — UI Implementation

"Build the HabitFlow user interface using semantic HTML and responsive CSS. Create a clean and simple habit-tracking experience that works on desktop and mobile devices. Use accessible labels, buttons, headings, forms, readable typography, adequate spacing, and clear interaction states. Avoid unnecessary dependencies and keep the CSS maintainable."

Result:
The application was implemented with a responsive interface designed for both desktop and mobile screens.

---

8. Prompt 6 — JavaScript Functionality

"Implement the core HabitFlow functionality using Vanilla JavaScript. Users should be able to create habits, edit habits, complete habits, archive habits, track streaks, view progress, and persist their data using Local Storage. Organize the JavaScript into understandable functions and avoid unnecessary complexity."

Result:
JavaScript functionality was implemented for:
- Habit creation
- Habit editing
- Habit completion
- Habit archiving
- Streak calculation
- Progress tracking
- Insights
- Local Storage persistence
- Data import/export
- UI interactions

---

9. Prompt 7 — PWA Manifest

"Create a Web App Manifest for HabitFlow. Configure the application name, short name, start URL, display mode, theme settings, background settings, and required PNG icons. Include at least 192x192 and 512x512 PNG icons and configure the icons as maskable where appropriate. Ensure the manifest works correctly when the application is hosted over HTTPS."

Result:
The project includes:
- manifest.json
- icon-180.png
- icon-192.png
- icon-512.png

The 192x192 and 512x512 icons satisfy the minimum PWA icon requirement.

---

10. Prompt 8 — Service Worker

"Create a Service Worker for HabitFlow that caches the essential application resources and allows the application to continue working when the user loses their network connection. Use a cache version so that future updates can invalidate older cached resources. Make sure the Service Worker does not interfere with normal application behavior."

Result:
The project includes:
- sw.js

The Service Worker caches essential application resources and provides offline support.

---

11. Prompt 9 — Accessibility Review

"Review HabitFlow for accessibility issues. Check semantic HTML, keyboard navigation, form labels, button accessibility, color contrast, focus states, readable text, mobile usability, and meaningful status messages. Identify improvements that can be made without unnecessarily complicating the application."

Result:
Accessibility considerations were incorporated into the interface and interaction design.

---

12. Prompt 10 — Responsive/Mobile Review

"Review the HabitFlow interface as a mobile-first Progressive Web App. Identify layout problems that could occur on small screens and recommend improvements. Ensure buttons and controls are usable on touch screens and that important information remains readable without horizontal scrolling."

Result:
The interface was designed to adapt to desktop, tablet, and mobile screen sizes.

---

13. Prompt 11 — PWA Testing

"Create a testing checklist for HabitFlow that verifies normal functionality, Local Storage persistence, responsive behavior, manifest configuration, Service Worker registration, offline functionality, mobile icons, and HTTPS deployment. Include browser testing steps using Chrome DevTools."

Result:
Testing included:
- Core application functionality
- Local Storage persistence
- Page refresh behavior
- Responsive layouts
- Manifest validation
- Service Worker validation
- Offline behavior
- Mobile device simulation
- HTTPS deployment verification

---

14. Prompt 12 — Security and GitHub

"Review the HabitFlow project for security issues before publishing it to a public GitHub repository. Identify files that should not be committed, ensure .env files and API keys are excluded, and create a suitable .gitignore. Do not expose passwords, API keys, tokens, or other private information."

Result:
The project includes:
- .gitignore

HabitFlow has no backend, API keys, or credentials, so no `.env` file is required. The `.gitignore` still excludes `.env`, `.env.*`, and other secret/credential patterns as a safeguard in case any are added later.

---

15. Prompt 13 — README Documentation

"Create a README.md for HabitFlow that explains what the application does, the technologies used, the main features, how to run the project locally, how the PWA works, how to test it, and how to deploy it using an HTTPS hosting service such as Vercel."

Result:
The project includes:
- README.md

The README documents the project and local/deployment setup.

---

16. Prompt 14 — MCP Documentation

"Explain how MCP Servers can be used during AI-Driven Development to provide an AI coding assistant with better access to technical documentation. Provide a safe example configuration without exposing credentials or private information. Make it clear that MCP is a development workflow tool and is not required to run the deployed HabitFlow PWA."

Result:
MCP documentation servers were used as a development-time aid only (to look up PWA/manifest/service-worker documentation during coding) and are not part of the shipped repository — there is no MCP configuration file in the project and no MCP server is required to run or deploy HabitFlow. No MCP credentials are stored anywhere in the repository.

---

17. Prompt 15 — Final Code Review

"Perform a final review of HabitFlow against the PWA project requirements. Check that the application contains a Web App Manifest, Service Worker, required PNG icons, responsive design, Local Storage or another valid data solution, README documentation, AGENTS.md, .gitignore, and secure hosting instructions. Identify anything missing before GitHub and Vercel deployment."

Result:
The final project was reviewed against the assignment requirements and prepared for public GitHub hosting and HTTPS deployment.

---

18. AI Development Principles

During development, the following principles were followed:

Simplicity:
Avoid unnecessary frameworks, libraries, and backend infrastructure.

Maintainability:
Keep HTML, CSS, and JavaScript separated and understandable.

Accessibility:
Use semantic elements, meaningful labels, keyboard-friendly controls, and responsive layouts.

Privacy:
Do not expose API keys, credentials, or private information.

PWA Compliance:
Ensure the project contains:
- Web App Manifest
- Service Worker
- Required PNG icons
- HTTPS deployment
- Offline support

User-Centered Design:
Features and interface decisions were based on user goals, usability considerations, and habit-tracking workflows.

---

19. Development Workflow

The AI-driven development workflow followed this general sequence:

Idea
  ↓
AI Research
  ↓
Project Planning
  ↓
UX Planning
  ↓
Technical Architecture
  ↓
AI-Assisted Implementation
  ↓
PWA Configuration
  ↓
Accessibility Review
  ↓
Testing
  ↓
Security Review
  ↓
Documentation
  ↓
GitHub
  ↓
HTTPS Deployment

---

20. Files Generated/Configured for the Project

File                | Purpose
-------------------|-------------------------------------------------------
index.html         | Main application interface
styles.css         | Application styling and responsive layout
app.js             | Application functionality
manifest.json      | PWA configuration
sw.js              | Service Worker and offline caching
icon-180.png       | Mobile/Apple touch icon
icon-192.png       | Required PWA icon
icon-512.png       | Required PWA icon
README.md          | Project and setup documentation
AGENTS.md          | AI configuration and development prompts
SKILL.md           | Development instructions
.gitignore         | Prevents private/unnecessary files from being committed
Research.md        | Research and planning documentation