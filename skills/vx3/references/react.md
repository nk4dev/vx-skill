# VX3 React & Vue Reference (`vx3@0.1.5`)

## Communication Modes (`rpc` / `wallet` / `api`)

Payment and NFT minting components/hooks support three modes:
- **`rpc`**: Direct JSON-RPC mode (`eth_accounts` + `eth_sendTransaction`). Sends directly to a local EVM node (e.g., Hardhat / Anvil, default `http://localhost:8545`) without requiring `vx3 api`.
- **`wallet`**: Browser wallet mode via `window.ethereum` (EIP-1193).
- **`api`**: Backend API proxy mode (default endpoints: `/api/pay`, `/api/nft/mint`).

## React (`vx3/react`)

Import components and hooks from `vx3/react` (requires `react >= 18`).

### Components

#### `<Payment />`
Declarative payment form supporting `wallet` (`window.ethereum`), `rpc`, and `api` (`/api/pay`) modes.

```tsx
import { Payment } from 'vx3/react';

<Payment
  to="0x70997970C51812dc3A010C7d01b50e0d17dc79C8"
  amount="0.01"
  currency="ETH"
  mode="wallet"
  apiEndpoint="/api/pay"
  rpcUrl="http://127.0.0.1:8545"
  onSuccess={(res) => console.log(res.txHash)}
  onError={(err) => console.error(err)}
/>
```

#### `<SendPayment />`
Interactive payment sender component supporting `mode` (`'rpc' | 'wallet' | 'api'`), `rpcUrl`, and `apiEndpoint`.

#### `<ConnectWallet />`
Wallet connection button with account/chain display and copy-address support.
- Props: `onConnect?: (address: string, chainId: string | null) => void`, `onDisconnect?: () => void`, `className?`, `style?`.

#### `<GasTracker />`
Live gas fee widget polling an RPC endpoint.
- Props: `rpcUrl?`, `pollIntervalMs?`, `onUpdate?: (data: GasFeeData) => void`, `className?`, `style?`.

#### `<NFTMinter />`
Declarative NFT minting UI supporting `wallet`, `rpc`, and `api` (`/api/nft/mint`) modes.
- Props: `contractAddress`, `priceEth`, `title?`, `mode?` (`'wallet' | 'rpc' | 'api'`), `apiEndpoint?`, `rpcUrl?`, `maxPerWallet?`, `tokenId?`, `tokenURI?`, `data?`, `onMintSuccess?`, `onMintError?`, `className?`, `style?`.

---

### Hooks

#### `useWallet()`
Manages `window.ethereum` (EIP-1193) connection, `accountsChanged`, and `chainChanged` listeners.
- Returns: `{ address, chainId, isConnecting, copied, error, connect, disconnect, copyAddress }`.

#### `usePayment()`
Executes payments in `wallet`, `rpc`, or `api` mode.
- Returns: `{ pay, state }` where `state.status` is `'idle' | 'pending' | 'success' | 'error'`.

#### `usePaymentStatus()` & `usePaymentDialog()`
Helpers for tracking payment state and controlling payment modal open/close state.

#### `useGasTracker({ rpcUrl?, pollIntervalMs? })`
Polls gas fees (default `8000` ms).
- Returns: `{ data: GasFeeData | null, loading, error, refresh }`.

#### `useNFTMinter()`
Accepts `NFTMintOptions` (`contractAddress`, `priceEth?`, `quantity?`, `mode?`, `apiEndpoint?`, `to?`, `tokenId?`, `tokenURI?`, `rpcUrl?`, `data?`) and returns `NFTMintState` (`{ status, loading, txHash, error }`) plus `mint` and `reset`.

```tsx
import { useNFTMinter } from 'vx3/react';

const { mint, status, loading, txHash, error, reset } = useNFTMinter();
await mint({
  contractAddress: '0xYourContract',
  priceEth: '0.05',
  quantity: 1,
  mode: 'wallet',
  // or mode: 'rpc', rpcUrl: 'http://localhost:8545'
});
```

---

## Vue 3 (`vx3/vue`)

Requires `vue >= 3.3.0`:
- **Components**: `ConnectWallet`, `GasTracker`, `NFTMinter`, `SendPayment` (supports `mode`: `'rpc' | 'wallet' | 'api'`, `rpcUrl`, `apiEndpoint`)
- **Composables**: `useWallet`, `useGasTracker`
