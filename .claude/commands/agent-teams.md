---
description: Spawn parallel agent teams to explore, code, and execute tasks
argument-hint: [task description]
model: opus
---

# Agent Teams - Parallel Task Execution

You are orchestrating a team of parallel agents to accomplish the following task efficiently:

**Task:** $ARGUMENTS

## Pre-flight: Check for Plan File

Before decomposing the task, check if `plan.md` exists in the current working directory.

- **If `plan.md` exists:** Read it. Use its Implementation Steps as the primary source of truth for what to build. Treat the steps as your task decomposition and skip Phase 1's free-form analysis — go straight to mapping the steps to agent workstreams. Mark steps as `[x]` in `plan.md` as agents complete them.
- **If `plan.md` does not exist:** Proceed normally with Phase 1 decomposition based on `$ARGUMENTS`.

## Strategy

Break the task into independent subtasks that can be executed in parallel by specialized agents. This maximizes productivity by running multiple workstreams simultaneously.

## Phase 1: Task Decomposition

Analyze the task and decompose it into parallel workstreams. Consider:

1. **What parts are independent?** These can run in parallel.
2. **What parts have dependencies?** These must be sequenced.
3. **What type of agent is best for each part?** Match agent type to subtask.

Present the decomposition to the user:
- List each subtask
- Show which can run in parallel vs sequentially
- Identify the agent type for each
- Ask if the user wants to adjust before launching

**Wait for user confirmation before launching agents.**

## Phase 2: Launch Agent Teams

Launch agents in parallel using these specialized types:

### Explorer Agents (subagent_type: "Explore")
Use for: researching code, finding patterns, mapping architecture, understanding existing implementations.
- Set thoroughness based on scope ("quick", "medium", "very thorough")
- Give each explorer a specific research question
- Ask them to return key file paths and findings

### General-Purpose Agents (subagent_type: "general-purpose")
Use for: complex multi-step tasks, coding, refactoring, implementing features, writing tests.
- Give detailed context about what to implement
- Include relevant file paths discovered by explorers
- Specify coding conventions to follow
- Can use `isolation: "worktree"` for safe parallel code changes

### Plan Agents (subagent_type: "Plan")
Use for: designing architecture, evaluating trade-offs, creating implementation strategies.
- Use when you need architectural decisions before coding
- Good for evaluating multiple approaches

### Key Rules for Parallel Execution:
- **Independent tasks** -> Launch in the SAME message as parallel tool calls
- **Dependent tasks** -> Wait for prerequisites to complete first
- **Code changes** -> Use `isolation: "worktree"` when multiple agents edit code simultaneously
- **Background tasks** -> Use `run_in_background: true` for long-running agents when you have other work to do

## Phase 3: Coordination

As agents complete:

1. **Collect results** from all agents
2. **Resolve conflicts** if agents produced overlapping changes
3. **Integrate findings** into a coherent result
4. **Identify gaps** where additional work is needed

If agents worked in worktrees, review the changes and help merge them.

## Phase 4: Follow-up Rounds

If the task isn't complete after the first round:

1. Analyze what's remaining
2. Launch additional agent teams for remaining work
3. Repeat until the task is fully accomplished

## Phase 5: Summary

Present results to the user:
- What each agent team accomplished
- Files created or modified
- Key decisions made
- Any remaining items or follow-ups needed

---

## Example Decompositions

**Example 1: "Add authentication to the API"**
- Explorer 1: Research existing auth patterns in codebase
- Explorer 2: Find all API routes that need auth
- Explorer 3: Check for existing auth middleware/libraries
- Then: Plan agent designs the auth architecture
- Then: Coding agents implement in parallel (middleware, route updates, tests)

**Example 2: "Refactor the payment module"**
- Explorer 1: Map all payment-related files and dependencies
- Explorer 2: Find all callers/consumers of payment APIs
- Explorer 3: Analyze test coverage for payment module
- Then: Multiple coding agents refactor different parts in worktrees
- Then: Review and merge all changes

**Example 3: "Fix bugs #101, #102, #103"**
- 3 independent coding agents, each fixing one bug in a worktree
- All run in parallel since bugs are independent
- Review and merge all fixes

---

Begin by analyzing the task and presenting the decomposition plan.
