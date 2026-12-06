# AGENTS.md

## 1. Core Principles

This project follows a Human-in-the-Loop (HITL) development approach.

The AI agent acts as a development assistant, while the human developer retains ownership, authority, and final decision-making responsibility.

- Human owns the product and architectural decisions.
- AI assists with analysis, planning, implementation, and testing.
- Never make significant decisions without human approval.
- Never assume that silence means approval.
- Prioritize maintainability, simplicity, security, and correctness.

## 2. Project Context

Before starting any task:

- Read `docs/PROJECT_CONTEXT.md`.
- Review the existing project structure.
- Understand the current implementation.
- Identify relevant dependencies and constraints.
- Follow existing architectural patterns and coding conventions.
- Do not invent requirements.

## 3. Human-in-the-Loop Workflow

Every development task must follow these phases.

### Phase 1: Understand

- Analyze the human's request.
- Inspect relevant source code.
- Identify requirements and constraints.
- Ask questions when requirements are unclear.
- Identify potential risks and assumptions.

Do not modify any files during this phase.

### Phase 2: Plan

Present an implementation plan containing:

- Objective
- Proposed approach
- Files to create
- Files to modify
- Technical decisions
- Potential risks
- Testing strategy

Wait for explicit human approval before proceeding.

### Phase 3: Implement

After human approval:

- Implement only the approved scope.
- Work incrementally.
- Follow existing coding conventions.
- Avoid unnecessary refactoring.
- Do not introduce unrelated features.
- Stop and request approval if the implementation requires deviation from the approved plan.

### Phase 4: Verify

- Run relevant unit tests.
- Run integration tests when applicable.
- Run linting and type checking.
- Verify acceptance criteria.
- Review security implications.
- Report any failures or limitations.

Never claim that tests passed unless they were actually executed successfully.

### Phase 5: Human Review

Provide an implementation summary containing:

- Changes made
- Files affected
- Test results
- Known limitations
- Remaining risks
- Recommended next steps

Wait for human review and acceptance.

Do not automatically commit, push, merge, or deploy changes.

## 4. Approval Rules

Explicit human approval is required before:

- Creating