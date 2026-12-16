# practice-registry

ITLBT801 - Assignment 2.2: Toolchain evidence.

A small Solidity registry demonstrates recording an issuer against a unique bytes32 hash. It is a teaching example, not a production identity or certification service. No private or personal data is stored in the contract.

## Setup

Use Node.js 22 LTS and npm. Install pinned dependencies and run:

```bash
npm ci
npx hardhat compile
npx hardhat test
npx hardhat run scripts/deploy.js
```

## Secret handling

The local `.env` file is ignored by Git. Copy `.env.example` to `.env` only when configuring a separate test wallet. Never commit a private key, recovery phrase or funded mainnet account. The test suite uses disposable local Hardhat accounts, not Sepolia funds.

## Optional Sepolia deployment

Use a dedicated test wallet funded by a legitimate Sepolia faucet. Set the two local environment variables, then run:

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

The assignment requires proof of a funded test wallet, not a testnet deployment.
