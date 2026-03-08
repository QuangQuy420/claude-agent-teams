---
description: Create an implementation plan using parallel explorer agents
argument-hint: [task or feature description]
model: opus
---

# Implementation Planning

You are creating a detailed implementation plan for the following task:

**Task:** $ARGUMENTS

## Phase 1: Parallel Codebase Exploration

Launch 3-5 Explorer agents in parallel to understand the codebase from different angles. Each agent should focus on a different aspect:

**Agent 1 - Architecture & Structure:**
- Map the overall project structure, key directories, entry points
- Identify frameworks, languages, and build systems in use
- Return a list of 5-10 critical architectural files

**Agent 2 - Related Features & Patterns:**
- Find existing implementations similar to the requested task
- Identify patterns, conventions, and coding styles used
- Return examples of how similar features are built

**Agent 3 - Dependencies & Integration Points:**
- Identify relevant APIs, services, databases, and external dependencies
- Map integration points where the new work connects to existing code
- Find configuration files, environment variables, and shared state

**Agent 4 - Tests & Quality (if applicable):**
- Find testing patterns, test frameworks, and test conventions
- Identify where tests for similar features live
- Note CI/CD pipelines and quality gates

**Agent 5 - Potential Conflicts & Risks:**
- Look for areas that might conflict with the planned changes
- Identify shared code that could be affected
- Find recent changes in related areas

Use `subagent_type: "Explore"` for all agents. Set thoroughness to "very thorough".

## Phase 2: Synthesis

After all agents complete:

1. Read the key files identified by the agents
2. Synthesize findings into a coherent understanding
3. Identify gaps, unknowns, and areas needing clarification

## Phase 3: Ask Clarifying Questions

Before creating the plan, present any ambiguities or design decisions to the user:
- Scope boundaries
- Trade-offs between approaches
- Technology or pattern choices
- Performance vs simplicity considerations

**Wait for user answers before proceeding.**

## Phase 4: Create the Plan

Produce a structured implementation plan using the format below, then **write it to `plan.md`** in the current working directory.

### Plan Format

```
# Implementation Plan: <task title>

> Generated: <date>
> Status: PENDING

## Overview
Brief summary of what will be built and why.

## Approach
High-level strategy and architectural decisions.

## Implementation Steps

Each step has a checkbox so progress can be tracked:

- [ ] Step 1: ...
  - Files: ...
  - Details: ...
- [ ] Step 2: ...
  - Files: ...
  - Details: ...
  - Depends on: Step 1

## Files to Create/Modify
| File | Action | Description |
|------|--------|-------------|

## Testing Strategy
How to verify the implementation works.

## Risks & Mitigations
Known risks and how to handle them.

## Open Questions
Anything still unresolved.
```

After writing the file, tell the user:
- The plan has been saved to `plan.md`
- They can review and edit it before proceeding
- They can run `/agent-teams` (with no arguments, or with additional context) to implement the plan

Present the plan to the user and ask for approval before any implementation begins.

## Phase 5: Task Tracking (Optional)

If the user approves the plan, offer to create a todo list tracking each implementation step so progress can be monitored.
