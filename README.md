# vx-skill
> [!WARNING]
> This skill is currently under development.

Official [Agent Skills](https://skills.sh) for **VX3** (`vx3`) — the modular Web3 developer toolkit and SDK suite by [@nk4dev](https://github.com/nk4dev).

This skill equips AI agents (Claude Code, Cursor, Antigravity, GitHub Copilot, Codex, etc.) with deep, actionable knowledge of the VX3 platform to scaffold dApps, compile Solidity smart contracts via VXC, execute crypto payments, mint NFTs, and integrate React components without SaaS dependencies or API keys.

---

## Skills Included

| Skill Name | Path | Description |
| --- | --- | --- |
| **`vx3`** | `skills/vx3/SKILL.md` | Primary skill covering CLI commands, SDK APIs, VXC compiler, NFT minting, payments, and React components. |
| **`vx`** | `skills/vx/SKILL.md` | Short alias referencing `vx3`. |

### In-Depth Modular References
- [CLI Reference](skills/vx3/references/cli.md) — Comprehensive guide to all `vx3` commands and flags.
- [SDK Reference](skills/vx3/references/sdk.md) — TypeScript APIs, parameter specifications, and error handling.
- [React Reference](skills/vx3/references/react.md) — React/Vue components (`<Payment />`, `<SendPayment />`, `<NFTMinter />`), Direct RPC mode, and Web3 hooks (`useWallet`, `usePayment`, `useNFTMinter`).
- [VXC Compiler Guide](skills/vx3/references/vxc.md) — Custom Solidity compilation engine and artifact formats.
- [Config Reference](skills/vx3/references/config.md) — Schema and multi-network routing for `vx.config.js` / `vx.config.json`.

---

## Installation

### Using the `skills` CLI (Recommended)

Install directly to your project using the standard Agent Skills CLI:

```bash
# Add all skills from this repository to your project agents
npx skills add nk4dev/vx-skill

# Or install globally for your local agent setup
npx skills add nk4dev/vx-skill -g

# Or install with Bun
bunx skills add nk4dev/vx-skill
```

### Using in Claude Code
Clone or link the skill into your project's `.claude/skills` directory:

```bash
mkdir -p .claude/skills
ln -s /path/to/vx-skill/skills/vx3 .claude/skills/vx3
```

### Using in Cursor
Add or reference `skills/vx3/SKILL.md` in `.cursor/skills` or `.cursorrules`.

### Using in Antigravity
The skill is automatically discovered when referenced or linked into `skills/`.

---

## What the Skill Enables

Once installed, your AI agent knows how to:
- **Scaffold dApps**: `vx3 init`, `vx3 create`, `vx3 setup hardhat`, `vx3 setup react`.
- **Compile Smart Contracts**: `vx3 compile contracts/Token.sol --optimize --runs 1000`.
- **Send Crypto Payments**: `vx3 pay <to> <amount>` and `vx.payment.sendPayment({...})`.
- **Mint NFTs (SDK / API / Frontend)**: `vx.mintNFT({...})`, `<NFTMinter />`, and `useNFTMinter()` (CLI NFT minting is discontinued).
- **Estimate Gas & Inspect Blocks**: `vx3 gas`, `vx.getGasFees()`, `vx.getBlockNumber()`.
- **Run Local Dev Infrastructure**: `vx3 api` (local RPC proxy) and `vx3 dash` (real-time Web3 dashboard).
- **Integrate Frontends**: Use `<Payment />`, `<NFTMinter />`, and `useWallet()` from `vx3/react` (or `vx3/vue`).

---

## Development

```bash
# Install dependencies
bun install

# Run skill validation tests
bun test

# List skills programmatically
bun run list-skills

# Verify discovery via skills CLI
bunx skills add --list .
```

## License

MIT © [Nknight AMAMIYA (nk4dev)](https://github.com/nk4dev)
