# Hackathon III - Reusable Intelligence & Cloud-Native Mastery Constitution

## Sync Impact Report
<!--
  IMPACT REPORT
  Date: 2026-02-03
  Changes:
  - Initial setup of Constitution for Hackathon III
  - Defined 6 Core Principles from user guide
  - Established Governance section
  - Set version to 1.0.0
-->

## Core Principles

### I. Skill-First Development (The Skill is the Product)
Every distinctive capability must be packaged as an independent, portable Skill (MCP Tool or Library) before being integrated into the solution.
- **Rule**: If it's a reusable capability, it's a Skill first.
- **Verification**: Can this be used by another agent in a different project without modification?

### II. Agentic Code Execution (MCP as Code, not Context)
We do not just "chat" with code; we execute it. Agents must use Model Context Protocol (MCP) servers to perform reliable, verifiable actions.
- **Rule**: Prefer executable tools over context dumping.
- **Verification**: Does the agent inspect/edit/run code via tools rather than guessing?

### III. Autonomous Deployment (Single Prompt to Deploy)
The path from "It works on my machine" to "It works in the cloud" must be a single specific instruction.
- **Rule**: Infrastructure is defined as code (IaC) alongside the application.
- **Verification**: Can a fresh agent instance deploy the entire stack with one command/prompt?

### IV. Cross-Agent Portability (Claude + Goose Compatible)
Solutions must not be vendor-locked to a specific agent runtime. They must work with standard tool definitions.
- **Rule**: Use standard MCP or CLI interfaces.
- **Verification**: Does the skill work when invoked by Claude Code and Goose?

### V. Cloud-Native & Event-Driven (Proprietary to Standards)
We build for the cloud, using event-driven architectures where appropriate to decouple systems.
- **Rule**: Prefer loose coupling and asynchronous communication for scalable subsystems.
- **Verification**: Are components independently deployable?

### VI. Prompt-Driven Implementation ("Use skills if prompt required")
If a task requires complex prompting to get right, that prompt logic should be encapsulated in a tool or script.
- **Rule**: Crystalize "magic prompts" into code/tools.
- **Verification**: Can a junior dev (or simple agent) execute the sophisticated task by running the tool?

## Governance
This Constitution is the supreme law of the repository.

1.  **Supremacy**: All architectural decisions, PRs, and code reviews must adhere to these principles.
2.  **Amendments**: Changes to this Constitution require a sync meeting, documentation of reasoning, and valid justification (ADR).
3.  **Enforcement**: Automated checks and peer reviews must explicitly verify alignment with these principles.
4.  **Runtime Guidance**: Refer to `CLAUDE.md` for specific agent execution rules and `check-prerequisites.sh` for environment validation.

**Version**: 1.0.0 | **Ratified**: 2026-02-03 | **Last Amended**: 2026-02-03
