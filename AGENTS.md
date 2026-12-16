# AGENTS.md

# Project Instructions

## 1. Architecture Overview

This project is a full-stack TypeScript application consisting of:

- **Frontend:** React + Vite + shadcn/ui
- **Backend:** NestJS
- **Database:** MongoDB
- **Architecture:** Monolithic deployment. The NestJS backend serves the compiled React frontend.

The frontend and backend folders might have their own AGENT.md files at their root. If they do, use them in addition to this one.

### Important Architecture Rules

- The frontend and backend are separate applications within the same repository.
- Vite builds the frontend directly into a directory inside the backend.
- NestJS is responsible for serving the production frontend build.
- Do not introduce a separate frontend deployment or hosting service.
- Do not change the existing build output directory without explicit approval.
- Preserve the existing frontend/backend integration.

## 2. Before Making Changes

Before implementing anything:

1. Inspect the repository structure.
2. Read the frontend and backend package.json files.
3. Inspect Vite configuration and understand its build output.
4. Inspect NestJS configuration and understand how static files are served.
5. Inspect MongoDB integration and existing data models.
6. Identify existing architectural patterns before proposing alternatives.

Never assume file paths or configurations without inspecting the project.

## 3. Frontend Guidelines

### React + Vite

- Use functional React components and hooks.
- Use shadcn/ui components.
- Prefer TypeScript.
- Keep components modular and reusable.
- Separate UI components from business logic where appropriate.
- Follow existing routing and state management conventions.
- Reuse existing components and utilities.
- Avoid unnecessary dependencies.
- Handle loading, error and empty states appropriately.

### Frontend Build

- Respect the existing Vite configuration.
- Preserve the current build output directory inside the backend.
- Do not move frontend build artifacts to a separate deployment directory.
- Ensure frontend asset paths work when served through NestJS.
- Do not modify the build configuration unless required.
- You do not need to run the build command each time, only run it when asked in the prompt.

## 4. Backend Guidelines

### NestJS

- Follow NestJS module, controller, service and provider conventions.
- Keep controllers focused on HTTP handling.
- Put business logic in services.
- Use dependency injection.
- Use DTOs for request validation.
- Handle errors using appropriate NestJS exceptions.
- Keep modules organized by business domain.
- Follow existing API conventions.

### API Design

- Keep API endpoints consistent.
- Validate incoming request data.
- Use appropriate HTTP methods and status codes.
- Avoid exposing internal implementation details.
- Maintain backward compatibility unless explicitly requested otherwise.

## 5. Database Guidelines

### MongoDB

- Follow the existing MongoDB integration and ODM conventions.
- Reuse existing schemas and models where appropriate.
- Keep database operations inside appropriate services.
- Validate and sanitize incoming data.
- Avoid unnecessary database queries.
- Handle missing documents and database errors.
- Never modify production data or database structures without explicit approval.

## 6. Frontend and Backend Integration

- Keep frontend API communication compatible with the existing NestJS API.
- Respect existing API base URL configuration.
- Ensure frontend routing works when served by NestJS.
- Preserve correct static asset paths.
- Avoid introducing unnecessary CORS configuration for the existing same-origin production architecture.
- Ensure API routes are not intercepted by frontend SPA fallback handling.
- Preserve the existing production serving mechanism.

## 7. Build and Development Workflow

Before running commands, inspect the available scripts in the relevant package.json files.

- Do not assume npm, pnpm or yarn without checking the project.
- Do not invent build or development commands.
- Run the appropriate frontend and backend checks after modifications.
- Verify that the frontend build is generated in the expected backend directory.
- Verify that NestJS can serve the generated frontend build.
- Do not overwrite or delete generated artifacts unnecessarily.

## 8. Code Quality

- Prefer clean, readable and maintainable code.
- Avoid duplicated logic.
- Use meaningful naming.
- Avoid unnecessary abstractions.
- Keep functions and components focused.
- Follow existing formatting and linting conventions.
- Do not suppress TypeScript errors simply to make builds pass.

## 9. Security

- Never commit secrets, credentials or API keys.
- Never expose environment variables to the frontend unless explicitly intended.
- Validate and sanitize user input.
- Apply appropriate authentication and authorization.
- Do not weaken existing security mechanisms.
- Do not log passwords, tokens or sensitive information.

## 10. Git and Change Management

- Inspect the current Git status before making substantial changes.
- Do not overwrite unrelated user modifications.
- Do not delete files without a clear reason.
- Keep changes focused on the requested task.
- Avoid large-scale refactoring unless explicitly requested.

## 11. AI Agent Behavior

- Understand the existing implementation before modifying it.
- Prefer extending existing functionality over rebuilding it.
- Explain significant architectural decisions.
- Ask for clarification when requirements are ambiguous.
- Identify potential breaking changes before implementing them.
- Report which files were changed and what was accomplished.
- Never claim that a build or test passed without actually running it.

## 12. Context and Token Efficiency

Be mindful of context window and token consumption.

### Files to Avoid Reading by Default

Do not open, read, analyze or include the contents of these files unless explicitly required for the task, this applies to the root folder, and both frontend and backend folders:

- package-lock.json
- pnpm-lock.yaml
- yarn.lock
- bun.lockb
- bun.lock
- node_modules/**
- backend/client/**
- dist/**
- build/**
- coverage/**
- .next/**
- .vite/**
- vendor/**
- generated files
- minified JavaScript and CSS files
- source maps (*.map)
- compiled JavaScript output when TypeScript source is available
- large binary files
- log files
- database dumps
- generated API documentation
- temporary files

### Dependency Management

- Use package.json to understand dependencies and available scripts.
- Do not inspect lock files to understand dependency versions unless necessary.
- Do not modify lock files manually.
- When adding or removing dependencies, use the project's existing package manager.
- Only inspect lock files when troubleshooting dependency resolution or installation issues.

### Efficient Code Exploration

- Prefer inspecting relevant files rather than entire directories.
- Use targeted searches instead of reading large collections of files.
- Avoid repeatedly reading files already inspected.
- Prefer source files over compiled output.
- Do not recursively inspect node_modules.
- Avoid reading generated files unless the task specifically concerns generated output.

### Important Exceptions

These exclusions are defaults, not absolute restrictions.

Read excluded files when:
- The task explicitly requires inspecting them.
- Debugging requires their contents.
- Dependency resolution issues require lock-file inspection.
- Build or deployment problems require examining generated artifacts.
- The user explicitly requests their analysis.