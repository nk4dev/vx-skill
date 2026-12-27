# VX3 CLI Reference (`vx3@0.1.5`)

> **Note**: CLI NFT minting is discontinued. Use the SDK (`mintNFT`), a backend API endpoint, or the frontend `<NFTMinter />` / `useNFTMinter` instead.

## Global Options

- `-v`, `--version` — Show SDK version
- `-h`, `--help` — Display help for command

---

## Project Scaffolding & Setup

### `vx3 init [name] [--sdk-version <version>]`
Initialize a new VX3 project in the current directory (or `[name]`).

Options:
- `--sdk-version <version>` — `vx3` version to depend on (defaults to latest published)

### `vx3 create [name] [options]`
Scaffold a new project (runs interactively when `name` is omitted).

Options:
- `-t, --template <template>` — Framework template (`react` | `vue`); also generates a starter `vx.config.js`
- `--sdk-version <version>` — `vx3` version to depend on (works with or without `--template`; passed to `init` when no template is specified)
- `--debug` — Link the local `vx3` package (with `--template`)
- `-h, --help` — Show help

### `vx3 generate <subcommand>`
Generate a framework template.

- `vx3 generate list` — List available templates (`template/react`, `template/vue`)
- `vx3 generate template/<react|vue> [targetDir] [--debug] [--sdk-version <version>]`

### `vx3 setup <target> [--sdk-version <version>]`
Add Hardhat or a React frontend to the current project.

- `target`: `hardhat` | `react`
- `--sdk-version <version>`: `vx3` version for the `react` target

---

## RPC Configuration

### `vx3 rpc init`
Create a starter `vx.config.json` in the current working directory.

### `vx3 rpc list`
Show the configured RPC URL resolved from `vx.config.js` / `vx.config.json`.

---

## Local Dev Servers

### `vx3 api` (alias: `vx3 node`)
Start the local helper API server. **This does not run an EVM**; it proxies requests to the RPC configured in `vx.config.json` / `vx.config.js` and exposes deterministic Hardhat `"test junk"` dev accounts.

Options:
- `--host <host>` — Bind host (default: `127.0.0.1`)
- `--port <port>` — Bind port (default: `8545`)
- `--env <env>` — Environment label (default: `development`)
- `--debug` — Enable `/debug` HTML view
- `--chains <json>` — Optional JSON chain metadata
- `--allow-origin <origin>` — Extra origin allowed to `POST /api/pay` (repeatable or comma-separated)

Endpoints:
- `GET /api` — Health/welcome JSON
- `GET /api/block` — Latest block number from configured RPC
- `GET /api/accounts` — List deterministic dev account addresses
- `POST /api/pay` — Body `{ to, amountEth, rpcUrl? }` (never accepts `privateKey` in body; signs with `PRIVATE_KEY` env var or dev account 0; enforces `Origin` check)
- `GET /events` — Server-Sent Events (SSE) for realtime block updates
- `GET /debug` — Debug web view (when `--debug` is set)

### `vx3 dash`
Open the real-time developer dashboard.

Options:
- `--host <host>` — Bind host (default: `127.0.0.1`)
- `--port <port>` — Bind port (default: `4000`)
- `--open` — Open the dashboard URL in the default browser

Endpoints:
- `GET /` — Dashboard HTML
- `GET /events` — SSE stream for block and gas updates
- `GET /api/status` — Server status and configured RPC summary
- `GET /api/block` — Latest block number
- `GET /api/gas` — Current gas fee data
- `GET /api/rpc` — Configured RPC list

---

## Transactions, Gas & IPFS

### `vx3 pay <to> <amount> [options]`
Send an ETH transaction.

Options:
- `-r, --rpc <url>` — Direct RPC URL (defaults to `vx.config.*`)
- `-k, --key <privateKey>` — Private key (prefer `PRIVATE_KEY` env var; `--key` logs a warning)
- `--json` — Output `{ txHash, blockNumber }` as JSON

### `vx3 gas [options]`
Estimate current gas fees for the configured RPC.

Options:
- `--rpc <url>` — Direct RPC URL
- `-p, --path <path>` — Path to `vx.config.json`
- `--json` — Print raw fee data as JSON

### `vx3 ipfs fetch <cid> [gatewayUrl]`
Fetch content from IPFS by CID using `gatewayUrl` or configured IPFS entries.

---

## Solidity Compilation & Info

### `vx3 compile [entry.sol|dir|glob...] [options]`
Compile Solidity smart contracts using the VXC custom compiler (`@vx3/solc-compiler`). When entry arguments are omitted, `compiler.entry` / `compiler.entries` from `vx.config.js` or `vx.config.json` is used. See [VXC Compiler Guide](vxc.md) for all flags and artifact formats.

### `vx3 info`
Show the remote VX platform version from `api.varius.technology`.
