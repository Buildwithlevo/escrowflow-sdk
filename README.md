# EscrowFlow SDK & React Console

Type-safe TypeScript SDK and React Vite frontend (`examples/react`) for building Stellar/Soroban escrow, milestone deliverable, multi-sig release, and dispute workflows.

> Derived from the MIT-licensed [trustflow-protocol/trustflow-sdk](https://github.com/trustflow-protocol/trustflow-sdk) project, rebranded and packaged as `escrowflow-sdk`.

---

## Features

- **Escrow Lifecycle & Milestones** — Typed clients and builders (`TrustFlowClient`, `TrustFlowEscrowClient`, `EscrowBuilder`, `MultiSigEscrowClient`) for Soroban escrow contracts.
- **React Hooks (`escrowflow-sdk/react`)** — `useWallet`, `useBalance`, `useTransaction`, `useWalletSession`, and `useDeliverableUpload` for Freighter & IPFS deliverable workflows.
- **Standalone React Frontend (`examples/react`)** — Ready-to-run Vite + React 19 UI demonstrating wallet session auth and deliverable uploads.
- **Subpath Exports** — Modular ESM/CJS entrypoints (`escrowflow-sdk`, `escrowflow-sdk/react`, `escrowflow-sdk/escrow`, `escrowflow-sdk/wallet`, `escrowflow-sdk/utils`, `escrowflow-sdk/node`, `escrowflow-sdk/contract`).

---

## Getting Started

### 1. Install and build the SDK

```bash
npm install
npm run typecheck
npm run build
```

### 2. Run or build the React frontend (`examples/react`)

```bash
cd examples/react
npm install
npm run build    # Type-checks and builds the React Vite frontend
npm run dev      # Starts Vite dev server
```

---

## Quick Example

```ts
import { TrustFlowClient, TrustFlowEscrowClient } from 'escrowflow-sdk';

const client = new TrustFlowClient({
  contractId: process.env.TRUSTFLOW_CONTRACT_ID!,
});

const escrowClient = new TrustFlowEscrowClient({
  contractId: process.env.TRUSTFLOW_CONTRACT_ID!,
});
```

---

## License

Licensed under the [MIT License](LICENSE) — © TrustFlow Protocol & EscrowFlow Contributors.
