# VX3 SDK Reference (`vx3@0.1.5`)

## Entry Points & Imports

- `vx3` — Main Node/CJS/ESM entry point (`dist/index.js`, `dist/esm/index.mjs`, browser: `dist/esm/index.browser.mjs`).
  - Default export `vx` includes: `getRpcUrl`, `data`, `getBlockNumber`, `getBalance`, `getGasFees`, `payment`, `nft`, `mintNFT`, `instance`.
  - Named exports: `instance`, `vx` (data namespace), `payment`, `mintNFT`, plus lazy getters for React components/hooks.
  - Browser bundle (`dist/esm/index.browser.mjs`) excludes Node `fs` helpers (`getRpcUrl` / `instance`) and exports `data`, `getBlockNumber`, `getBalance`, `getGasFees`, `payment`, `sendPayment`, `nft`, `mintNFT`, plus React components/hooks and `sendETHRequestQuery`.
- `vx3/react` — Eager React components and hooks.
- `vx3/vue` — Vue 3 components and composables.
- `vx3/core/config` — Config loader/validator utilities.

---

## Chain Data API

Uses a lightweight `fetch`-based JSON-RPC client, so it works in both Node.js and browser environments.

```ts
import vx from 'vx3';

const blockNumber: number = await vx.getBlockNumber(rpcUrl);
const balanceEth: number = await vx.getBalance(rpcUrl, '0x...');
const fees = await vx.getGasFees(rpcUrl);
```

### `GasFees`

```ts
export type GasFees = {
  unit: 'gwei';
  gasPriceGwei?: string;
  maxFeePerGasGwei?: string;
  maxPriorityFeePerGasGwei?: string;
  baseFeePerGasGwei?: string;
  raw: {
    gasPrice: string | null;
    maxFeePerGas: string | null;
    maxPriorityFeePerGas: string | null;
    baseFeePerGas: string | null;
  };
};
```

---

## Config & RPC Helpers

```ts
import vx from 'vx3';
import {
  loadVxConfig,
  loadCompilerConfig,
  validateRpcConfigArray,
  DEFAULT_VX_CONFIG,
  getRpcEndpoints,
  getFirstRpcUrl,
  getIpfsEntries,
  writeVxConfig,
  toRpcUrl,
  VxConfigError,
} from 'vx3/core/config';

const rpcUrl = vx.getRpcUrl(); // Throws VxConfigError if missing/invalid
const inst = vx.instance();    // { config, configs, rpcUrl }
```

---

## Payment API

```ts
import vx from 'vx3';

const result = await vx.payment.sendPayment({
  rpcUrl: 'http://127.0.0.1:8545',
  privateKey: process.env.PRIVATE_KEY!,
  to: '0x70997970C51812dc3A010C7d01b50e0d17dc79C8',
  amountEth: '0.01',
  // Optional overrides:
  maxPriorityFeePerGas: '1.5', // gwei
  maxFeePerGas: '30',          // gwei
  gasLimit: 21000,
});
// result: { txHash: string, receipt: TransactionReceipt | null }
```

---

## NFT Minting API

`mintNFT` performs a pre-flight `provider.getCode(contractAddress)` check and throws if no contract is deployed at `contractAddress`.

```ts
import { mintNFT } from 'vx3';

const result = await mintNFT({
  rpcUrl: 'http://127.0.0.1:8545',
  privateKey: process.env.PRIVATE_KEY!,
  contractAddress: '0xYourContractAddress',
  to: '0xRecipientAddress', // Optional: defaults to signer address
  tokenURI: 'ipfs://...',   // Auto-selects safeMint(address,string)
});
// result: { txHash: string, receipt: TransactionReceipt | null }
```

### `MintNFTOptions`

| Field | Type | Description |
| --- | --- | --- |
| `rpcUrl` | `string` | Required RPC URL |
| `privateKey` | `string` | Required signer private key |
| `contractAddress` | `string` | Required deployed ERC-721 contract address |
| `to` | `string` | Recipient address (defaults to signer) |
| `tokenId` | `number \| bigint` | Token ID for `mint(address,uint256)` |
| `tokenURI` | `string` | Metadata URI for `safeMint(address,string)` |
| `functionName` | `string` | Override contract function name |
| `abi` | `string[]` | Custom ABI fragments |
| `gasLimit` | `number` | Optional gas limit |
| `maxFeePerGas` | `string` | Optional max fee in gwei |
| `maxPriorityFeePerGas` | `string` | Optional priority fee in gwei |

> Providing both `tokenId` and `tokenURI` without a custom `functionName` and `abi` throws an error because the default ABI does not include `mint(address,uint256,string)`.
