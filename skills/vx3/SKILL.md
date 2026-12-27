---
name: vx3
description: Official Web3 developer toolkit & SDK skill for VX3 (vx3@0.1.5). Use when scaffolding dApps, compiling Solidity contracts with VXC, sending crypto payments, minting NFTs via SDK/API/Frontend, running local RPC proxy/dashboard servers, or integrating React/Vue Web3 components.
---

# VX3 Web3 Development Skill (`vx3@0.1.5`)

**VX3** (`vx3`) is a modular Web3 developer toolkit, CLI, VXC Solidity compiler, and React/Vue frontend SDK without SaaS dependencies or API keys.

> **NFT Minting Policy**: NFT minting is supported **only** via the SDK (`vx.mintNFT` / `mintNFT`), backend API, and Frontend components/hooks (`<NFTMinter />`, `useNFTMinter`). CLI NFT minting is discontinued.

## Installation

```bash
npm install vx3
# or
bun add vx3
```

---

## Quick CLI Workflow

```bash
# 1. Scaffold or initialize a project
vx3 init [name] [--sdk-version <version>]    # Initialize a new project in cwd
vx3 create [name] -t react                   # Scaffold Vite + React + TS dApp (includes vx.config.js)
vx3 create [name] -t vue                     # Scaffold Vite + Vue + TS dApp (includes vx.config.js)
vx3 generate template/react [dir]            # Generate framework template
vx3 setup <hardhat|react>                    # Add Hardhat or React frontend

# 2. Configure RPC & start local dev servers
vx3 rpc init                                 # Create starter vx.config.json
vx3 rpc list                                 # Show configured RPC URL
vx3 api                                      # Start local helper API server (127.0.0.1:8545)
vx3 dash --open                              # Open real-time dashboard (127.0.0.1:4000)

# 3. Compile contracts, inspect gas, send payments, fetch IPFS
vx3 compile contracts/Token.sol --optimize --runs 200 --types  # Omit entry if compiler.entry is in vx.config.js
vx3 gas                                      # Estimate current gas fees
vx3 pay <to> <amount>                        # Send ETH (uses PRIVATE_KEY env var)
vx3 ipfs fetch <cid> [gatewayUrl]            # Fetch content via IPFS
```

---

## SDK Quickstart (TypeScript / Node.js)

In ESM, `vx3` exposes a default export `vx` and named exports (`payment`, `mintNFT`, `instance`). In CommonJS (`require('vx3')`), all helpers are merged onto the exported object.

```ts
import vx, { mintNFT } from 'vx3';

const rpcUrl = vx.getRpcUrl(); // Reads vx.config.js / vx.config.json

// Read chain data
const block = await vx.getBlockNumber(rpcUrl);
const balance = await vx.getBalance(rpcUrl, '0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266');
const fees = await vx.getGasFees(rpcUrl);

// Send ETH payment (always read privateKey from environment)
const privateKey = process.env.PRIVATE_KEY!;
const payRes = await vx.payment.sendPayment({
  rpcUrl,
  privateKey,
  to: '0x70997970C51812dc3A010C7d01b50e0d17dc79C8',
  amountEth: '0.01',
});

// Mint an NFT via SDK
const mintRes = await mintNFT({
  rpcUrl,
  privateKey,
  contractAddress: '0xYourNftContractAddress',
  tokenURI: 'ipfs://bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi',
});
```

---

## Frontend Quickstart (React & Vue)

Import React components and hooks from `vx3/react` (or Vue 3 equivalents from `vx3/vue`). Payment and NFT components support `mode="rpc"` (direct JSON-RPC to a local node without `vx3 api`), `mode="wallet"` (`window.ethereum`), and `mode="api"`.

```tsx
import {
  ConnectWallet,
  GasTracker,
  Payment,
  NFTMinter,
  useWallet,
  usePayment,
  useNFTMinter,
} from 'vx3/react';

export function App() {
  return (
    <div>
      <ConnectWallet />
      <GasTracker />
      <Payment
        to="0x70997970C51812dc3A010C7d01b50e0d17dc79C8"
        amount="0.01"
        mode="wallet"
        onSuccess={(r) => console.log('Paid:', r.txHash)}
      />
      <NFTMinter
        contractAddress="0xYourNftContractAddress"
        priceEth="0.05"
        mode="wallet"
        onMintSuccess={(r) => console.log('Minted:', r.txHash)}
      />
    </div>
  );
}
```

---

## Security & Best Practices

- **Private Keys**: Always load keys from `process.env.PRIVATE_KEY`. Never hardcode private keys in source files or pass `--key` in production shell history.
- **`vx3 api` Dev Accounts**: `vx3 api` prints deterministic Hardhat `"test junk"` mnemonic accounts for local testing only. Never use them on public networks.
- **CORS on `vx3 api`**: `POST /api/pay` rejects cross-origin requests by default. Pass `--allow-origin http://localhost:5173` when calling from a separate frontend dev server.
- **No CLI NFT Minting**: Use `vx.mintNFT`, a backend API route, or `<NFTMinter />` / `useNFTMinter` instead.

---

## Modular References

- [CLI Reference](references/cli.md) — All `vx3` commands, flags, `vx3 api` & `vx3 dash` endpoints.
- [SDK Reference](references/sdk.md) — TypeScript APIs (`getBlockNumber`, `getBalance`, `getGasFees`, `sendPayment`, `mintNFT`).
- [React & Vue Reference](references/react.md) — `vx3/react` components/hooks and `vx3/vue` components/composables.
- [VXC Compiler Guide](references/vxc.md) — `vx3 compile` options, artifact schema, and EIP-170/3860 size reports.
- [Config Reference](references/config.md) — `vx.config.js` / `vx.config.json` schemas and `vx3/core/config` helpers.
