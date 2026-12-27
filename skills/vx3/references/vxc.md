# VXC Solidity Compiler Guide (`vx3 compile`)

`vx3 compile` invokes **VXC** (`@vx3/solc-compiler`, external dependency package), the custom Solidity compiler integrated into `vx3`.

## Usage

```bash
vx3 compile [entry.sol|dir|glob...] [options]
```

When entry arguments are omitted, `vx3 compile` falls back to `compiler.entry` / `compiler.entries` from `vx.config.js` or `vx.config.json`. CLI options override corresponding values from config (`remappings` and `includePaths` are merged with config values).

## CLI Options

| Option | Description | Default |
| --- | --- | --- |
| `-o, --out <dir>` | Output directory for artifacts | `artifacts/vxc` |
| `--optimize` | Enable Solidity optimizer | `false` |
| `--runs <n>` | Optimizer runs | `200` |
| `--evm <version>` | Target EVM version (e.g. `cancun`) | solc default |
| `--base <dir>` | Base path for import resolution | `cwd` |
| `--via-ir` | Compile via Yul IR pipeline | `false` |
| `--metadata` | Emit Solidity metadata in artifacts | `false` |
| `-I, --include <dir>` | Add import search path (repeatable) | — |
| `--remap k=v` | Add import remapping (repeatable) | — |
| `--exclude <glob>` | Exclude files matching glob (repeatable) | — |
| `--solc <ver\|auto>` | Solc version or `auto` to match pragma | bundled solc |
| `--cache` / `--no-cache` | Enable/disable incremental build cache | `false` |
| `--force` | Ignore build cache and force recompile | `false` |
| `--types` | Generate TypeScript ABI & type definitions | `false` |
| `--types-out <dir>` | Output directory for generated TS types | — |
| `--gas-estimates` | Include EVM gas estimates in artifacts | `false` |
| `--storage-layout` | Include contract storage layout in artifacts | `false` |
| `--standard-json` | Emit `standard-input.json` for block explorer verification | `false` |
| `--sizes` | Print contract bytecode size report (EIP-170) | `false` |
| `--no-size-warning` | Suppress EIP-170 24KB size warnings | `false` |
| `-w, --watch` | Watch `.sol` files and recompile on change | `false` |
| `--json` | Print full compilation result as JSON | `false` |
| `--config <path>` | Path to `vx.config.js` / `vx.config.json` / `vxc.config.json` | auto |

---

## Artifact Format (`ContractArtifact`)

Each compiled contract produces:
- `contractName`: `string`
- `sourcePath`: `string`
- `abi`: `unknown[]`
- `bytecode`: `string`
- `deployedBytecode`: `string`
- `compiler`: `{ name: 'vxc', backend: string, pragma: string | null }`
- Optional fields: `metadata`, `gasEstimates`, `storageLayout`, `sizes` (`EIP170_MAX_CODE_SIZE = 24576` B, `EIP3860_MAX_INITCODE_SIZE = 49152` B).

---

## Common Recipes

```bash
# Optimized build with TypeScript types and EIP-170 size report
vx3 compile contracts/MyNFT.sol --optimize --runs 1000 --types --sizes

# Watch mode during development
vx3 compile contracts --watch --cache

# OpenZeppelin remapping + explorer verification JSON
vx3 compile contracts/Token.sol --remap @openzeppelin/=node_modules/@openzeppelin/ --standard-json
```
