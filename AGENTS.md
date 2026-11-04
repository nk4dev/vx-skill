# Agent Guidelines for vx-skill

This file defines the project instructions and operational standards for AI agents working in the `vx-skill` repository.

---

## Repository Purpose

`vx-skill` is the official Agent Skills package for **VX3** (`vx3`), a modular Web3 developer toolkit and SDK suite created by `@nk4dev`. This repository provides structured skill files (`SKILL.md`) and technical references that allow AI coding agents (Claude Code, Cursor, Antigravity, GitHub Copilot, Roo Code, etc.) to accurately assist developers in building Web3 applications, executing crypto payments, minting NFTs, and compiling Solidity contracts with the VXC compiler.

---

## Directory Structure

```
vx-skill/
├── AGENTS.md               # Guidelines and instructions for AI agents (this file)
├── README.md               # Developer installation and usage documentation
├── package.json            # Package metadata and skill exports
├── index.ts                # TypeScript entry point and programmatic helpers
├── tsconfig.json           # TypeScript configuration
├── skills/
│   ├── vx3/                # Primary skill directory
│   │   ├── SKILL.md        # Main skill definition with YAML frontmatter
│   │   └── references/     # In-depth technical reference documents
│   │       ├── cli.md      # CLI commands, options, and flags
│   │       ├── sdk.md      # Programmatic TypeScript/ESM/CJS SDK APIs
│   │       ├── react.md    # React <Payment /> component and hooks
│   │       ├── vxc.md      # VXC custom Solidity compiler specifications
│   │       └── config.md   # vx.config.json network and service schemas
│   └── vx/                 # Alias skill directory
│       └── SKILL.md        # Fast alias referencing the vx3 skill
└── vx3/                    # Reference copy of vx3 codebase (in .gitignore, for context)
```

---

## Skill Authoring Standards

When modifying or adding skills:

1. **Frontmatter**:
   - Every skill must begin with valid YAML frontmatter containing `name` and `description`.
   - `description` should clearly explain both what the skill does and when the agent should trigger it.

2. **Source of Truth**:
   - The primary reference for SDK implementation details is the `vx3` source code (or `../sdk`).
   - When documentation and code differ, adhere to the code implementation and document any discrepancies.

3. **Code Quality in Skills**:
   - All TypeScript and Bash code examples must be syntactically valid and runnable against `vx3@latest`.
   - Emphasize environment variable protection for private keys (`process.env.PRIVATE_KEY`).
   - Clearly state import behavior (CommonJS default export in ESM environments vs named imports in bundlers).

4. **Testing and Verification**:
   - Validate skill discovery by running:
     ```bash
     bunx skills add --list .
     ```
   - Verify TypeScript compilation:
     ```bash
     bun test
     bun run build (or tsc --noEmit)
     ```
