---
name: vx
description: Alias for vx3 Web3 SDK & CLI. Provides guidance and workflows for dApp scaffolding, crypto payments, NFT minting, VXC contract compilation, and React Web3 components.
---

# VX (VX3) Web3 Development Skill

This skill is an alias for the primary **vx3** skill.

For complete workflows, CLI commands, and SDK APIs, refer to:
- [VX3 Main Skill](../vx3/SKILL.md)
- [CLI Reference](../vx3/references/cli.md)
- [SDK Reference](../vx3/references/sdk.md)
- [React Reference](../vx3/references/react.md)
- [VXC Compiler Guide](../vx3/references/vxc.md)
- [Config Reference](../vx3/references/config.md)

## Quick CLI Summary

```bash
vx3 init [name]             # Initialize new dApp project
vx3 api                     # Start local RPC helper server
vx3 dash                    # Launch dev dashboard (port 4000)
vx3 pay <to> <amount>       # Send transaction
vx3 gas                     # Estimate gas fees
vx3 compile <contract.sol>  # Compile with VXC compiler
```

> **Note**: NFT minting is supported via the SDK (`vx.mintNFT`), backend API, and Frontend (`<NFTMinter />` / `useNFTMinter`), not via CLI.
