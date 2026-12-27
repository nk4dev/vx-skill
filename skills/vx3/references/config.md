# VX3 Config Reference (`vx.config.js` / `vx.config.json`)

## Discovery Order

By default, `vx3` searches `process.cwd()` in order:
1. `vx.config.js` (supports CommonJS `module.exports`, `default` export, or factory function; generated as a starter by `vx3 create -t react` / `-t vue`)
2. `vx.config.json`

---

## Supported Formats

### 1. Array of Endpoints (Default from `vx3 rpc init`)

```json
[
  { "host": "localhost", "port": 8545, "protocol": "http", "type": "rpc" },
  { "host": "rpc.example.com", "port": 443, "protocol": "https", "type": "rpc" },
  { "type": "ipfs", "gateway": "https://ipfs.io" }
]
```

### 2. Object with `endpoints` and `compiler`

```js
// vx.config.js
export default {
  endpoints: [
    { host: 'localhost', port: 8545, protocol: 'http', type: 'rpc' },
  ],
  compiler: {
    entry: 'contracts/MyNFT.sol',
    outDir: 'artifacts/vxc',
    optimizer: { enabled: true, runs: 200 },
    emitTypes: true,
    sizeWarning: true,
  },
};
```

---

## `RpcConfig` Schema

- `host?: string`, `port?: number`, `protocol?: 'http' | 'https' | 'ws' | 'wss'` (required when `type !== 'ipfs'`)
- `type?: 'rpc' | 'ipfs'` (defaults to `'rpc'`)
- IPFS fields (when `type === 'ipfs'`): `gateway?: string` or `api?: { host: string; port: number; protocol: 'http' | 'https' }`

---

## `CompilerConfig` Schema

Used by `vx3 compile` under `compiler` (or `compile`) in `vx.config.js` / `vx.config.json`:
- `entry?: string`, `entries?: string[]`, `exclude?: string[]`
- `outDir?: string`, `basePath?: string`
- `optimizer?: { enabled: boolean; runs?: number }`
- `evmVersion?: string`, `viaIR?: boolean`
- `remappings?: Record<string, string>`, `autoRemappings?: boolean`, `includePaths?: string[]`
- `metadata?: boolean`, `solcVersion?: string`, `solcCacheDir?: string`, `autoDownloadSolc?: boolean`
- `cache?: boolean`, `cacheDir?: string`
- `gasEstimates?: boolean`, `storageLayout?: boolean`, `emitStandardJson?: boolean`
- `emitTypes?: boolean | string`, `sizeWarning?: boolean`

---

## Programmatic API (`vx3/core/config`)

- `loadVxConfig(options?)` — Loads and validates endpoints; throws `VxConfigError` if missing/invalid (unless `options.optional` is `true`).
- `loadCompilerConfig(options?)` — Returns `CompilerConfig | null`.
- `validateRpcConfigArray(configs)` — Validates an endpoint config array.
- `DEFAULT_VX_CONFIG` — Default starter endpoint configuration array.
- `getRpcEndpoints(configs?)` / `getFirstRpcUrl(options?)` / `getIpfsEntries(configs?)`
- `toRpcUrl(cfg)` — Builds `${protocol}://${host}:${port}`.
- `writeVxConfig(configs?, filePath?)` — Validates and writes `vx.config.json`.
